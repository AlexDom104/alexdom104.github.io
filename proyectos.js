'use strict';
// Cada entrada contiene el texto editorial, las vistas y el contenido interactivo del caso.
const contact='<a href="https://wa.me/message/HWRBARPCG3FXI1" target="_blank" rel="noopener">WhatsApp ↗</a><a href="mailto:alexis_enrique97@outlook.com">Correo ↗</a>';
const figures=(...rows)=>'<dl class="facts">'+rows.map(([n,t])=>'<div><dt>'+t+'</dt><dd>'+n+'</dd></div>').join('')+'</dl>';
const steps=(...rows)=>'<ol class="steps">'+rows.map(([h,p])=>'<li><strong>'+h+'</strong><span>'+p+'</span></li>').join('')+'</ol>';
const switcher=(label,items)=>'<div class="switcher"><div class="choices" aria-label="'+label+'">'+items.map(([name],i)=>'<button aria-pressed="'+(i===0)+'">'+name+'</button>').join('')+'</div>'+items.map(([,value],i)=>'<div class="choice" '+(i?'hidden':'')+'>'+value+'</div>').join('')+'</div>';
const nf=n=>n.toLocaleString('en-US');
function bars(label,months,values){
 const max=Math.max(...values);
 return '<div class="bars"><strong>'+label+'</strong>'+values.map((n,i)=>'<div><span>'+months[i]+'</span><i style="--value:'+100*n/max+'%"></i><b>'+nf(n)+'</b></div>').join('')+'</div>';
}
const gm=['Nov 24','Dic 24','Ene 25','Feb 25*'],uh=['Nov 25','Dic 25','Ene 26','Feb 26'];
function breakdown(title,columns,rows){
 const header=columns.map(v=>'<th scope="col">'+v+'</th>').join('');
 const content=rows.map(([name,...values])=>'<tr><th scope="row">'+name+'</th>'+values.map(v=>'<td>'+nf(v)+'</td>').join('')+'</tr>').join('');
 return '<details class="breakdown"><summary>'+title+'</summary><div tabindex="0"><table><thead><tr>'+header+'</tr></thead><tbody>'+content+'</tbody></table></div></details>';
}
const channelRows=[
 ['Web',121,343,501,245],['Facebook',274,476,619,277],['Instagram',270,530,619,273],
 ['X',271,480,611,274],['TikTok',105,195,177,70],['YouTube',51,100,128,44],
 ['LinkedIn',98,312,368,160]
];
const totals=gm.map((_,i)=>channelRows.reduce((sum,row)=>sum+row[i+1],0));
const channelTotals=channelRows.map(([, ...counts])=>counts.reduce((sum,n)=>sum+n,0));
const publications=breakdown('Desglose por canal y mes',['Canal',...gm,'Total'],[
 ...channelRows.map((row,i)=>[...row,channelTotals[i]]),['Total',...totals,totals.reduce((sum,n)=>sum+n,0)]
]);
const ads=breakdown('Comparar los cuatro meses',['Mes','Impresiones','Alcance','Registros'],[
 [uh[0],457560,234745,646],[uh[1],327782,194865,408],[uh[2],994188,499779,587],[uh[3],1205336,523404,904]
]);
const media={
 "10-0": "10-0.webp",
 "10-1": "10-1.webp",
 "10-2": "10-2.webp",
 "10-3": "10-3.jpg",
 "10-5": "10-5.jpg",
 "10-9": "10-9.jpg",
 "10-10": "10-10.jpg",
 "11-0": "11-0.jpg",
 "11-1": "11-1.jpg",
 "11-15": "11-15.webp",
 "11-16": "11-16.jpg",
 "12-0": "12-0.png",
 "12-1": "12-1.webp",
 "12-2": "12-2.webp",
 "12-4": "12-4.jpg",
 "13-0": "13-0.webp",
 "13-1": "13-1.jpg",
 "13-2": "escala-cobre.webp",
 "13-3": "13-3.jpg",
 "13-4": "13-4.webp",
 "13-5": "13-5.webp",
 "14-0": "14-0.jpg",
 "14-1": "14-1.jpg",
 "14-2": "14-2.jpg",
 "14-3": "14-3.jpg",
 "15-0": "15-0.webp",
 "15-1": "15-1.jpg",
 "15-2": "15-2.jpg",
 "16-0": "16-0.jpg",
 "16-1": "16-1.webp",
 "16-2": "16-2.jpg",
 "17-0": "17-0.jpg",
 "17-1": "17-1.jpg",
 "17-2": "17-2.jpg",
 "17-3": "17-3.jpg",
 "18-0": "18-0.webp",
 "18-1": "18-1.webp",
 "19-1": "19-1.jpg",
 "19-2": "19-2.jpg",
 "19-3": "19-3.webp",
 "19-4": "19-4.webp",
 "19-5": "19-5.jpg",
 "19-6": "19-6.webp",
 "22-0": "22-0.webp",
 "22-1": "22-1.webp",
 "22-2": "22-2.jpg",
 "22-3": "22-3.jpg",
 "23-0": "23-0.jpg",
 "23-1": "23-1.jpg",
 "23-2": "uha-mecanica.webp",
 "23-3": "23-3.jpg",
 "23-4": "23-4.jpg",
 "26-24": "26-24.webp",
 "26-25": "26-25.webp",
 "26-26": "26-26.jpg",
 "26-27": "26-27.jpg",
 "26-28": "26-28.jpg",
 "26-29": "26-29.jpg",
 "27-0": "27-0.webp",
 "27-1": "27-1.webp",
 "28-0": "28-0.jpg",
 "28-2": "28-2.jpg",
 "28-3": "28-3.jpg",
 "29-0": "29-0.webp",
 "29-1": "29-1.jpg",
 "29-3": "29-3.webp",
 "29-4": "29-4.jpg",
 "29-5": "29-5.jpg",
 "29-6": "29-6.jpg",
 "30-1": "30-1.webp",
 "30-2": "30-2.webp",
 "30-3": "30-3.webp",
 "30-4": "30-4.webp",
 "31-0": "31-0.webp",
 "31-1": "31-1.jpg",
 "31-2": "31-2.webp",
 "31-3": "31-3.webp",
 "31-4": "31-4.jpg",
 "brunette": "brunette.svg"
};
// Cada grupo reúne piezas originales con una explicación de mi participación.
const topics={
 gremol:{
  name:'Grupo GREMOL',role:'Community Manager y gestor web',date:'Enero 2024 – Febrero 2025 · Remoto',
  intro:'Redacté notas de política nacional para Revista Guinda y cubrí noticias de Tabasco y Quintana Roo para En Cambio Diario. Diseñé publicaciones, edité videos y administré en WordPress los contenidos de las tres marcas.',
  hero:['18-0','18-1'],legend:'Revista Guinda · Portadas de política nacional',
  tasks:[
   ['Redacción','Redacté notas políticas y regionales. Seleccioné la información principal de cada historia para preparar el titular y el texto de redes.'],
   ['Diseño y video','Preparé fotonotas, diseñé publicaciones y edité videos. Adapté cada pieza a la identidad de Guinda o EnCambio y al formato de cada red.'],
   ['Publicación web y redes','Administré los sitios en WordPress y distribuí el contenido en Facebook, Instagram, TikTok, YouTube, LinkedIn y X.'],
   ['Control diario','Registré el enlace de cada publicación por medio y canal. Comparé el volumen de trabajo, las vistas y el crecimiento orgánico de cada cuenta.']
  ],
  groups:{
   'Redes sociales':[
    ['19-1','Guinda · Cocina tradicional','Fotonota cultural con la imagen de la cocinera como protagonista y los canales de la revista al pie.'],
    ['19-2','Guinda · Toma de protesta','Cobertura política nacional. La fotografía de Claudia Sheinbaum en el Congreso lleva la identidad de la revista.'],
    ['19-5','EnCambio Tabasco · Actualidad local','Cobertura regional con la cabecera de Tabasco y los canales de En Cambio Diario.']
   ],
   'Portadas':[
    ['18-0','Mando &amp; poder','Portada de Revista Guinda dedicada a la presidenta Claudia Sheinbaum.'],
    ['18-1','Una nueva justicia','Portada de Revista Guinda sobre la reforma judicial.']
   ],
   'Medios':[
    ['19-4','Grupo Editorial y Empresarial Maya Olmeca','Grupo que reúne las tres marcas que administré.'],
    ['19-3','Revista Guinda','Periodismo político nacional.'],
    ['19-6','En Cambio Diario','Ediciones regionales de Tabasco y Quintana Roo.']
   ]
  }
 },
 uha:{
  name:'UHA Global',role:'Administrador de marketing',date:'Julio 2025 – Abril 2026 · Remoto, medio tiempo',
  intro:'En la Universidad Hispano Americana conecté las campañas de admisión con el seguimiento comercial. El equipo podía ver qué prospectos llegaban al CRM y de qué programa venían.',
  hero:['22-2','22-3'],legend:'Educación en línea · Salud',
  tasks:[
   ['Contenido y web','Diseñé anuncios, publicaciones y videos para los programas de formación en Estados Unidos. Administré las redes y el sitio web.'],
   ['Campañas','Gestioné Facebook Ads y Google Ads. Ajusté audiencias y piezas según los resultados y segmenté correos en Brevo y Constant Contact.'],
   ['Automatización','Conecté Facebook Lead Ads con Google Sheets y Bitrix24 mediante Apps Script. Revisé las diferencias entre los formularios recibidos y el tráfico que reportaba Meta.'],
   ['Soporte y análisis','Capacité al equipo, resolví incidencias técnicas y preparé informes mensuales. Desarrollé un panel de telemarketing para consultar conversiones por asesora.']
  ],
  groups:{
   'Formación':[
    ['22-1','Primera semana de pasantías','Difusión de prácticas para asistentes de farmacia.'],
    ['22-2','Asistente de farmacia','Promoción del curso en español.'],
    ['22-3','Home Care','Cuidados en el hogar y atención a pacientes.'],
    ['23-0','Programa Worker’s','Convocatoria para formación con mentoría.'],
    ['23-1','Asistente médico','Comunicación de las prácticas del programa.'],
    ['23-2','Mecánica','Anuncio del curso técnico en línea.']
   ],
   'Video vertical':[['23-3','Prácticas de farmacia','Fotograma de la serie de pasantías.'],['23-4','Experiencia estudiantil','Fotograma de una pieza vertical para redes.']],
   'Institución':[['22-0','UHA Educación en Línea','Identidad institucional aplicada a los contenidos.']]
  }
 },
 iw:{
  name:'Innovation Workshop (IW)',role:'Community Manager y automatización con IA',date:'3 de agosto de 2026 – Presente · Remoto',
  intro:'En Innovation Workshop monitoreo 30 cuentas activas de Facebook e Instagram, atiendo mensajes y comentarios, participo en el manejo de crisis y elaboro reportes semanales y mensuales sobre la opinión de la comunidad. Además automatizo procesos internos combinando Python, Google Apps Script e inteligencia artificial.',
  hero:[],legend:'Operación en curso · Confidencialidad de clientes',
  tasks:[
   ['Monitoreo de 30 cuentas de Meta','Seguimiento diario de páginas de Facebook y perfiles de Instagram (evolución documentada de 20 a 30 cuentas activas), revisando actividad, menciones y mensajes entrantes.'],
   ['Comunidad y manejo de crisis','Respuesta oportuna a mensajes y comentarios, moderación de incidencias sensibles y escalamiento coordinado para proteger la reputación digital de cada marca.'],
   ['Análisis de sentimiento y reportes','Elaboración de reportes semanales y mensuales de monitoreo y percepción de la audiencia para orientar decisiones editoriales y de atención.'],
   ['Automatización con IA y código','Desarrollo de automatizaciones de procesos internos mediante Google Apps Script, Python y vibecoding con Claude / Claude Code para agilizar flujos repetitivos.']
  ],
  groups:{}
 },
 radio:{
  name:'620 AM Sin Reservas',role:'Jefe de Edición',date:'Agosto 2022 – Enero 2024 · Grupo Multimedios',
  intro:'Dirigí la cobertura digital de la emisora en Tabasco. Combiné la edición de noticias de última hora con la producción de los programas en vivo.',
  hero:['16-1','17-0'],legend:'Panorama Sin Reservas · Identidad y noticias',
  tasks:[
   ['Mesa de edición','Coordiné la cobertura de actualidad y preparé titulares, notas y recursos audiovisuales para los canales digitales.'],
   ['Noticias en redes','Adapté fotografías y videos a las secciones de información, clima y contenidos virales.'],
   ['Al aire','Apoyé la producción en vivo de Panorama Sin Reservas y La Hora del Chaquiste.'],
   ['Identidad de la emisora','Diseñé piezas para presentar al equipo de conducción, celebrar el aniversario y felicitar a la audiencia.']
  ],
  groups:{
   'Noticias':[['17-0','Pronóstico del tiempo','Sección Entérate. Temperatura y condiciones del día.'],['17-1','Declaraciones presidenciales','Nota de política nacional sobre Andrés Manuel López Obrador.'],['17-2','Evacuación en Tel Aviv','Cobertura internacional del traslado del canciller alemán.'],['17-3','Un puente en Vietnam','Sección Virales. Fotografía y texto en dos columnas.']],
   'Emisora':[['16-0','Equipo de conducción','Presentación de las voces de Panorama Sin Reservas.'],['16-1','28 aniversario','Celebración de la emisora desde la cabina de radio.'],['16-2','Año Nuevo 2024','Mensaje de fin de año para la audiencia.']]
  }
 },
 identidad:{
  name:'Identidad visual',role:'Branding y diseño gráfico',date:'Logotipos · Papelería · Medios digitales',
  intro:'De la primera versión de un símbolo a su uso en tarjetas, carteles y perfiles de redes. Aquí se puede seguir la identidad de Planeta Marketiniano y la de la Red Mundial de Jóvenes Políticos.',
  hero:['13-0','13-3'],legend:'Planeta Marketiniano y After Food',
  tasks:[
   ['Planeta Marketiniano','Diseñé el logotipo de la agencia, su papelería básica, tarjetas, tickets, volantes, folletos y carteles. También trabajé la animación del logo en 3D y sus aplicaciones digitales.'],
   ['Red Mundial de Jóvenes Políticos','Como coordinador de prensa en Tabasco preparé variantes del logotipo para medios digitales, convocatorias y materiales de difusión. También realicé cobertura audiovisual y difundí iniciativas como «Hora de ayudar», una convocatoria de voluntariado por la emergencia estatal.'],
   ['Marcas y organizaciones','Adapté símbolos, tipografía y color al giro de cada proyecto, desde negocios de comida y belleza hasta bienes raíces y organizaciones juveniles.']
  ],
  groups:{
   'Logotipos':[
    ['13-0','Planeta Marketiniano','Agencia de mercadotecnia y publicidad.'],
    ['brunette','Brunette Nails','Identidad para una estilista de uñas.'],
    ['13-3','After Food','Comida rápida en Minatitlán, Veracruz.'],
    ['13-5','Brownie House','Tienda de postres y repostería.'],
    ['13-2','Grupo Escala','Bienes raíces y construcción.'],
    ['13-1','SUMATIUJAT','Identidad sindical.'],
    ['13-4','Organización Mundial de la Juventud','Emblema de la organización juvenil.'],
    ['26-25','AlexDom104','Marca de creación de contenidos y blog personal.']
   ],
   'Planeta Marketiniano':[
    ['10-0','Identidad principal','Símbolo y nombre de la agencia.'],
    ['10-2','Isotipo','El planeta, el anillo y las naves.'],
    ['10-1','Nombre de marca','Versión tipográfica en verde.'],
    ['10-5','Presentación de servicios','Diseño gráfico vectorial, gestión de comunidades y asesoría de marketing.'],
    ['10-9','Formato de venta','Papelería para el registro de pedidos.'],
    ['10-10','Hoja membretada','Aplicación de la marca como fondo de documento.'],
    ['11-0','Tarjeta de presentación','Servicios de diseño y canales de contacto.'],
    ['11-15','Cabecera digital','Versión horizontal sobre un fondo espacial.'],
    ['11-16','Diseña con nosotros tu mundo','Aplicación de campaña con el fondo original y el mensaje en HTML.'],
    ['promoflyer','Flyer para redes sociales','Anuncio de archivo reconstruido en HTML. Los precios corresponden a la campaña original.'],
    ['promostickers','Stickers y calcomanías','Promoción de tres diseños personalizables. Precio de archivo.'],
    ['10-3','Universo de marca','Aplicación del logotipo de la agencia sobre el fondo espacial.']
   ],
   'RMJP':[['12-0','Red Mundial de Jóvenes Políticos','Variación del símbolo en una tinta.'],['12-1','Convocatoria de Tabasco','Invitación a nuevos agentes de cambio.'],['12-2','Tríptico','Material informativo para jóvenes.'],['12-4','¿Quiénes somos y hacia dónde vamos?','Difusión de un encuentro de la organización.']]
  }
 },
 anuncios:{
  name:'Publicidad',role:'Diseño de campañas',date:'Promociones · Eventos · Servicios',
  intro:'Diseñé anuncios para productos, servicios y convocatorias. En una oferta le di prioridad al producto y al precio. En un evento, al tema, la fecha y la forma de participar.',
  hero:['14-3','15-1'],legend:'Gastronomía y promoción de temporada',
  tasks:[
   ['Promociones','Organicé la fotografía, el precio y la llamada a la acción en piezas para comida, moda, bienes raíces y servicios de impresión.'],
   ['Difusión','Preparé invitaciones, anuncios de conferencias y mensajes de temporada para redes y formatos impresos.']
  ],
  groups:{
   'Comercial':[['14-3','Súper delicioso','Promoción de comida rápida.'],['15-1','Summer Sale','Anuncio de moda con descuento de temporada.'],['11-1','Modern Home for Sale','Ficha de promoción inmobiliaria.'],['14-1','Tarjetas de presentación','Oferta de impresión a una o dos caras.'],['15-2','Global Business Solutions','Diseño vertical para servicios empresariales.']],
   'Eventos y comunidad':[['14-0','Día de las Madres','Felicitación de la Red Mundial de Jóvenes Políticos.'],['14-2','Democratización de la inteligencia artificial','Difusión de una conferencia en Microsoft Teams.'],['15-0','¡Súmate a la Red!','Convocatoria para agentes de cambio en Tabasco.']]
  }
 },
 marca:{
  name:'AlexDom104',role:'Streamer y creador de contenido',date:'Desde enero de 2022 · Marca personal',
  intro:'Construí una identidad para mis directos, clips, lanzamientos de música y sorteos. La misma marca aparece en la pantalla de espera, en el directo y en las piezas que publico después.',
  hero:['26-26','26-27'],legend:'Lanzamiento musical y sorteo de la comunidad',
  tasks:[
   ['Identidad','Diseñé una firma para espacios horizontales y un avatar circular para los perfiles de la comunidad.'],
   ['Transmisión','Preparé las escenas de OBS, los marcos de la cámara, las transiciones y los avisos de inicio.'],
   ['Edición y comunidad','Edité momentos de los directos en vertical y preparé las publicaciones de sorteos y estrenos musicales.']
  ],
  groups:{
   'Comunidad':[['26-26','Lanzamiento musical','Anuncio de estreno y plataformas de escucha.'],['26-27','Sorteo de RimWorld','Invitación para la comunidad de Twitch.'],['26-28','Clip de gameplay','Fotograma de video vertical.'],['26-29','Desde el directo','Fotograma del formato vertical con cámara.']],
   'Escenas OBS':[['27-1','Pronto iniciamos','Pantalla de espera de la transmisión.'],['27-0','Marco de cámara','Escena base con banda de redes y espacio para la cámara.']],
   'Marca':[['26-24','Firma horizontal','Logotipo sin avatar.'],['26-25','Avatar','Versión circular para redes.']]
  }
 },
 tecnologia:{
  name:'Código y producción',role:'Desarrollo y automatización',date:'Web · Programación · Edición audiovisual',
  intro:'Aprendí a programar al construir herramientas para mi comunidad y mi trabajo. Conecté formularios, sorteos, contadores en tiempo real y reportes de ventas con datos en la nube.',
  hero:['28-2','29-5'],legend:'Panel de telemarketing y producción en OBS',
  tasks:[
   ['Web y datos','Construí páginas con HTML, CSS y JavaScript. Usé Python para procesar datos y Apps Script para conectar formularios, hojas de cálculo y APIs.'],
   ['Panel de telemarketing','Integré Bitrix24 con Google Sheets. Programé la sincronización incremental de oportunidades y el seguimiento de cambios. El panel filtra fechas, calcula la conversión por asesora y envía informes HTML por correo.'],
   ['Mod de RimWorld','Desarrollé en C# con Verse un bisonte volador inspirado en Avatar. Implementé viajes entre mapas, pasajeros con capacidad dinámica, despegue, aterrizaje y guardado de la partida. La distancia afecta el desgaste y puede activar eventos de fatiga.'],
   ['OBS Studio','Configuré Aitum Multistream para emitir en Twitch, YouTube, Kick, Trovo y Facebook. Usé dos lienzos independientes, más de ocho escenas, diez pistas de audio y alertas automáticas.'],
   ['Filmora','Edité clips, reels y anuncios con varias capas, animación por fotogramas clave y transiciones propias. Separé voz, música y efectos para exportar a YouTube y a formatos verticales.']
  ],
  groups:{
   'Desarrollo web':[['28-2','Telemarketing · UHA Global','Panel de conversión y reportes por asesora.'],['28-0','Portal de AlexDom104','Versión anterior de mi sitio y mis herramientas para directos.'],['28-3','Catálogo de música','Página de lanzamientos y selección de canciones.']],
   'RimWorld':[['29-4','RimWorld','Juego base del proyecto de programación.'],['29-0','Bisonte en giro','Orientación del personaje en el mapa.'],['29-3','Vista lateral','Diseño del bisonte volador.'],['29-1','Prueba en partida','Personaje integrado en el escenario del juego.']],
   'Producción':[['29-5','OBS Studio','Multitransmisión y distribución de escenas.'],['29-6','Filmora','Montaje de clips en una línea de tiempo multicapa.']]
  }
 },
 ia:{
  name:'IA creativa',role:'Producción asistida',date:'Imagen · Música · Redacción',
  intro:'Exploré cómo cambia una misma persona al variar el escenario, el encuadre y la escala. También probé herramientas para componer música y revisar textos.',
  hero:['30-1','30-2'],legend:'Retrato al atardecer y escena en miniatura',
  tasks:[
   ['Stable Diffusion y Gemini','Trabajé con referencias de rostros para crear retratos realistas e ilustrados y comparé distintas composiciones.'],
   ['Suno','Experimenté con canciones de distintos estilos para mis contenidos y directos. Evalué la naturalidad de la voz y el resultado musical.'],
   ['Claude','Lo utilicé como apoyo para ordenar ideas, buscar información y corregir textos. Revisé los datos y la redacción antes de publicar.']
  ],
  groups:{
   'Imagen':[['30-1','Atardecer','Retrato urbano con luz de atardecer.'],['30-2','Entre teclas','Cambio de escala en un escritorio.'],['30-4','En la pista','Retrato desde el habitáculo de un monoplaza.'],['30-3','Gemini','Herramienta utilizada para explorar variantes visuales.']],
   'Música':[['31-1','Biblioteca de canciones','Interfaz de composición y catálogo de pruebas.'],['31-0','Suno','Herramienta de creación musical.'],['31-2','SoundCloud','Plataforma de audio.']],
   'Texto':[['31-4','Asistencia editorial','Entorno de trabajo para consultas y revisión de contenidos.'],['31-3','Claude','Herramienta de apoyo a la redacción.']]
  }
 },
 enfoque:{
  name:'Cómo trabajo',role:'Alexis Enrique Pérez Escalante',date:'Mercadotecnia · Villahermosa, Tabasco',
  intro:'Soy práctico, directo y autodidacta. Prefiero trabajar a distancia y estoy abierto a colaborar de forma presencial o híbrida. Al empezar, acordamos qué necesitamos resolver, qué voy a entregar y cómo mediremos el resultado.',
  hero:['26-25'],legend:'AlexDom104',
  tasks:[
   ['Por proyecto','Como freelance acuerdo entregables, fechas, revisiones y honorarios por proyecto, hora o periodo. Organizo mis tiempos para cumplir con el alcance acordado.'],
   ['Empleo formal','Busco definir por escrito funciones, horario, salario y prestaciones. Un acuerdo informal deja esos puntos sin documentar.'],
   ['Trabajo remoto','Acuerdo con el equipo los horarios, las prioridades, los medios de contacto y la forma de reportar avances. Trabajar desde casa también puede ser parte de un empleo formal.']
  ],
  groups:{'Marca personal':[['26-25','AlexDom104','Identidad de mi proyecto personal.']]}
 }
};
// Piezas individuales de las ediciones anteriores del portafolio.
const archive={
 identidad:{
  'Marcas e ilustración':[
   ['planeta-tierra','Planeta Marketiniano · Tierra','Primera variante con el globo terráqueo y un anillo.'],
   ['planeta-papeleria','Planeta Marketiniano · Aplicación','Una composición cuadrada con las diagonales y los colores de la agencia.'],
   ['honda-classic','The Honda Classic','Emblema de inspiración mecánica con pistones y llaves cruzadas.'],
   ['mordern-house','Mordern House','Composición tipográfica y símbolo de vivienda.'],
   ['frica','Frica','Símbolo de una gota enmarcada por tres colores.'],
   ['guglar','Guglar','Logotipo ilustrado para una marca de servicios escolares.'],
   ['iguana','Iguana','Ilustración de perfil construida con líneas y planos de color.']
  ],
  'Prensa y eventos':[
   ['rmjp-cunduacan','Toma de protesta · Cunduacán','Convocatoria para la transmisión de la Red Mundial de Jóvenes Políticos.'],
   ['rmjp-invitado','Celebrando con la Red · Invitado','Presentación del invitado y horario de la transmisión en Facebook Live.'],
   ['rmjp-programa','Celebrando con la Red · Programa','Agenda de actividades de la edición 2019–2020.']
  ]
 },
 anuncios:{
  'Pozolazo':[
   ['pozolazo-local','Antes de abrir','Anuncio de apertura en el espacio urbano de Villahermosa.'],
   ['pozolazo-vaso','La felicidad es un pozolazo','Fotografía del envase con el mensaje de la marca.'],
   ['pozolazo-ciudad','Un momento Pozolazo','El producto en primer plano y la ciudad como fondo.']
  ],
  'Archivo gráfico':[
   ['canos-fest','Cano’s Fest','Invitación con motivos tropicales y tipografía de alto contraste.'],
   ['planeta-formatos','Planeta Marketiniano · Formatos de impresión','Anuncio de archivo. El precio y los datos de la pieza corresponden a la campaña original.']
  ]
 },
 uha:{
  'Otras campañas':[
   ['uha-home','Home Care en español','Una segunda versión para el programa de cuidados en casa, con énfasis en el acompañamiento.'],
   ['uha-pasantia','Pasantía de asistente médico','Comunicación de las prácticas del programa de asistencia médica.']
  ]
 },
 marca:{'Archivo de marca':[['avatar-inicial','AlexDom104 · Avatar anterior','Versión con retrato y firma del canal, previa al avatar ilustrado.']]},
 ia:{'Retratos de archivo':[
  ['ia-automovil','Escena en carretera','Retrato de cuerpo entero con automóvil y luz natural.'],
  ['ia-ilustracion','Personaje ilustrado','Estudio de pose y vestuario con acabado ilustrado.'],
  ['ia-armadura','Retrato con armadura','Variación de vestuario y textura en un entorno de ciencia ficción.']
 ]}
};
for(const [id,groups] of Object.entries(archive)){
 Object.assign(topics[id].groups,groups);
 for(const entries of Object.values(groups))for(const [key] of entries)media[key]=key+'.webp';
}

