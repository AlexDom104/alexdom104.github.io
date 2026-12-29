'use strict';
// Motor modular WebGL de plasma volumétrico para los orbes principales de AlexDom104.
// Inspirado conceptualmente en shaders de orbes con FBM + curl (referencia MIT @deoro07 / orb-ui).
// Degrada automáticamente a CSS si WebGL no está disponible o si el usuario prefiere movimiento reducido.

const OrbFX = (() => {
  const VERT = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const FRAG = `
    precision mediump float;
    varying vec2 v_uv;
    uniform float u_time;
    uniform float u_hover;
    uniform vec2 u_pointer;
    uniform vec3 u_primary;
    uniform vec3 u_deep;
    uniform vec3 u_accent;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash(i);
      float b = hash(i + vec2(1.0, 0.0));
      float c = hash(i + vec2(0.0, 1.0));
      float d = hash(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float amp = 0.5;
      mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
      for (int i = 0; i < 4; i++) {
        v += amp * noise(p);
        p = rot * p * 2.05;
        amp *= 0.5;
      }
      return v;
    }

    void main() {
      vec2 uv = (v_uv - 0.5) * 2.0;
      float r = length(uv);
      float mask = 1.0 - smoothstep(0.95, 1.0, r);
      if (mask <= 0.001) discard;

      // Proyección esférica 3D
      float z = sqrt(max(0.0, 1.0 - r * r));
      vec3 normal = normalize(vec3(uv, z));

      // Distorsión domain-warped FBM + flujo curl
      float t = u_time * (0.28 + u_hover * 0.22);
      vec2 p = uv * (1.55 + u_hover * 0.25) / (0.65 + z * 0.55);
      vec2 q = vec2(
        fbm(p + vec2(t * 0.6, -t * 0.4)),
        fbm(p + vec2(-t * 0.5, t * 0.7) + 4.2)
      );
      vec2 curl = vec2(
        sin(q.y * 5.2 + t * 1.4),
        cos(q.x * 5.2 - t * 1.2)
      ) * 0.34;
      float plasma = fbm(p + q * 1.65 + curl);

      // Paleta cósmica del orbe
      vec3 col = mix(u_deep * 0.35, u_deep, smoothstep(0.15, 0.75, plasma));
      col = mix(col, u_primary, smoothstep(0.38, 0.82, plasma) * (0.72 + u_hover * 0.22));
      col += u_accent * smoothstep(0.66, 0.96, plasma) * (0.34 + u_hover * 0.26);

      // Iluminación Fresnel de borde cristalino + reflejo especular reactivo al puntero
      float fresnel = pow(1.0 - max(dot(normal, vec3(0.0, 0.0, 1.0)), 0.0), 2.5);
      col += u_primary * fresnel * (0.85 + u_hover * 0.35);

      vec3 lightDir = normalize(vec3(-0.45 + u_pointer.x * 0.55, 0.55 - u_pointer.y * 0.55, 0.85));
      float spec = pow(max(dot(normal, lightDir), 0.0), 18.0);
      col += vec3(1.0) * spec * 0.38;

      // Oscurecimiento suave al centro para mantener legibilidad del texto
      float centerCalm = smoothstep(0.0, 0.85, r);
      col *= mix(0.62, 1.08, centerCalm);

      gl_FragColor = vec4(col, mask * 0.94);
    }
  `;

  const instances = [];

  function compile(gl, type, src) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  function attach(node, isRose) {
    if (!node) return null;
    const canvas = document.createElement('canvas');
    canvas.className = 'orb-gl';
    canvas.setAttribute('aria-hidden', 'true');
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'low-power' });
    if (!gl) return null;

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return null;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(prog, 'a_pos');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uHover = gl.getUniformLocation(prog, 'u_hover');
    const uPointer = gl.getUniformLocation(prog, 'u_pointer');
    const uPrimary = gl.getUniformLocation(prog, 'u_primary');
    const uDeep = gl.getUniformLocation(prog, 'u_deep');
    const uAccent = gl.getUniformLocation(prog, 'u_accent');

    node.prepend(canvas);

    const inst = {
      node,
      canvas,
      gl,
      prog,
      buf,
      posLoc,
      uTime,
      uHover,
      uPointer,
      uPrimary,
      uDeep,
      uAccent,
      isRose,
      hoverTarget: 0,
      hover: 0,
      seed: Math.random() * 12
    };

    node.addEventListener('pointerenter', () => { inst.hoverTarget = 1; });
    node.addEventListener('pointerleave', () => { inst.hoverTarget = 0; });
    node.addEventListener('focus', () => { inst.hoverTarget = 1; });
    node.addEventListener('blur', () => { inst.hoverTarget = 0; });

    instances.push(inst);
    resizeOne(inst);
    renderOne(inst, 0, [0, 0]);
    return inst;
  }

  function resizeOne(inst) {
    const rect = inst.node.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.35);
    const px = Math.max(96, Math.min(260, Math.round((rect.width || 160) * dpr)));
    if (inst.canvas.width !== px || inst.canvas.height !== px) {
      inst.canvas.width = px;
      inst.canvas.height = px;
      inst.gl.viewport(0, 0, px, px);
    }
  }

  function renderOne(inst, clock, mouse) {
    const { gl, prog } = inst;
    inst.hover += (inst.hoverTarget - inst.hover) * 0.1;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, inst.buf);
    gl.enableVertexAttribArray(inst.posLoc);
    gl.vertexAttribPointer(inst.posLoc, 2, gl.FLOAT, false, 0, 0);

    const beat = (typeof window !== 'undefined' && window.AlexDomBeat?.playing) ? window.AlexDomBeat : null;
    const bKick = beat ? (beat.kick || 0) : 0;
    const bEnergy = beat ? (beat.energy || 0) : 0;
    gl.uniform1f(inst.uTime, clock + inst.seed + bEnergy * 0.24);
    gl.uniform1f(inst.uHover, Math.min(1.48, inst.hover + bKick * 0.8));
    gl.uniform2f(inst.uPointer, mouse[0] || 0, mouse[1] || 0);
    if (inst.isRose) {
      gl.uniform3f(inst.uPrimary, 0.937, 0.314, 0.522); // #EF5085
      gl.uniform3f(inst.uDeep, 0.34, 0.08, 0.22);
      gl.uniform3f(inst.uAccent, 0.439, 0.867, 0.847);  // #70DDD8 shimmer
    } else {
      gl.uniform3f(inst.uPrimary, 0.439, 0.867, 0.847); // #70DDD8
      gl.uniform3f(inst.uDeep, 0.039, 0.192, 0.357);    // #0A315B
      gl.uniform3f(inst.uAccent, 0.937, 0.314, 0.522);  // #EF5085 shimmer
    }
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function clear() {
    while (instances.length) {
      const inst = instances.pop();
      try {
        const lose = inst.gl.getExtension('WEBGL_lose_context');
        if (lose) lose.loseContext();
      } catch {}
    }
  }

  function resize() {
    for (const inst of instances) resizeOne(inst);
  }

  function step(clock, mouse) {
    if (document.hidden || !instances.length) return;
    for (const inst of instances) {
      if (!inst.node.isConnected) continue;
      renderOne(inst, clock, mouse);
    }
  }

  return { attach, clear, resize, step };
})();
