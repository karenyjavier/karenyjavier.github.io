# Guía para editar las invitaciones de Karen & Javier

## Qué hay en la carpeta

```
invitaciones/
├── index.html                 Portada con acceso a las dos invitaciones
├── assets/
│   ├── datos-comunes.js       ← EDITAR: fecha, lugar, dirección y fotos (sirve para las dos)
│   ├── estilos.css            Colores y diseño (no hace falta tocarlo)
│   └── invitacion.js          Motor de las invitaciones (no tocar)
├── despedida/
│   ├── index.html             Invitación 1: Despedida Religiosa
│   └── datos.js               ← EDITAR: textos, programa, vestimenta y formulario
├── civil/
│   ├── index.html             Invitación 2: Boda Civil
│   └── datos.js               ← EDITAR: textos, programa, vestimenta, mesas de regalo y formulario
├── fotos/                     ← Aquí van las fotos de la galería
└── herramientas/
    └── enlaces.html           Generador de enlaces personalizados para WhatsApp
```

Solo hay que editar los tres archivos marcados con ←. Se abren con cualquier editor de texto
(en la computadora: Bloc de notas, TextEdit o VS Code). Cambia únicamente lo que está **entre comillas** y guarda.

Si un dato está vacío (`""`), la invitación muestra la etiqueta **"Pendiente: …"**. En cuanto lo llenas, la etiqueta desaparece.

## Datos pendientes y dónde se escriben

| Dato | Archivo | Línea a llenar |
|---|---|---|
| Dirección de Cascadia | `assets/datos-comunes.js` | `direccion: "..."` |
| ¿"Karen" o "Karen & Javier" en la Despedida? | `despedida/datos.js` | `nombresMostrados: "..."` |
| Código de vestimenta de la Despedida | `despedida/datos.js` | `vestimenta: { titulo: "...", detalle: "..." }` |
| Mesas de regalo con enlaces | `civil/datos.js` | `lista: [ { nombre: "Liverpool", url: "https://..." } ]` |
| Fecha límite para confirmar | los dos `datos.js` | `fechaLimite: "2027-04-20"` |
| Formulario de confirmación | los dos `datos.js` | `formulario: { ... }` (ver abajo) |

Cuidado con las comillas y las comas: cada dato termina en coma, excepto el último de su grupo.

## Fecha y cuenta regresiva

- La fecha ya está puesta: `fecha: "2027-04-03"` en `assets/datos-comunes.js`.
- `cuentaRegresivaHora: "00:00"` hace que las dos invitaciones lleguen a cero justo al empezar el 3 de abril (hora del centro de México). Si la dejas vacía `""`, cada una cuenta hasta la hora de inicio de su evento.
- Al llegar a cero aparece "¡Hoy es el gran día!", y desde el 4 de abril "¡Gracias por celebrar con nosotros!".

## Programa e iconos

Cada actividad del programa lleva `icono`. Los disponibles son: `puerta`, `jarro`, `bendicion`, `anillos`, `cena`, `baile`, `elote`, `brindis` y `flor`. Para quitar una actividad, borra su línea completa `{ ... },`.

## Fotos

Ya están 7 fotos de Karen y Javier en `fotos/`, reducidas a 1600 px. Se usan así:

- `fotos` (en `datos-comunes.js`): la galería.
- `fotoPortada`: la foto en arco después de la portada. Cada `datos.js` puede tener la suya.
- `fotosDestacadas`: dos fotos entre secciones (después del programa y después de la vestimenta).
- `foco: "50% 40%"` indica qué parte de la foto debe verse siempre al recortarla (horizontal y vertical). Si una cara queda cortada, sube o baja el segundo número.

Para agregar otra foto: redúcela a unos 1600 px (Canva: *Redimensionar* y *Descargar* JPG calidad 80), guárdala en `fotos/` y agrégala a la lista.

## Conectar la confirmación con Google Forms (una vez por evento)

1. Crea un formulario de Google por evento, por ejemplo "Confirmación Boda Civil", con estas preguntas:
   - **Nombre o familia** (respuesta corta)
   - **Asistencia** (opción múltiple, con estas dos opciones escritas exactamente así: `Sí asistiré` y `No podré asistir`)
   - **Número de personas** (respuesta corta)
   - **Mensaje** (párrafo, opcional)
2. En *Respuestas*, conecta el formulario a la hoja "Invitados & Mesas". Se crea una pestaña nueva con las respuestas.
3. Menú ⋮ → *Obtener enlace prellenado*. Escribe algo en cada pregunta y pulsa *Obtener enlace*. Ese enlace tiene partes como `entry.123456789=...`.
4. En `datos.js` pega:
   - `url`: el enlace del formulario hasta `/viewform`
   - `campos`: cada `entry.NÚMERO` en su pregunta: `nombre: "entry.123456789"`, etc.
5. Con `envioDirecto: true`, el invitado confirma sin salir de la invitación. Si algo falla, se abre el formulario ya llenado para que solo pulse *Enviar*.

Los teléfonos y la lista de invitados **nunca** se escriben en estos archivos. Solo viven en la hoja de Google.

## Enlaces personalizados

Cada familia recibe un enlace con su nombre y sus pases:

```
https://TU-SITIO/civil/?para=Familia%20López&pases=4
```

Con la herramienta `herramientas/enlaces.html` puedes crearlos de uno en uno o en lote, pegando las columnas de la hoja. También arma el mensaje de WhatsApp.
Si alguien abre la invitación sin enlace personalizado, ve una versión general sin nombre ni pases.

## Publicar (gratis)

Las invitaciones son archivos estáticos. Se pueden publicar sin costo en Netlify (arrastrando la carpeta `invitaciones` en app.netlify.com/drop) o en GitHub Pages.
No hace falta comprar dominio: la dirección queda como `nombre.netlify.app`.
**No se publica nada sin tu aprobación.**

## Copias de respaldo

Antes de editar, duplica la carpeta y ponle la fecha, por ejemplo `invitaciones-respaldo-2027-01-10`. Guarda la copia en Drive, en `99 Respaldos`.

## Sistema de invitaciones personalizadas (nuevo)

Enlaces únicos por familia, confirmaciones guardadas en Google Sheets y panel privado.
Instrucciones completas en **`sistema/GUIA-DEL-SISTEMA.md`**. Mientras `sistema.apiUrl`
esté vacío en `assets/datos-comunes.js`, las invitaciones funcionan como antes.

## Cenefa lateral de gotas

Las dos invitaciones llevan la cenefa de gotas (de la colección gráfica K&J) en los costados. En el celular va dentro de cada sección de texto. En la computadora va por fuera, pegada a los costados de la invitación. Los dibujos son `assets/cenefa-lateral-{civil,despedida}-{izq,der}.svg` y el estilo está al final de `assets/estilos.css`. Para quitarla, borra ese bloque final.