const followers=[
 ['Instagram',1723,2125,2393,2661,100716],['Facebook',4891,4900,4922,4944,211302],
 ['TikTok',287,340,375,410,53000],['YouTube',11,12,13,15,2779],['LinkedIn',5,5,6,7,5282],['X',289,295,299,307,12000]
];
const reports={
 gremol:[
  ['Producción y distribución','Una nota, un video o una fotonota cuentan como una pieza. Si la publiqué en cinco canales, registré cinco enlaces. En promedio, cada pieza llegó a cuatro canales.',
   switcher('Producción',[
    ['Publicaciones',bars('Publicaciones por mes',gm,totals)],
    ['Originales',bars('Piezas producidas',gm,[277,599,783,357])],
    ['Canales',bars('Publicaciones acumuladas',channelRows.map(row=>row[0]),channelTotals)]
   ])+publications+breakdown('Distribución por pieza',['Mes','Piezas','Publicaciones','Promedio'],gm.map((mes,i)=>[mes,[277,599,783,357][i],totals[i],['4.3×','4.1×','3.9×','3.8×'][i]]))],
  ['Audiencia orgánica','Instagram pasó de 1,723 a 2,661 seguidores. Durante este periodo las cuentas crecieron sin publicidad pagada.',
   switcher('Seguidores por red',followers.map(([n,...v])=>[n,bars('Seguidores en '+n,gm,v.slice(0,4))]))+breakdown('Seguidores y máximo de vistas',['Red',...gm,'Vistas máx.'],followers)]
 ],
 uha:[
  ['Facebook Ads','El periodo incluye 85 campañas entre activas, pausadas y pruebas A/B. La suma de los alcances mensuales fue de 1,452,793 y puede incluir a una misma persona en distintos meses.',
   switcher('Indicador',[
    ['Prospectos',bars('Registros en CRM',uh,[646,408,587,904])],
    ['Impresiones',bars('Impresiones mensuales',uh,[457560,327782,994188,1205336])],
    ['Alcance',bars('Alcance mensual',uh,[234745,194865,499779,523404])],
    ['Campañas',bars('Campañas activas por mes',uh,[5,4,5,5])],
    ['Inversión',bars('Inversión aproximada en USD',uh,[4500,2200,4600,6400])+'<p>El total estimado fue de 17,700 USD. Los importes son aproximados por acuerdo de confidencialidad.</p>']
   ])+ads],
  ['Campañas de febrero','Asistente Médico y Farmacia generaron 904 registros en el CRM, unos 32 diarios. Separé las visitas a las páginas de destino de los formularios de contacto y propuse ajustes para mejorar la captación.',
   switcher('Objetivo',[
    ['Formularios',bars('Prospectos en CRM',['Médico','Farmacia'],[428,476])],
    ['Tráfico',bars('Visitas a la página de destino',['Workers','Aire acond.','Mecánica'],[158,189,189])]
   ])+breakdown('Comparar los cinco anuncios',['Campaña','Impresiones','Alcance','Meta','Resultado'],[
    ['Asistente médico',128833,45318,332,'428 registros'],['Farmacia',180943,69778,368,'476 registros'],['Workers',165923,92762,10411,'158 visitas'],['Aire acondicionado',331180,167256,4456,'189 visitas'],['Mecánica',248008,142507,4203,'189 visitas']
   ])],
  ['Redes sin pauta','Del 8 de diciembre de 2025 al 7 de marzo de 2026, los reels generaron el 85.9 % de las visualizaciones y el 87.1 % de las interacciones en Instagram. El 96.4 % del alcance de Facebook fue de audiencia nueva.',
   figures(['181,621','Vistas en Instagram'],['1,896,005','Vistas en Facebook'],['3,377','Vistas en YouTube'])+
   breakdown('Detalle de los 90 días',['Plataforma','Febrero','Dato destacado'],[['Instagram','55,964 de alcance','181,621 vistas'],['Facebook',355222,'+134 % de vistas'],['YouTube','3,377 vistas','+10 suscriptores'],['TikTok',563,'98.5 % de alcance orgánico']])]
 ],
 iw:[
  ['Operación en curso','Trabajo remoto enfocado en seguimiento diario de comunidades en Meta y optimización de flujos internos. Las capturas y tableros internos de las cuentas gestionadas se mantienen privados por confidencialidad.',
   steps(
    ['Monitoreo continuo','Revisión diaria de 30 cuentas de Facebook e Instagram para detectar conversaciones relevantes y comentarios prioritarios.'],
    ['Atención y manejo de crisis','Seguimiento a mensajes y respuestas con protocolos claros de moderación y escalamiento.'],
    ['Reportes de opinión','Consolidación semanal y mensual del sentimiento de la comunidad y hallazgos clave.'],
    ['Automatización con IA','Scripts en Python y Google Apps Script asistidos con Claude para reducir carga operativa manual.']
   )]
 ]
};
const highlights={
 gremol:['Noviembre 2024 – Febrero 2025',['2,016','Piezas originales'],['7,992','Publicaciones'],['+54.4 %','Seguidores en Instagram']],
 uha:['Noviembre 2025 – Febrero 2026',['2,545','Prospectos en CRM'],['2,984,866','Impresiones'],['904','Registros en febrero']],
 iw:['3 de agosto de 2026 – Presente · Remoto',['30','Cuentas de Meta monitoreadas'],['Semanal / mensual','Reportes y sentimiento'],['IA + Código','Apps Script, Python y Claude']]
};
const disciplines=[
 ['Mercadotecnia','Definir estrategia, posicionamiento y captación.'],
 ['Diseño gráfico','Desarrollar marcas, anuncios y materiales digitales.'],
 ['Creación de contenido y redacción','Escribir para blogs, anuncios, páginas web y redes.'],
 ['Gestión de comunidad','Programar publicaciones, escuchar y responder a la audiencia.'],
 ['Gestión de contenido','Organizar, actualizar y optimizar publicaciones en varios canales.'],
 ['Edición audiovisual','Producir y editar videos, reels, clips y podcasts.'],
 ['Ventas','Prospectar, dar seguimiento comercial y cerrar ventas.'],
 ['Desarrollo web','Crear, mantener y optimizar sitios, gestores de contenido y complementos.'],
 ['Relaciones públicas','Coordinar la comunicación institucional, los medios y los eventos.']
];
function projectMethod(section){
 const formats=[
  ['Web','Nota con contexto y fotografías.'],['Facebook','Texto breve y enlace a la nota.'],
  ['Instagram','Carrusel o reel con los puntos principales.'],['TikTok','Video vertical con un inicio breve.'],
  ['YouTube','Clip con título y descripción.'],['LinkedIn','Síntesis para una audiencia profesional.'],
  ['X','Titular y datos clave en un hilo.']
 ];
 const picker='<div class="distribution"><div><h3>Una idea en varios canales</h3><p>Por ejemplo, una entrevista puede convertirse en una nota, un carrusel y un video. Elige dónde publicarla para ver qué prepararía para cada canal.</p><div class="filters">'+
 formats.map(([name],i)=>'<button data-platform="'+i+'" aria-pressed="'+(i<3)+'">'+name+'</button>').join('')+
 '</div></div><div class="demo"><output aria-live="polite"></output><ul>'+formats.map(([name,text])=>'<li><b>'+name+'</b> '+text+'</li>').join('')+'</ul><button data-next="gremol">Ver el caso de GREMOL →</button></div></div>';
 return '<div id="process" tabindex="-1">'+section('Del encargo a la entrega',steps(
  ['Definir el objetivo','Acordamos el público, el mensaje, los canales y el resultado esperado. Si se trata de una vacante, primero reviso las funciones del puesto para hablar de compensación.'],
  ['Planear y producir','Preparo el calendario editorial, los textos y los formatos. En un proyecto mensual comparto la propuesta antes de iniciar el siguiente mes.'],
  ['Revisar y publicar','Acordamos las rondas de cambios. Con las piezas aprobadas, programo las publicaciones, atiendo comentarios y doy seguimiento a la comunidad.'],
  ['Medir y ajustar','Registro los enlaces y comparo el alcance, las interacciones y los registros. En campañas de captación verifico los formularios en el CRM y preparo el informe de resultados.']
 ))+'</div><div id="channels" tabindex="-1">'+section('Contenido y publicaciones',picker)+'</div>'+
 section('Qué acordamos antes de empezar','<div class="duties"><div><h3>Alcance y pagos</h3><p>Dejamos por escrito las piezas originales, adaptaciones, formatos, fechas de entrega, anticipo y calendario de pagos. Si hay una urgencia o cambios adicionales, revisamos el costo antes de avanzar.</p></div><div><h3>Publicidad</h3><p>La propuesta separa mis honorarios por configurar y gestionar las campañas del presupuesto que el cliente destina a las plataformas publicitarias.</p></div></div>');
}
function wireDistribution(container){
 const panel=container.querySelector('.distribution');
 if(!panel)return;
 const platforms=[...panel.querySelectorAll('[data-platform]')];
 function update(){
  const picked=platforms.map(b=>b.getAttribute('aria-pressed')==='true');
  panel.querySelectorAll('li').forEach((item,i)=>item.hidden=!picked[i]);
  const n=picked.filter(Boolean).length;
  panel.querySelector('output').textContent='1 contenido · '+n+(n===1?' publicación':' publicaciones');
 }
 platforms.forEach(btn=>btn.onclick=()=>{
  btn.setAttribute('aria-pressed',btn.getAttribute('aria-pressed')!=='true');
  update();
 });
 update();
}

