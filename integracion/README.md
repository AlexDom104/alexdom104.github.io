# Moderación de directos

Abre `tickets.html` desde un solo navegador y una sola pestaña. El registro es manual. No escucha el chat ni comprueba canjes de Twitch. La dirección es pública y cada visitante tiene su propia copia local. Solo el CSV que tú importes en la hoja cuenta para tu registro. No subas los CSV al repositorio.

1. Escribe el usuario de Twitch y pulsa Enter por cada canje confirmado. Usa −1 para corregir errores antes del cierre.
2. Cierra el directo y descarga su CSV. Conserva el archivo antes de borrar datos del navegador. El historial permite descargar de nuevo los cierres.
3. Desde la hoja privada, abre **Extensiones → Apps Script**. Agrega un archivo de secuencia de comandos llamado Tickets y copia el contenido de Tickets.gs. Conserva el código unificado existente. Si ya tienes onOpen, incorpora la creación del menú dentro de esa función en lugar de definirla dos veces.
4. Guarda y vuelve a abrir la hoja. En **AlexDom104 → Importar cierre de directo**, selecciona tu CSV. Autoriza el script vinculado si Google lo solicita. No necesitas publicar otra aplicación web.
5. Revisa la nueva pestaña TicketsDirectos. El importador comprueba que el archivo tenga un único directo, nicks sin repetir y de uno a cinco tickets por participante. Calcula dos puntos por ticket y omite los directos ya importados.

Los puntos de actividades web siguen en Sorteos. Los puntos de directos se guardan por separado para evitar mezclar campañas. Antes de elegir ganador, suma únicamente los cierres del sorteo correspondiente. La fecha de importación no equivale a la fecha del evento. Solo concede edición de la hoja a personas de confianza.
