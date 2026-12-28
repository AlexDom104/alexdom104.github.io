'use strict';
// Cada entrada contiene el texto editorial, las vistas y el contenido interactivo del caso.
const contact='<a href="https://wa.me/message/HWRBARPCG3FXI1">WhatsApp ↗</a><a href="mailto:alexis_enrique97@outlook.com">Correo ↗</a>';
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
const publications=breakdown('Desglose por canal y mes',['Canal',...gm],[
 ['Web',121,343,501,245],['Facebook',274,476,619,277],['Instagram',270,530,619,273],
 ['TikTok',271,480,611,274],['YouTube',105,195,177,70],['LinkedIn',51,100,128,44],
 ['X',98,312,368,160],['Total',1190,2436,3023,1343]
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
 "13-2": "13-2.jpg",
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
 "23-2": "23-2.jpg",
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
   ['Red Mundial de Jóvenes Políticos','Como coordinador de prensa en Tabasco preparé variantes del logotipo para medios digitales, convocatorias y materiales de difusión. También realicé cobertura audiovisual.'],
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
  intro:'Soy práctico, directo y autodidacta. Me gusta pensar, diseñar y construir herramientas. Antes de empezar un proyecto, aclaro qué se busca, qué voy a entregar y cómo vamos a medirlo.',
  hero:['26-25'],legend:'AlexDom104',
  tasks:[
   ['Por proyecto','Como freelance acuerdo entregables, fechas, revisiones y honorarios por proyecto, hora o periodo. Organizo mis tiempos para cumplir con el alcance acordado.'],
   ['Empleo formal','Busco definir por escrito funciones, horario, salario y prestaciones. Un acuerdo informal deja esos puntos sin documentar.'],
   ['Trabajo remoto','Acuerdo con el equipo los horarios, las prioridades, los medios de contacto y la forma de reportar avances. Trabajar desde casa también puede ser parte de un empleo formal.']
  ],
  groups:{'Marca personal':[['26-25','AlexDom104','Identidad de mi proyecto personal.']]}
 }
};
const followers=[
 ['Instagram',1723,2125,2393,2661,100716],['Facebook',4891,4900,4922,4944,211302],
 ['TikTok',287,340,375,410,53000],['YouTube',11,12,13,15,2779],['LinkedIn',5,5,6,7,5282],['X',289,295,299,307,12000]
];
const reports={
 gremol:[
  ['Producción y distribución','Una nota, un video o una fotonota cuentan como una pieza. Si la publiqué en cinco canales, registré cinco enlaces. En promedio, cada pieza llegó a cuatro canales.',
   switcher('Producción',[
    ['Publicaciones',bars('Publicaciones por mes',gm,[1190,2436,3023,1343])],
    ['Originales',bars('Piezas producidas',gm,[277,599,783,357])],
    ['Canales',bars('Publicaciones acumuladas',['Web','Facebook','Instagram','TikTok','YouTube','LinkedIn','X'],[1210,1646,1692,1636,547,323,938])]
   ])+publications+breakdown('Distribución por pieza',['Mes','Piezas','Publicaciones','Promedio'],gm.map((mes,i)=>[mes,[277,599,783,357][i],[1190,2436,3023,1343][i],['4.3×','4.1×','3.9×','3.8×'][i]]))],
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
 ]
};
const highlights={
 gremol:['Noviembre 2024 – Febrero 2025',['2,016','Piezas originales'],['7,992','Publicaciones'],['+54.4 %','Seguidores en Instagram']],
 uha:['Noviembre 2025 – Febrero 2026',['2,545','Prospectos en CRM'],['2,984,866','Impresiones'],['904','Registros en febrero']]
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
function openProject(id,box){
 const project=topics[id],{name,role,date,intro,hero,legend,groups,tasks}=project;
 const pieces=Object.entries(groups).flatMap(([group,items])=>items.map(([file,title,text])=>({file,title,text,group})));
 const stat=highlights[id],list=maps.folio[2].map(b=>b[1]),next=list[(list.indexOf(id)+1)%list.length];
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
 const showGallery=id!=='enfoque';
 const heroArt=hero.map(file=>{
  const index=pieces.findIndex(x=>x.file===file);
  return '<button class="cover" data-piece="'+index+'" aria-label="Ampliar '+pieces[index].title+'">'+art(pieces[index])+'</button>';
 }).join('');
 const actions='<nav class="shortcuts">'+(showGallery?'<button data-jump="work">Ver piezas ↓</button>':'')+'<button data-jump="tasks">'+(showGallery?'Mis actividades':'Cómo colaboro')+' ↓</button>'+(stat?'<button data-jump="stats">Resultados ↓</button>':'')+'</nav>';
 const results=stat?'<div id="stats" tabindex="-1">'+section('Resultados','<p>'+stat[0]+(id==='gremol'?' · * Febrero incluye aproximadamente 14 días.':'')+'</p>'+figures(...stat.slice(1))+reports[id].map(([h,t,demo])=>'<div class="report"><div><h3>'+h+'</h3><p>'+t+'</p></div><div class="demo">'+demo+'</div></div>').join(''))+'</div>':'';
 const filters=['Todas',...Object.keys(groups)].map((g,i)=>'<button data-filter="'+i+'" aria-pressed="'+!i+'">'+g+'</button>').join('');
 const gallery='<div id="work" tabindex="-1">'+section('Piezas del proyecto','<nav class="filters" aria-label="Filtrar piezas">'+filters+'</nav><div class="pieces"></div>')+'</div>';
 const about=id!=='enfoque'?'':section('Quién hace qué','<p>Al definir un puesto, separo las funciones de cada disciplina. Así podemos acordar prioridades, responsabilidades y recursos desde el inicio.</p>'+steps(...disciplines))+
 section('Trabajemos juntos','<p>Busco proyectos con objetivos claros y espacio para proponer soluciones. Me interesa combinar estrategia, diseño y herramientas digitales en un equipo que valore el trabajo y sus resultados.</p><p>AlexDom104 · @AlexDom104 · AlexDom104.Oficial · AlexDom104#0411</p>');
 box.innerHTML='<article class="study" data-project="'+id+'"><header class="lead"><div><small>'+date+'</small><h1>'+name+'</h1><h2>'+role+'</h2><p>'+intro+'</p>'+actions+'</div><figure><div class="feature">'+heroArt+'</div><figcaption>'+legend+'</figcaption></figure></header>'+
 (showGallery?gallery:'')+'<div id="tasks" tabindex="-1">'+section(showGallery?'Mis actividades':'Cómo colaboro',activity)+'</div>'+(showGallery?results:about)+
 '<footer><button data-next="'+next+'">'+(showGallery?'Siguiente · '+topics[next].name:'Explorar identidad visual')+' →</button><nav>'+contact+'</nav></footer></article>'+
 '<dialog id="detail" aria-labelledby="piece-title"><div class="light-tools"><span id="counter"></span><button id="enlarge">Ampliar +</button><button id="dismiss">Cerrar ×</button></div><div class="canvas"></div><div class="light-caption"><button id="previous" aria-label="Pieza anterior">‹</button><div aria-live="polite"><strong id="piece-title"></strong><span id="description"></span></div><button id="next" aria-label="Pieza siguiente">›</button></div></dialog>';
 let selected=pieces,active=0,start;
 const light=$('detail'),surface=light.querySelector('.canvas');
 function filter(i){
  selected=i?pieces.filter(t=>t.group===Object.keys(groups)[i-1]):pieces;
  box.querySelectorAll('[data-filter]').forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
  box.querySelector('.pieces').innerHTML=selected.map(item=>'<button class="piece" data-piece="'+pieces.indexOf(item)+'"><span class="mat">'+art(item,true)+'</span><span class="meta">'+item.group+'</span><strong>'+item.title+'</strong><span>'+item.text+'</span></button>').join('');
 }
 if(showGallery)filter(0);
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
   if(btn.classList.contains('cover')&&showGallery)filter(0);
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
 ['Innovation Workshop','Agosto 2026 – Actualidad','Community Manager y automatización con IA. Monitoreo de 30 cuentas de Meta, análisis de opiniones e informes de comunidad.'],
 ['Grupo Tecnopack','Junio – Agosto 2026','Asesoría de marketing, diseño de propuestas, gestión de redes y campañas en Meta Ads.'],
 ['UHA Global','Julio 2025 – Abril 2026','Administrador de Marketing. Integración de Facebook Lead Ads y Bitrix24. Registro de 2,545 prospectos en cuatro meses.'],
 ['Grupo GREMOL','Enero 2024 – Febrero 2025','Community Manager y gestor web. Redacción de notas políticas y regionales, diseño de publicaciones, edición de video y gestión de WordPress para Guinda y En Cambio Diario.'],
 ['620 AM Sin Reservas','Agosto 2022 – Enero 2024','Jefe de Edición. Dirección de cobertura digital, edición audiovisual y apoyo a producción en vivo.'],
 ['AlexDom104','Enero 2022 – Actualidad','Streamer y creador de contenido. Producción en vivo, diseño de identidad y edición de clips.'],
 ['DEPEC Seminuevos','Junio 2020 – Diciembre 2021','Diseño de catálogos, fotografía de vehículos y producción de videos promocionales.'],
 ['RMJP Tabasco','Agosto 2019 – Diciembre 2020','Coordinación de prensa y cobertura audiovisual.'],
 ['Universidad Juárez Autónoma de Tabasco','Febrero – Diciembre 2019','Asistente de investigación durante el servicio social.'],
 ['GAP Promotoría','Agosto 2018 – Enero 2019','Líder de promotoría en Sam’s Club.'],
 ['GAP Promotoría','Marzo 2017 – Junio 2018','Demostración de productos y ventas en Sam’s Club.'],
 ['Abogados Pérez Alonso y Asociados','Abril 2016 – Enero 2017','Apoyo administrativo y gestión documental.']
];
function profileContent(){
 const section=(heading,summary,body)=>'<details><summary><strong>'+heading+'</strong><span>'+summary+'</span></summary><div class="cv-data">'+body+'</div></details>';
 const jobs=resume.map(([name,date,job])=>'<section><h3>'+name+'</h3><small>'+date+'</small><p>'+job+'</p></section>').join('');
 const skills=[
  ['Marketing y CRM','Meta Ads, Google Ads, Bitrix24, Brevo y Constant Contact.'],
  ['Web y automatización','WordPress, HTML, CSS, JavaScript, Python, Google Apps Script, Google Sheets y Office.'],
  ['Diseño e ilustración','CorelDRAW, Photoshop, Illustrator y Blender.'],
  ['Producción audiovisual','Premiere Pro, After Effects, OBS Studio, Audacity, CapCut y Filmora.'],
  ['Inteligencia artificial','Gemini, ChatGPT, Stable Diffusion y Claude.']
 ];
 return '<header><h2 id="cv-name">Alexis Enrique Pérez Escalante</h2>'+
  '<p>Licenciado en Mercadotecnia<span>Villahermosa, Tabasco</span></p></header>'+
  '<p class="cv-intro">Creo campañas y contenido editorial. Conecto anuncios y formularios con el CRM para dar seguimiento a los prospectos y medir resultados.</p>'+
  section('Experiencia','Marketing digital, redes sociales y edición',jobs)+
  section('Formación','Mercadotecnia en la UJAT y educación financiera',
   '<p>Licenciatura en Mercadotecnia · Universidad Juárez Autónoma de Tabasco, 2015–2020.</p><p>Talleres de Herramientas Digitales para Emprendedores y Comunicación Efectiva · UJAT, 2020.</p><p>Diplomado en Educación Financiera · CONDUSEF, 2021.</p>')+
  section('Herramientas','Meta Ads, Bitrix24, WordPress y CorelDRAW',
   skills.map(([area,tools])=>'<p><b>'+area+'</b> '+tools+'</p>').join(''))+
  section('Idiomas e intereses','Español nativo e inglés intermedio',
   '<p>Me interesan la ilustración, la edición, la música, el cine, la astronomía, la ciencia, la inteligencia artificial y los videojuegos.</p>')+
  '<footer><a href="mailto:alexis_enrique97@outlook.com">alexis_enrique97@outlook.com</a><button type="button" id="print-profile">Imprimir</button></footer>';
}