function openProject(id,box){
 const project=topics[id],{name,role,date,intro,hero,legend,groups,tasks}=project;
 const pieces=Object.entries(groups).flatMap(([group,items])=>items.map(([file,title,text])=>({file,title,text,group})));
 const stat=highlights[id],list=maps.folio[2].map(b=>b[1]),idx=list.indexOf(id);
 const isPortfolioCase=id!=='enfoque';
 const hasGallery=isPortfolioCase && pieces.length>0;
 const caseBadge=isPortfolioCase?' ('+(idx+1)+'/'+list.length+')':'';
 const journey='<nav class="cv-journey" aria-label="Secuencia del recorrido profesional">'+
  '<button type="button" data-next="cv">CV</button><span aria-hidden="true">→</span>'+
  '<button type="button" data-next="folio"'+(isPortfolioCase?' aria-current="step"':'')+'>1. Portafolio'+caseBadge+'</button><span aria-hidden="true">→</span>'+
  '<button type="button" data-next="servicios.html">2. Servicios</button><span aria-hidden="true">→</span>'+
  '<button type="button" data-next="enfoque"'+(id==='enfoque'?' aria-current="step"':'')+'>3. Cómo trabajo</button><span aria-hidden="true">→</span>'+
  '<a href="https://wa.me/message/HWRBARPCG3FXI1" target="_blank" rel="noopener">4. WhatsApp ↗</a>'+
 '</nav>';
 let seqFooter='';
 if(isPortfolioCase){
  const prevId=idx>0?list[idx-1]:'folio';
  const prevLabel=idx>0?'← Anterior · '+topics[prevId].name:'← Mapa de Portafolio';
  const isLast=idx===list.length-1;
  const nextId=isLast?'servicios.html':list[idx+1];
  const nextLabel=isLast?'Siguiente paso · Servicios y Cotizador →':'Siguiente ('+(idx+2)+'/'+list.length+') · '+topics[nextId].name+' →';
  const jumpBtn=isLast
   ?'<button type="button" class="seq-stage" data-next="folio">Ver los '+list.length+' casos</button>'
   :'<button type="button" class="seq-stage" data-next="servicios.html">Paso 2 · Ir a Servicios →</button>';
  seqFooter='<footer class="study-seq"><div class="seq-controls"><button type="button" data-next="'+prevId+'">'+prevLabel+'</button><button type="button" class="seq-primary" data-next="'+nextId+'">'+nextLabel+'</button>'+jumpBtn+'</div><nav>'+contact+'</nav></footer>';
 }else{
  seqFooter='<footer class="study-seq"><div class="seq-controls"><button type="button" data-next="servicios.html">← Anterior · Servicios y Cotizador</button><a class="seq-primary" href="https://wa.me/message/HWRBARPCG3FXI1" target="_blank" rel="noopener">Paso 4 · Contactar por WhatsApp ↗</a><button type="button" class="seq-stage" data-next="folio">Volver a Portafolio</button></div><nav><a href="mailto:alexis_enrique97@outlook.com">Correo ↗</a></nav></footer>';
 }
 const art=(item,lazy=false)=>{
  const source=file=>'Images/proyectos/'+media[file];
  if(item.file.startsWith('promo')){
   const flyer=item.file==='promoflyer';
   const samples=flyer?['11-1','14-3','15-1','14-2']:['10-0','13-3','13-5'];
   return '<span class="poster offer"><span class="samples">'+samples.map(k=>'<img src="'+source(k)+'" alt="">').join('')+
    '</span><b>'+item.title+'</b><span>'+(flyer?'Diseño digital':'3 stickers diferentes')+'</span><em>Desde $'+(flyer?'250':'155')+' + IVA</em><span>@Planeta.Marketiniano</span></span>';
  }
  const img='<img '+(lazy?'loading="lazy" ':'')+'src="'+source(item.file)+'" alt="'+item.title+'">';
  if(item.file==='10-3')return '<span class="poster">'+img+'<img alt="" src="'+source('10-0')+'"></span>';
  if(item.file==='11-16')return '<span class="poster">'+img+'<img alt="" src="'+source('10-0')+'"><b>Diseña con nosotros tu mundo</b></span>';
  return img;
 };
 const section=(title,content)=>'<section class="part"><h2>'+title+'</h2>'+content+'</section>';
 const activity='<div class="duties">'+tasks.map(([h,t])=>'<div><h3>'+h+'</h3><p>'+t+'</p></div>').join('')+'</div>';
 const heroArt=hero.map(file=>{
  const index=pieces.findIndex(x=>x.file===file);
  return '<button class="cover" data-piece="'+index+'" aria-label="Ampliar '+pieces[index].title+'">'+art(pieces[index])+'</button>';
 }).join('');
 const leadVisual=heroArt
  ?'<figure><div class="feature">'+heroArt+'</div><figcaption>'+legend+'</figcaption></figure>'
  :'<aside class="iw-card" aria-label="Resumen operativo de Innovation Workshop"><div class="iw-head"><img class="iw-logo" src="Images/proyectos/iw-logo.png" alt="Logotipo de Innovation Workshop"><span class="iw-pill">● En curso · Desde el 3 de agosto de 2026</span></div><strong>30 cuentas de Meta</strong><p>Monitoreo continuo de Facebook e Instagram, manejo de crisis, análisis de opinión y automatización con Python, Google Apps Script y Claude.</p><div class="iw-tags"><span>Meta Business Suite</span><span>Apps Script</span><span>Python</span><span>Claude Code</span><span>Reportes</span></div><small>Materiales internos de clientes protegidos por confidencialidad.</small></aside>';
 const actions='<nav class="shortcuts">'+(hasGallery?'<button data-jump="work">Ver piezas ↓</button>':isPortfolioCase?'':'<button data-jump="process">Proceso ↓</button><button data-jump="channels">Probar canales ↓</button>')+'<button data-jump="tasks">'+(isPortfolioCase?'Mis actividades':'Cómo colaboro')+' ↓</button>'+(stat?'<button data-jump="stats">'+(id==='iw'?'Operación y alcance':'Resultados')+' ↓</button>':'')+'</nav>';
 const results=stat?'<div id="stats" tabindex="-1">'+section(id==='iw'?'Operación y alcance':'Resultados','<p>'+stat[0]+(id==='gremol'?' · * Febrero incluye aproximadamente 14 días.':'')+'</p>'+figures(...stat.slice(1))+reports[id].map(([h,t,demo])=>'<div class="report"><div><h3>'+h+'</h3><p>'+t+'</p></div><div class="demo">'+demo+'</div></div>').join(''))+'</div>':'';
 const filters=['Todas',...Object.keys(groups)].map((g,i)=>'<button data-filter="'+i+'" aria-pressed="'+!i+'">'+g+'</button>').join('');
 const gallery='<div id="work" tabindex="-1">'+section('Piezas del proyecto','<nav class="filters" aria-label="Filtrar piezas">'+filters+'</nav><div class="pieces"></div>')+'</div>';
 const about=id!=='enfoque'?'':projectMethod(section)+section('Quién hace qué','<p>Al definir un puesto, separo las funciones de cada disciplina. Así podemos acordar prioridades, responsabilidades y recursos desde el inicio.</p>'+steps(...disciplines))+
 section('Trabajemos juntos','<p>Busco proyectos con objetivos claros y espacio para proponer soluciones. Me interesa combinar estrategia, diseño y herramientas digitales en un equipo que valore el trabajo y sus resultados.</p><p>AlexDom104 · @AlexDom104 · AlexDom104.Oficial · AlexDom104#0411</p>');
 const folioEntry=maps.folio[2].find(b=>b[1]===id);
 const orbIcon=folioEntry?folioEntry[2]:'fx';
 const orbTitle=folioEntry?folioEntry[0]:name;
 const orbSub=folioEntry?(folioEntry[3]||''):'Proceso y colaboración';
 const orbRose=['marca','tecnologia','ia'].includes(id);
 const topOrb='<div class="study-orb-stage">'+
  '<div class="study-top-orb'+(orbRose?' rose':'')+'" aria-hidden="true">'+
   '<svg class="study-orb-ring" viewBox="0 0 200 200"><ellipse cx="100" cy="100" rx="92" ry="38" transform="rotate(-22 100 100)"/><ellipse class="ring-2" cx="100" cy="100" rx="84" ry="44" transform="rotate(24 100 100)"/><circle class="ring-dot" cx="185" cy="70" r="3.4"/></svg>'+
   '<svg class="study-orb-ico" viewBox="0 0 24 24"><path d="'+icons[orbIcon]+'"/></svg>'+
   '<strong>'+orbTitle+'</strong>'+(orbSub?'<small>'+orbSub+'</small>':'')+
  '</div>'+
 '</div>';
 box.innerHTML='<article class="study" data-project="'+id+'">'+journey+topOrb+'<header class="lead"><div><small>'+date+'</small><h1>'+name+'</h1><h2>'+role+'</h2><p>'+intro+'</p>'+actions+'</div>'+leadVisual+'</header>'+
 (hasGallery?gallery:'')+'<div id="tasks" tabindex="-1">'+section(isPortfolioCase?'Mis actividades':'Cómo colaboro',activity)+'</div>'+(isPortfolioCase?results:about)+
 seqFooter+'</article>'+
 '<dialog id="detail" aria-labelledby="piece-title"><div class="light-tools"><span id="counter"></span><button id="enlarge">Ampliar +</button><button id="dismiss">Cerrar ×</button></div><div class="canvas"></div><div class="light-caption"><button id="previous" aria-label="Pieza anterior">‹</button><div aria-live="polite"><strong id="piece-title"></strong><span id="description"></span></div><button id="next" aria-label="Pieza siguiente">›</button></div></dialog>';
 if(id==='enfoque')wireDistribution(box);
 let selected=pieces,active=0,start;
 const light=$('detail'),surface=light.querySelector('.canvas');
 function filter(i){
  selected=i?pieces.filter(t=>t.group===Object.keys(groups)[i-1]):pieces;
  box.querySelectorAll('[data-filter]').forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
  box.querySelector('.pieces').innerHTML=selected.map(item=>'<button class="piece" data-piece="'+pieces.indexOf(item)+'"><span class="mat">'+art(item,true)+'</span><span class="meta">'+item.group+'</span><strong>'+item.title+'</strong><span>'+item.text+'</span></button>').join('');
 }
 if(hasGallery)filter(0);
 function zoom(value){
  surface.classList.toggle('large',value);
  $('enlarge').textContent=value?'Ajustar −':'Ampliar +';
  surface.scrollTo((surface.scrollWidth-surface.clientWidth)/2,0);
 }
 function display(n){
  active=(n+selected.length)%selected.length;
  const item=selected[active];
  $('counter').textContent=(active+1)+' / '+selected.length;
  $('piece-title').textContent=item.title;
  $('description').textContent=item.text;
  surface.innerHTML=art(item);
  $('previous').disabled=$('next').disabled=selected.length===1;
  if(!light.open)light.showModal();
  zoom(false);
 }
 $('dismiss').onclick=()=>light.close();
 $('enlarge').onclick=surface.onclick=()=>zoom(!surface.classList.contains('large'));
 $('previous').onclick=()=>display(active-1);
 $('next').onclick=()=>display(active+1);
 light.onkeydown=e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();display(active+(e.key==='ArrowRight'?1:-1))}
 };
 surface.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null};
 surface.ontouchend=e=>{
  if(!start||surface.classList.contains('large'))return;
  const end=e.changedTouches[0],dx=end.clientX-start.clientX;
  if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(end.clientY-start.clientY)*1.4){e.preventDefault();display(active+(dx<0?1:-1))}
 };
 box.onclick=e=>{
  const btn=e.target.closest('button');
  if(!btn||light.contains(btn))return;
  const data=btn.dataset;
  if(data.next)go(data.next);
  if(data.jump){
   const dest=$(data.jump);
   dest.focus({preventScroll:true});
   dest.scrollIntoView({behavior:paused?'instant':'smooth'});
  }
  if(data.filter!==undefined)filter(+data.filter);
  if(data.piece!==undefined){
   if(btn.classList.contains('cover')&&hasGallery)filter(0);
   display(selected.indexOf(pieces[+data.piece]));
  }
  if(btn.closest('.choices')){
   const group=btn.closest('.switcher'),keys=[...group.querySelectorAll('button')];
   keys.forEach(k=>k.setAttribute('aria-pressed',k===btn));
   group.querySelectorAll('.choice').forEach((item,i)=>item.hidden=keys[i]!==btn);
  }
 };
 box.scrollTop=0;
 $('close').focus({preventScroll:true});
}


