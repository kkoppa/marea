# Marea

Tu app de hábitos: entreno, pasos, agua, comidas, dulces, peso y rutas. Gratis (0 €), funciona sin conexión y sirve en el móvil y en el PC con los mismos datos.

Sigue los pasos **en orden**. Son unos 15 minutos, una sola vez.

## 1. Publicar la app (GitHub Pages)

Primero la app tiene que estar en GitHub. Puedes pedirle a tu asistente de IA: *«sube Marea a GitHub»*. O hacerlo a mano:

1. Entra en <https://github.com/new>.
2. En **Repository name** escribe `marea`, deja **Public** (con la cuenta gratuita, Pages lo necesita) y pulsa **Create repository**.
3. Pulsa el enlace **uploading an existing file**.
4. Arrastra desde la carpeta de Marea: `index.html`, `styles.css`, `app.js`, `logic.js`, `store.js`, `ui-icons.js`, `exercises.js`, `food.js`, `plan.js`, `sw.js`, `manifest.webmanifest`, `README.md` y la carpeta `icons`.
5. Pulsa **Commit changes**.

Después, activa Pages:

1. En tu repositorio: **Settings** → **Pages** (menú de la izquierda).
2. En **Source** elige **Deploy from a branch**.
3. En **Branch** elige **main** y **/ (root)**, y pulsa **Save**.
4. Espera un par de minutos y recarga. Arriba aparecerá tu dirección, parecida a `https://TU-USUARIO.github.io/marea/`.

Que el repositorio sea público solo significa que se ve el **código**. Tus datos y tu token **no** están ahí.

## 2. Instalar la app

**Android (tu móvil):**
1. Abre tu dirección en **Chrome**.
2. Menú **⋮** → **Añadir a pantalla de inicio** → **Instalar**.

**PC con Windows:**
1. Abre la misma dirección en **Chrome** o **Edge**.
2. Pulsa el icono de instalar a la derecha de la barra de direcciones (o menú → **Instalar Marea** / **Aplicaciones** → **Instalar este sitio como una aplicación**).

## 3. Sincronizar móvil y PC

Los datos se guardan en cada dispositivo. Para que sean los mismos, la app usa un *Gist secreto* de tu GitHub (un archivo que no aparece en tu perfil). Necesita un **token**, que es como una contraseña que solo sirve para los Gists.

**Crear el token:**
1. Entra en <https://github.com/settings/tokens/new> (token «classic»).
2. En **Note** escribe `marea`.
3. En **Expiration** elige una fecha posterior a julio de 2027 (opción *Custom*).
4. Marca **solo** la casilla **gist**. Ninguna más.
5. Pulsa **Generate token** y copia el texto que empieza por `ghp_`. Solo se muestra una vez.

**Ponerlo en la app:**
1. Abre Marea → **Ajustes** → pega el token → **Guardar y sincronizar**.
2. Haz lo mismo en el otro dispositivo, con el mismo token (o creando otro igual).

Desde entonces sincroniza sola al abrir y al guardar. También tienes el botón **Sincronizar**.

**Importante:** no pegues el token en ningún otro sitio (ni en un chat con una IA). Si se te escapa, bórralo en <https://github.com/settings/tokens> y crea otro.

Ten en cuenta que un Gist «secreto» no está cifrado: quien tuviera su enlace exacto podría leerlo. No compartas ese enlace.

## 4. Alarma de las 22:30

La app no manda avisos. Pon una alarma que sí lo haga:

- **Móvil (Xiaomi):** app **Reloj** → **Alarma** → **+** → 22:30 → **Repetir: todos los días** → etiqueta «Apuntar en Marea».
- **O en el reloj**, si te resulta más cómodo: una alarma diaria a las 22:30.

Rellenar el día son menos de 30 segundos: entreno, pasos, desayuno, dulces (y el peso los lunes).

## Qué hay en la app

- **Hoy:** entreno, pasos, agua (vasos de 250 ml), las cuatro comidas, hábitos, peso y nota.
- **Rutina:** en la pestaña «Piscina», las sesiones de lunes y viernes y el día de prueba. En «En casa», calentamiento guiado y circuito paso a paso. Toca un ejercicio para ver cómo se hace, errores comunes y variantes. Ten siempre el inhalador a mano.
- **Comida:** varias opciones para cada comida (puedes planear hasta 6 días por delante) con sus gramos, medida a ojo, producto y cómo se prepara, una semana tipo, y la lista de la compra con tienda y precio, que suma lo que necesitas para los próximos 7 días.
- **Progreso** y **Planes:** tus gráficas, las pruebas físicas (cada 6 semanas), el historial y las rutas. En el móvil, **Ajustes** (la rueda) y **Consejos** (el libro) están arriba en «Hoy».

## Cosas útiles

- **Cambiar un día pasado:** toca el día en la tira de la semana de «Hoy», o ve a **Progreso** → **Historial**. Ahí puedes añadir el peso cualquier día.
- **Copia de seguridad:** **Ajustes** → **Exportar datos** guarda un archivo. **Importar datos** lo recupera (si hay algo repetido, gana lo más reciente).
- **Sin sincronización activada**, borrar los datos de Chrome borra los de Marea: exporta de vez en cuando.

## Si quieres cambiar algo

**Traer datos preparados (por ejemplo, tu primera prueba o tus objetivos):** **Ajustes** → **Importar datos** y elige el archivo. Con la sincronización activada, basta con hacerlo en un dispositivo.

**Cuando se te acaben los suplementos:** abre `food.js`, busca `SUPPLEMENTS` y cambia `true` por `false` en `batido` o en `creatina`. Sube también el número de `CACHE` en `sw.js`. Lo ya apuntado no se pierde.

Pídeselo a una IA enseñándole estos archivos:

| Archivo | Qué contiene |
|---|---|
| `app.js` | Las pantallas |
| `exercises.js` | Ejercicios, explicaciones, dibujos y calentamiento |
| `food.js` | Menú y lista de la compra |
| `plan.js` | Piscina, rutas y consejos |
| `ui-icons.js` | Iconos |
| `logic.js` | Objetivo de pasos y progresión de la rutina |
| `store.js` | Guardado, sincronización y rutas iniciales |
| `styles.css` | Colores y diseño |
| `index.html`, `sw.js`, `manifest.webmanifest`, `icons/` | Estructura, modo sin conexión e instalación |

Al subir los cambios a GitHub, la app se actualiza sola al abrirla con internet (puede tardar unos minutos).

Para probarla en el PC sin publicarla (necesita Python), abre una terminal en la carpeta, ejecuta esto y entra en <http://localhost:8000>. Haciendo doble clic en `index.html` **no** funciona.

```powershell
python -m http.server 8000
```
