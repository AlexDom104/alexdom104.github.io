# Integración de Sorteos, Tickets y Moderación (Apps Script v2)

El backend unificado en Google Apps Script (`CodigoUnificado.gs` + `Tickets.gs`) ya está desplegado en la hoja **`Datos Freelance`** (versión `@21` de la implementación `AKfycbzego9LH...`) sin alterar las implementaciones previas de producción (`@14` y `@19`).

## Funciones incluidas en servidor

1. **Públicas (solo lectura / registro validado):**
   - `GET` (sin parámetros o `?action=estado`): devuelve fechas `B1`/`B2` (y opcionales `B3` Título y `B4` Premio), estado (`sin_sorteo`, `proximo`, `activo`, `terminado`), conteo anónimo de participantes e historial público de la pestaña `Ganadores`.
   - `GET ?action=consulta&nick=usuario`: consulta únicamente los puntos web (`Sorteos`) y los tickets de directo (`TicketsDirectos`) del usuario indicado, sin exponer datos de otros participantes.
   - `GET ?action=obs_publico`: métricas agregadas públicas seguras para el overlay `overlay-sorteo.html?source=cloud`.
   - `GET ?action=servicios` y `?action=paquetes`: conservados intactos para `servicios.html`.
   - `POST` (`action: 'registrar_sorteo'`): protegido con `LockService`, valida ventana activa de fechas, rechaza duplicados por `nick` y recalcula los puntos reales en servidor (evitando manipulación desde el navegador).
   - `POST` (`{ nombre, servicio }`): conserva el registro de cotizaciones en la hoja `Datos` con prevención de inyección de fórmulas.

2. **Administrativas (validadas con PIN en servidor, nunca expuesto en frontend):**
   - En tu hoja de Google Sheets abre el menú **AlexDom104 → Configurar PIN de moderador** para guardar tu clave privada en `PropertiesService.getScriptProperties()`.
   - Desde `tickets.html` puedes:
     - Seguir trabajando 100 % local y exportar CSV para **AlexDom104 → Importar cierre de directo (CSV)** en Sheets.
     - O ingresar tu PIN en memoria para subir un cierre de directo directo a `TicketsDirectos`, consultar el pool consolidado del sorteo o registrar oficialmente al ganador en `Ganadores`.
   - **Seguridad:** No guardes tu PIN ni archivos `.clasp.json` / `.clasprc.json` dentro del repositorio público de GitHub.