const resume=[
 ['Innovation Workshop (IW)','3 de agosto de 2026 – Presente','Community Manager y automatización con IA · Remoto',
 'Monitoreo 30 cuentas de Facebook e Instagram. Respondo mensajes y comentarios, participo en el manejo de crisis y preparo informes semanales y mensuales sobre la opinión de la comunidad. Automatizo procesos con Apps Script, Python y Claude.','iw'],
 ['Grupo Tecnopack','28 de junio – 31 de agosto de 2026','Asesor de marketing · Remoto',
 'Preparé diseños y maquetas para presentaciones a clientes. Gestioné campañas en Meta Ads y contenidos en Facebook, Instagram, TikTok y LinkedIn.'],
 ['UHA Global','Julio 2025 – Abril 2026','Administrador de marketing · Estados Unidos, remoto',
 'Gestioné campañas en Meta y Google, correos segmentados en Brevo y Constant Contact y mantenimiento web. Conecté Facebook Lead Ads con Bitrix24 mediante Apps Script. El CRM recibió 2,545 prospectos entre noviembre de 2025 y febrero de 2026.','uha'],
 ['Grupo GREMOL','Enero 2024 – Febrero 2025','Community Manager y gestor web · Remoto',
 'Redacté notas para Revista Guinda y En Cambio Diario en Tabasco y Quintana Roo. Diseñé publicaciones, edité videos y administré WordPress. Registré enlaces y medí la audiencia orgánica en seis redes.','gremol'],
 ['Grupo Multimedios · 620 AM Sin Reservas','Agosto 2022 – Enero 2024','Jefe de Edición',
 'Dirigí la mesa digital de noticias locales, nacionales e internacionales. Produje recursos gráficos y audiovisuales, cubrí al operador de radio y apoyé la producción de programas en vivo.','radio'],
 ['AlexDom104','Enero 2022 – Actualidad','Streamer y creador de contenido tecnológico',
 'Produzco y conduzco directos, gestiono la interacción con la comunidad y edito clips para redes. Configuro transmisiones simultáneas, alertas y sorteos. También exploro la producción con IA y la distribución musical digital.','marca'],
 ['DEPEC Seminuevos','Junio 2020 – Diciembre 2021','Diseñador gráfico junior',
 'Fotografié el inventario vehicular y preparé catálogos digitales, volantes y videos promocionales. Administré las publicaciones en redes y en el portal web.'],
 ['Red Mundial de Jóvenes Políticos Tabasco','Agosto 2019 – Diciembre 2020','Coordinador de medios y prensa',
 'Realicé coberturas audiovisuales y diseñé materiales para prensa regional, convocatorias y encuentros. En junio de 2020 impartí la ponencia «Marketing en tiempos de pandemia».','identidad'],
 ['Universidad Juárez Autónoma de Tabasco','Febrero – Diciembre 2019','Asistente de investigación · Servicio social',
 'Elaboré oficios, organicé archivos de bases de datos y apoyé investigaciones académicas bajo supervisión docente.'],
 ['GAP Promotoría · Sam’s Club','Agosto 2018 – Enero 2019','Líder de promotoría',
 'Capacité y coordiné al equipo de promotoría. Di seguimiento a los indicadores de ventas y a la atención al cliente.'],
 ['GAP Promotoría','Marzo 2017 – Junio 2018','Demostrador de ventas',
 'Realicé demostraciones, degustaciones y activaciones de marca para impulsar la venta de productos en el punto de venta.'],
 ['Abogados Pérez Alonso y Asociados','Abril 2016 – Enero 2017','Asistente administrativo',
 'Capturé datos administrativos y financieros, organicé expedientes y brindé apoyo con Microsoft Office.']
];
const education=[
 ['2015 – 2020','Licenciatura en Mercadotecnia','Universidad Juárez Autónoma de Tabasco · División Académica de Ciencias Económico Administrativas.'],
 ['Febrero – mayo 2021','Diplomado en Educación Financiera','CONDUSEF.'],
 ['2020','Análisis y emprendimiento','Encuestas y Cubos Dinámicos del INEGI y Herramientas Digitales para Emprendedores, en la UJAT.'],
 ['2020','Comunicación y desarrollo profesional','Comunicación Efectiva, Emprende como Freelance y Preparándote para el Mercado Laboral.'],
 ['2018','Marketing e innovación','V Simposio Internacional de Marketing, Agroindustria y Turismo. Curso-taller WakeUpBrain sobre herramientas y metodología para la innovación, 10 horas.'],
 ['2017 – 2020','Talleres complementarios de la UJAT','Kick boxing, Primer Respondiente en Primeros Auxilios (4 horas) y Taller de Cómic del Centro de Desarrollo de las Artes.']
];
const participation=[
 ['Junio 2020 · Ponente','Marketing en tiempos de pandemia','Impartí una ponencia de dos horas por Zoom para la Red Mundial de Jóvenes Políticos Tabasco.'],
 ['Abril 2019 · Participante','Ideal Bike en Jalisco Talent Land','Participé en las actividades de Startup Garden con Ideal Bike en Expo Guadalajara, del 22 al 26 de abril.'],
 ['Octubre 2017 · Investigación','Comercio en el Centro Histórico de Villahermosa','Participé en la elaboración de un diagnóstico sobre la posible reubicación de vendedores ambulantes. El estudio de la UJAT con el sector público tuvo una duración de 180 horas.']
];
function profileContent(){
 const section=(heading,summary,body)=>'<details><summary><strong>'+heading+'</strong><span>'+summary+'</span></summary><div class="cv-data">'+body+'</div></details>';
 const timeline=rows=>rows.map(([date,title,summary])=>'<section><small>'+date+'</small><h3>'+title+'</h3><p>'+summary+'</p></section>').join('');
 const jobs=resume.map(([name,date,role,job,key])=>'<section><h3>'+name+'</h3><small>'+date+'</small><p><b>'+role+'</b>'+job+'</p>'+(key?'<a class="cv-case" href="#'+key+'">Ver trabajos de '+name+' →</a>':'')+'</section>').join('');
 const skills=[
  ['Marketing y análisis','Meta Business Suite, Meta Ads, Google Ads, Google Analytics, SEO y redacción publicitaria.'],
  ['CRM, correo y automatización','Bitrix24, Brevo, Constant Contact, Google Apps Script, Google Sheets e integración de APIs.'],
  ['Desarrollo web y CMS','WordPress, Wix, CM Moto, HTML y CSS. Nivel básico de JavaScript, Python y Apps Script. También desarrollo proyectos personales en C#.'],
  ['Diseño e ilustración','CorelDRAW, Photoshop, Illustrator, Canva y nociones de modelado y renderizado 3D en Blender.'],
  ['Producción audiovisual','Premiere Pro, After Effects, Audition, OBS Studio, Streambot, Audacity, CapCut y Filmora.'],
  ['Inteligencia artificial','ChatGPT, Codex, Claude Code, Gemini, Antigravity, Stable Diffusion, Suno, Qwen3, DeepSeek, Copilot y Kimi.'],
  ['Ofimática y nube','Word, Excel, PowerPoint, OneDrive, Google Drive e IONOS.'],
  ['Plataformas','Facebook, Instagram, LinkedIn, X, TikTok, YouTube, Twitch y distribución musical digital.']
 ];
 const strengths=[
  ['Coordinación de equipos','He liderado equipos de promotoría y una mesa de redacción. Organizo prioridades y entregas entre áreas creativas, técnicas y comerciales.'],
  ['Análisis de datos','Comparo los resultados que reporta cada plataforma con los enlaces publicados y los registros que llegan al CRM.'],
  ['Trabajo remoto','Organizo calendarios, documento avances y acuerdo los tiempos de revisión con clientes y equipos. Prefiero el trabajo remoto y estoy abierto a esquemas mixtos o presenciales.'],
  ['Aprendizaje autodidacta','Aprendo herramientas al construir soluciones concretas, desde el diseño de una campaña hasta la automatización de sus reportes.']
 ];
 const list=items=>items.map(([area,tools])=>'<p><b>'+area+'</b>'+tools+'</p>').join('');
 return '<header><h2 id="cv-name">Alexis Enrique Pérez Escalante</h2>'+
  '<p>Licenciado en Mercadotecnia<span>Villahermosa, Tabasco</span></p></header>'+
  '<p class="cv-intro">Gestiono comunidades, diseño campañas y produzco contenido editorial. Conecto anuncios y formularios con el CRM para dar seguimiento a los prospectos y medir resultados.</p>'+
  section('Experiencia','Marketing, medios y automatización',jobs)+
  section('Formación','Licenciatura, diplomado y talleres',timeline(education))+
  section('Participaciones','Ponencia, Ideal Bike e investigación',timeline(participation))+
  section('Herramientas','Publicidad, CRM, diseño, web e IA',list(skills))+
  section('Competencias','Liderazgo, análisis y trabajo remoto',list(strengths))+
  section('Idiomas e intereses','Español nativo e inglés intermedio',
   '<p>Estimo mi comprensión lectora y auditiva en inglés entre el 60 y el 65 %. Sigo desarrollando la conversación.</p><p>Me interesan la ilustración, la edición, la música, el cine, la astronomía, la ciencia, la inteligencia artificial y los videojuegos.</p>')+
  '<footer><a href="mailto:alexis_enrique97@outlook.com">alexis_enrique97@outlook.com</a><div class="cv-foot-actions"><button type="button" id="print-profile">Imprimir</button><a class="cv-next-step" href="#folio">01 · Explorar Portafolio →</a></div></footer>';
}
