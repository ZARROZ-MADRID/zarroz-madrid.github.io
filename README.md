# Zarroz · web

Web de Zarroz (arroces valencianos a domicilio en Madrid). Web estática: HTML, CSS y JavaScript, sin base de datos. Se publica con GitHub Pages.

## Qué hay en cada sitio

- `index.html`: la página principal.
- `aviso-legal.html`, `privacidad.html`, `cookies.html`: textos legales (borrador).
- `assets/js/config.js`: **datos editables**: carta, precios, email, teléfono, WhatsApp, Instagram.
- `assets/css/styles.css`: colores, tipografías y diseño.
- `assets/img/`: logotipos, isotipo, ilustraciones, patrones y foto de textura.
- `assets/fonts/`: tipografías gratuitas (Jost y Big Shoulders Display, licencia OFL).
- `robots.txt`: ahora bloquea a los buscadores porque la web está en pruebas.

## Cómo cambiar precios, platos o datos de contacto

1. En GitHub, entra en `assets/js/config.js`.
2. Pulsa el icono del lápiz (Edit).
3. Cambia lo que necesites respetando las comillas y las comas.
4. Pulsa **Commit changes**. En uno o dos minutos la web se actualiza.

Si dejas un dato vacío (`""`), su botón no aparece. Por ejemplo, al rellenar `whatsapp` aparece el botón "Enviar por WhatsApp".

## Pendiente antes de lanzar

- [ ] Precios reales de cada arroz.
- [ ] Teléfono, WhatsApp e Instagram (si se van a usar).
- [ ] NIF, domicilio social y datos registrales en los textos legales.
- [ ] Revisión de los textos legales por un asesor.
- [ ] Información de alérgenos de cada plato.
- [ ] Licencias web de Guaro y Futura PT (o quedarse con las gratuitas).
- [ ] Crear el alias pedidos@zarroz.com y probar que llegan los correos.

## Lanzamiento (11-12-2026)

Hecho: `enPruebas: false`, sin la línea `noindex` en las páginas, `robots.txt` abierto a los buscadores con `sitemap.xml`, y el archivo `CNAME` con `www.zarroz.com` (dominio personalizado de GitHub Pages). En GoDaddy solo se cambian los registros de la web (A de `@` y CNAME de `www`), nunca los del correo (MX, SPF y demás).

## Antes de abrir: pedidos cerrados

En `config.js` → `apertura`:

- `pedidosAbiertos: false`: se ve la carta, pero sin botones + y − ni formulario; arriba sale la franja con el aviso y el panel del pedido dice cuándo abrimos. Los botones que invitan a pedir cambian de texto (atributo `data-texto-cerrado` en el HTML).
- `aviso`: el texto de la franja (ahora «Abrimos el 15 de enero»).
- `fecha`: hasta ese día, en Eventos solo se puede pedir presupuesto para fechas desde la apertura.
- `mostrarPrecios: false`: oculta los precios mientras no estén los definitivos.

**El día de la apertura:** poner `pedidosAbiertos: true` y, con los precios reales, `mostrarPrecios: true`. Si hay teléfono nuevo, escribirlo en `telefono` (y en `whatsapp`) y vuelve a salir en toda la web.
