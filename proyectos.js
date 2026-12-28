'use strict';
// Cada entrada contiene el texto editorial, las vistas y el contenido interactivo del caso.
const contact='<a href="https://wa.me/message/HWRBARPCG3FXI1">WhatsApp ↗</a><a href="mailto:alexis_enrique97@outlook.com">Correo ↗</a>';
const figures=(...rows)=>'<dl class="facts">'+rows.map(([n,t])=>'<div><dt>'+t+'</dt><dd>'+n+'</dd></div>').join('')+'</dl>';
const steps=(...rows)=>'<ol class="steps">'+rows.map(([h,p])=>'<li><strong>'+h+'</strong><span>'+p+'</span></li>').join('')+'</ol>';
const stamp=(a,b,c,theme='')=>'<div class="type-art '+theme+'"><small>'+a+'</small><strong>'+b+'</strong><span>'+c+'</span></div><small class="credit">Recreación tipográfica en HTML y CSS</small>';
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
const topics={
 identidad:['Identidad visual','Diseño de marca',[
 ['Planeta Marketiniano','Desarrollé la identidad visual de una agencia de mercadotecnia. El sistema combina una referencia planetaria con el nombre de la marca para conectar sus servicios de diseño y gestión de comunidades.',stamp('Diseño gráfico · Marketing','Planeta<br>Marketiniano','Identidad de agencia','planet')],
 ['Papelería y promoción','Apliqué la identidad a tarjetas, hojas membretadas, folletos, carteles y piezas para redes. Cada formato cambia la jerarquía entre marca, mensaje y contacto.',switcher('Aplicación',[['Tarjeta',stamp('Planeta Marketiniano','Diseño<br>vectorial','Identidad · Redes · Publicidad','card')],['Cartel',stamp('Planeta Marketiniano','Diseña con<br>nosotros','Tu marca en medios digitales','sunset')]])],
 ['Red Mundial de Jóvenes Políticos','Preparé variaciones del logotipo y composiciones para los canales digitales de la organización juvenil.',stamp('Red Mundial','Jóvenes<br>Políticos','Comunicación digital','press')],
 ['Marcas locales','Adapté el lenguaje visual al giro de cada negocio. Estas composiciones muestran cómo cambia el tratamiento del nombre entre sectores.',switcher('Marca',[['After Food',stamp('Minatitlán · Veracruz','After Food','Comida rápida','food')],['Brownie House',stamp('Repostería','Brownie<br>House','Postres','pastry')],['Grupo Escala',stamp('Bienes raíces','Grupo<br>Escala','Construcción','planet')]])]
 ]],
 anuncios:['Publicidad','Diseño de campañas',[
 ['Promociones y fechas especiales','Diseñé materiales comerciales y piezas de temporada. En formatos pequeños prioricé una frase corta y una sola acción.',switcher('Pieza',[['Temporada',stamp('Celebraciones','Día de las<br>madres','Campaña de temporada','press')],['Gastronomía',stamp('After Food','Súper<br>delicioso','Comida rápida','sunset')]])],
 ['Volantes y anuncios','Organicé la oferta, el beneficio y la llamada a la acción en piezas para promociones, servicios y convocatorias.',switcher('Formato',[['Oferta',stamp('Summer sale','20%','Promoción de temporada','planet')],['Convocatoria',stamp('Red Mundial','¡Súmate a<br>la red!','Participación juvenil','sunset')]])]
 ]],
 radio:['620 AM Sin Reservas','Jefe de Edición · Agosto 2022 a enero 2024',[
 ['Identidad de la emisora','Preparé publicaciones de aniversario y presentaciones de los conductores. También apoyé la producción en vivo de Panorama Sin Reservas y La Hora del Chaquiste.',stamp('Panorama Sin Reservas','620 AM','28 aniversario · Tabasco','radio-art')],
 ['Noticias al momento','Dirigí la cobertura digital de última hora. Adapté notas, fotografías y video para que la sección y el hecho principal se identificaran desde el primer vistazo.',switcher('Sección',[['Clima',stamp('Entérate · Archivo','Mayormente<br>nublado','620 AM · Sin Reservas','planet')],['Redacción',steps(['Cobertura','Seleccionar el dato principal y confirmar el contexto.'],['Edición','Preparar titular, texto y elemento audiovisual.'],['Publicación','Ajustar el formato al canal y actualizar la nota.'])]])]
 ]],
 gremol:['Grupo GREMOL','Community Manager y gestor web · Enero 2024 a febrero 2025',[
 ['Revista Guinda','Redacté contenidos de actualidad política y preparé publicaciones para la edición digital. Explora dos titulares del portafolio.',switcher('Edición',[['Edición 10',stamp('Guinda · 10','Mando &amp;<br>poder','Periodismo político nacional','guinda')],['Edición 11',stamp('Guinda · 11','Una nueva<br>justicia','Periodismo político nacional','guinda')]])],
 ['Tres marcas en siete canales','Administré contenidos en WordPress, edité videos y adapté notas a Facebook, Instagram, TikTok, YouTube, LinkedIn y X.',steps(['Revista Guinda','Periodismo político nacional.'],['EnCambio Tabasco','Cobertura regional y actualidad.'],['EnCambio Quintana Roo','Información local y contenidos para redes.'])],
 ['Producción y distribución','Una pieza original podía distribuirse varias veces. Entre noviembre de 2024 y febrero de 2025 registré 2,016 piezas y 7,992 publicaciones. El último mes cubre aproximadamente 14 días.',switcher('Serie',[['Publicaciones',bars('Publicaciones por mes',gm,[1190,2436,3023,1343])],['Piezas',bars('Piezas originales por mes',gm,[277,599,783,357])],['Canales',bars('Publicaciones acumuladas',['Web','Facebook','Instagram','TikTok','YouTube','LinkedIn','X'],[1210,1646,1692,1636,547,323,938])]])+publications+'<small>* Febrero parcial</small>'],
 ['Audiencia orgánica','Instagram pasó de 1,723 a 2,661 seguidores, un aumento del 54.4 %. Las cuentas crecieron sin pauta publicitaria durante el periodo registrado.',switcher('Red social',Object.entries({Instagram:[1723,2125,2393,2661],Facebook:[4891,4900,4922,4944],TikTok:[287,340,375,410],YouTube:[11,12,13,15],LinkedIn:[5,5,6,7],X:[289,295,299,307]}).map(([n,v])=>[n,bars('Seguidores en '+n,gm,v)]))+'<small>* Febrero parcial</small>']
 ]],
 uha:['UHA Global','Administrador de Marketing · Julio 2025 a abril 2026',[
 ['Programas de formación','Gestioné campañas para una institución educativa en Estados Unidos. Adapté el mensaje a cada programa y combiné captación mediante anuncios con seguimiento por correo.',switcher('Programa',[['Salud',stamp('UHA · Educación en línea','Asistente<br>médico','Formación para el sector salud','planet')],['Farmacia',stamp('UHA · Formación','Asistente de<br>farmacia','Programa educativo','press')],['Oficios',stamp('UHA · Capacitación','Mecánica','Cursos técnicos','sunset')]])],
 ['Del anuncio al CRM','Automaticé el registro de prospectos con Google Apps Script. Contrasté los resultados de Meta con el CRM para detectar diferencias entre el tráfico y los formularios recibidos.',steps(['Facebook Lead Ads','El prospecto completa el formulario de campaña.'],['Google Sheets y Apps Script','El flujo recibe y organiza los datos del registro.'],['Bitrix24','El equipo consulta al prospecto y da seguimiento.'],['Brevo y Constant Contact','Campañas de correo segmentadas y personalizadas.'])],
 ['Rendimiento mensual','De noviembre de 2025 a febrero de 2026, el CRM registró 2,545 prospectos. Los anuncios acumularon 2,984,866 impresiones. Conté los prospectos que llegaron al CRM.',switcher('Indicador',[['Prospectos',bars('Registros en CRM',uh,[646,408,587,904])],['Impresiones',bars('Impresiones mensuales',uh,[457560,327782,994188,1205336])],['Alcance',bars('Alcance de cada mes',uh,[234745,194865,499779,523404])],['Campañas',bars('Campañas activas por mes',uh,[5,4,5,5])]])+ads],
 ['Campañas y redes sociales','En febrero de 2026, los programas de Asistente Médico y Farmacia sumaron 904 registros directos. Separé los anuncios con objetivo de tráfico para evitar mezclar visitas con formularios.',switcher('Desglose',[['Formularios',bars('Prospectos · Febrero 2026',['Médico','Farmacia'],[428,476])],['Tráfico',bars('Visitas a página de destino',['Workers','Aire acond.','Mecánica'],[158,189,189])],['Orgánico',figures(['181,621','Vistas en Instagram'],['1,896,005','Vistas en Facebook'],['3,377','Vistas en YouTube'])+'<small>8 dic 2025 a 7 mar 2026</small>']])]
 ]],
 marca:['AlexDom104','Marca personal · Producción en vivo',[
 ['Clips y comunidad','Produzco clips de directos, videos verticales y anuncios de sorteos. Uso la misma identidad en las distintas plataformas y adapto el encuadre al dispositivo.',switcher('Formato',[['Video corto',stamp('AlexDom104','Clips del<br>directo','Formato vertical · 9:16','sunset')],['Sorteos',stamp('Comunidad','!ticket','Hasta cinco canjes por directo','planet')]])],
 ['Escenas para directos','Diseñé pantallas de espera y transiciones para OBS. Prueba cómo cambia el mensaje según el momento de la transmisión.',switcher('Escena',['Pronto iniciamos','Volvemos en breve','Fin del directo'].map((x,i)=>[x,stamp('AlexDom104',x,'Twitch · YouTube · Kick',i===1?'sunset':'onair')]))]
 ]],
 tecnologia:['Código y producción','Desarrollo y automatización',[
 ['Panel de telemarketing','Desarrollé un panel para UHA Global con sincronización incremental de oportunidades y reportes por periodo. El equipo puede revisar la conversión por asesora y recibir informes por correo.',steps(['Bitrix24','Consulta de oportunidades y detección de cambios.'],['Google Apps Script','Sincronización programada con Google Sheets.'],['Panel HTML','Filtros de fechas, indicadores y reportes por correo.'])],
 ['Programación, OBS y edición','Combino programación y producción audiovisual en proyectos personales. Selecciona una herramienta para ver cómo la uso.',switcher('Proyecto',[['C#',steps(['Mod para RimWorld','Desarrollo de una criatura voladora con transporte de pasajeros.'],['Simulación','La distancia afecta el desgaste y el viaje entre mapas.'],['Persistencia','Los datos se conservan al guardar la partida.'])],['OBS',figures(['5','Plataformas simultáneas'],['2','Lienzos independientes'],['8+','Escenas de transmisión'],['10','Pistas de audio'])],['Filmora',steps(['Montaje','Líneas de tiempo multicapa y animación por fotogramas clave.'],['Mezcla','Voz, música y efectos en pistas separadas.'],['Exportación','Horizontal para YouTube y vertical para clips.'])]])]
 ]],
 ia:['IA creativa','Producción asistida',[
 ['Dirección visual','Exploré retratos, escenas y personajes ilustrados con Stable Diffusion y Gemini. Defino el encuadre y la estética antes de comparar variantes para cada formato.',steps(['Concepto','Seleccionar el tema, el estilo y la composición.'],['Variaciones','Comparar tratamientos realistas e ilustrados.'],['Edición','Revisar detalles y adaptar el resultado a la pieza gráfica.'])],
 ['Música y edición de texto','He explorado la composición asistida con Suno y el apoyo editorial con Claude. Reviso las propuestas antes de incluirlas en una publicación.',switcher('Uso',[['Suno',stamp('AlexDom104','Sonido y<br>estilo','Experimentación musical','onair')],['Claude',steps(['Redacción','Proponer enfoques y ordenar ideas.'],['Revisión','Corregir el texto y verificar la información.'])]])]
 ]],
 enfoque:['Cómo trabajo','Colaboración',[
 ['Modalidades','Trabajo a distancia y colaboro con equipos de marketing, edición y ventas. Al iniciar un proyecto acuerdo los objetivos, los canales y la forma de revisar resultados.',steps(['Por proyecto','Definir entregables, revisiones y fechas.'],['Colaboración continua','Organizar el calendario y las prioridades del equipo.'],['Trabajo remoto','Documentar avances, responsables y canales de comunicación.'])],
 ['Funciones','Combino estrategia y ejecución según las necesidades del proyecto.',steps(['Marketing','Campañas, captación y análisis de resultados.'],['Comunidad y edición','Cobertura, redacción, diseño y publicación.'],['Automatización','Conectar formularios, CRM y reportes.'])],
 ['Sobre mi trabajo','Soy Alexis Pérez, licenciado en Mercadotecnia. He creado herramientas para el seguimiento de campañas y la gestión de mi comunidad. Busco equipos que me permitan aportar criterio creativo y técnico.',stamp('Villahermosa · Tabasco','Alexis<br>Pérez','Mercadotecnia y tecnología','planet')]
 ]]
};
const resume=[
 ['Innovation Workshop','Agosto 2026 – Actualidad','Community Manager y automatización con IA. Monitoreo de 30 cuentas de Meta, análisis de opiniones e informes de comunidad.'],
 ['Grupo Tecnopack','Junio – Agosto 2026','Asesoría de marketing, diseño de propuestas, gestión de redes y campañas en Meta Ads.'],
 ['UHA Global','Julio 2025 – Abril 2026','Administrador de Marketing. Integración de Facebook Lead Ads y Bitrix24. Registro de 2,545 prospectos en cuatro meses.'],
 ['Grupo GREMOL','Enero 2024 – Febrero 2025','Community Manager y gestor web. Contenidos para tres marcas y crecimiento orgánico de Instagram del 54 %.'],
 ['620 AM Sin Reservas','Agosto 2022 – Enero 2024','Jefe de Edición. Dirección de cobertura digital, edición audiovisual y apoyo a producción en vivo.'],
 ['DEPEC Seminuevos','Junio 2020 – Diciembre 2021','Diseño de catálogos, fotografía de vehículos y producción de videos promocionales.'],
 ['RMJP Tabasco','Agosto 2019 – Diciembre 2020','Coordinación de prensa y cobertura audiovisual.'],
 ['GAP Promotoría','Marzo 2017 – Enero 2019','Demostración de productos, capacitación y liderazgo de promotoría.'],
 ['Abogados Pérez Alonso y Asociados','Abril 2016 – Enero 2017','Apoyo administrativo y gestión documental.']
];
function cvContent(compact){
 return '<article class="resume"><small>Villahermosa, Tabasco · México</small><h1>Alexis Enrique Pérez Escalante</h1><h2>Marketing digital, CRM y automatización</h2><p>Licenciado en Mercadotecnia con experiencia en educación, medios digitales y gestión de comunidades. Integro campañas, formularios y reportes para dar seguimiento a los prospectos.</p><nav>'+contact+'</nav><h2>Experiencia profesional</h2>'+resume.slice(0,compact?3:resume.length).map(([name,date,job])=>'<section><strong>'+name+'</strong><small>'+date+'</small><p>'+job+'</p></section>').join('')+'<h2>Formación y habilidades</h2><p>Licenciatura en Mercadotecnia · Universidad Juárez Autónoma de Tabasco, 2020.</p><p>Meta Ads, Google Ads, Bitrix24, Google Apps Script, Google Sheets, WordPress, HTML, CSS, JavaScript, CorelDRAW, Photoshop, Premiere Pro y OBS.</p><p>Español nativo e inglés intermedio.</p><button data-action="resume">'+(compact?'Ver currículum completo':'Imprimir CV')+'</button></article>';
}
