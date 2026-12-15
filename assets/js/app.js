/* Zarroz · lógica de la web. Los datos se editan en config.js */
(function () {
  "use strict";
  var C = window.ZARROZ || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var euros = function (n) {
    return n.toLocaleString("es-ES", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + " €";
  };
  var MIN = C.racionesMin || 3, MAX = C.racionesMax || 14;

  /* ---------- Enlaces internos sin dejar «#carta» en la dirección ----------
     Así, al recargar o volver a abrir la web, empieza arriba y no en la carta. */
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest('a[href^="#"]');
    if (!a || a.getAttribute("href").length < 2 || ev.defaultPrevented) return;
    var destino = document.getElementById(a.getAttribute("href").slice(1));
    if (!destino) return;
    ev.preventDefault();
    destino.scrollIntoView({ behavior: "smooth", block: "start" });
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  });
  // Si se abre con «#…» desde otra página (p. ej. index.html#carta), se va allí y se limpia la dirección
  if (location.hash) {
    window.addEventListener("load", function () {
      history.replaceState(null, "", location.pathname + location.search);
    });
  }

  /* ---------- Datos de contacto y avisos ---------- */
  if (C.enPruebas) $$("[data-pruebas]").forEach(function (e) { e.hidden = false; });
  $$("[data-min]").forEach(function (e) { e.textContent = MIN; });
  $$("[data-max]").forEach(function (e) { e.textContent = MAX; });
  if (C.recogidaPaellera) $$("[data-recogida]").forEach(function (e) { e.textContent = C.recogidaPaellera; });
  $$("[data-anio]").forEach(function (e) { e.textContent = new Date().getFullYear(); });
  $$("[data-email]").forEach(function (a) { a.href = "mailto:" + C.email; a.textContent = C.email; });
  $$("[data-email-grupo]").forEach(function (a) { a.href = "mailto:" + C.email + "?subject=" + encodeURIComponent("Pedido para un grupo"); });
  ["telefono", "whatsapp", "instagram", "direccion"].forEach(function (k) {
    if (C[k]) $$('[data-si="' + k + '"]').forEach(function (e) { e.hidden = false; });
  });
  var telHref = C.telefono ? "tel:" + (C.telefono.trim().charAt(0) === "+" ? "" : "+34") + C.telefono.replace(/[^\d+]/g, "") : "";
  if (C.telefono) {
    $$("[data-tel]").forEach(function (a) { a.href = telHref; a.textContent = C.telefono; });
    $$("[data-tel-box]").forEach(function (a) { a.href = telHref; });
    $$("[data-tel-texto]").forEach(function (e) { e.textContent = "Llámanos al " + C.telefono; });
  }
  ["telefono", "whatsapp", "instagram"].forEach(function (k) {
    if (!C[k]) $$('[data-sin="' + k + '"]').forEach(function (e) { e.hidden = false; });
  });

  /* ---------- Antes de abrir (config.js → apertura) ----------
     Con los pedidos cerrados: franja con el aviso arriba, carta sin botones ni formulario
     y los textos de los botones que invitan a pedir cambiados por los de «data-texto-cerrado». */
  var AP = C.apertura || {};
  var ABIERTO = AP.pedidosAbiertos !== false;
  var PRECIOS = AP.mostrarPrecios !== false;
  if (!ABIERTO) {
    if (AP.aviso) $$("[data-apertura-texto]").forEach(function (e) { e.textContent = AP.aviso; });
    $$("[data-apertura], [data-cerrado]").forEach(function (e) { e.hidden = false; });
    $$("[data-texto-cerrado]").forEach(function (e) { e.textContent = e.getAttribute("data-texto-cerrado"); });
  }
  if (!PRECIOS) $$("[data-con-precios]").forEach(function (e) { e.hidden = true; });

  if (C.direccion) $$("[data-direccion]").forEach(function (a) {
    a.textContent = C.direccion;
    a.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Zarroz, " + C.direccion);
    a.target = "_blank"; a.rel = "noopener";
  });
  if (C.whatsapp) $$("[data-wa]").forEach(function (a) { a.href = "https://wa.me/" + C.whatsapp; a.target = "_blank"; a.rel = "noopener"; });
  if (C.instagram) {
    $$("[data-ig]").forEach(function (a) { a.href = C.instagram; a.target = "_blank"; a.rel = "noopener"; });
    var usuario = C.instagram.replace(/\/+$/, "").split("/").pop();
    if (usuario) $$("[data-ig-usuario]").forEach(function (e) { e.textContent = "@" + usuario; });
  }

  /* ---------- Botón de WhatsApp siempre visible ----------
     Se oculta cuando no hace falta: con el formulario del pedido o de eventos en pantalla
     (ya tienen su botón de WhatsApp), al llegar al pie (allí están los contactos)
     y, en ordenador, mientras se ve la carta, para no tapar el panel del pedido. */
  var WF = C.whatsappFlotante || {};
  if (C.whatsapp && WF.mostrar !== false) {
    var color = (new URLSearchParams(location.search).get("wa") || WF.color || "teja");
    var wa = document.createElement("a");
    wa.className = "wa-flotante wa-flotante--" + (color === "verde" ? "verde" : "teja");
    wa.href = "https://wa.me/" + C.whatsapp + (WF.mensaje ? "?text=" + encodeURIComponent(WF.mensaje) : "");
    wa.target = "_blank"; wa.rel = "noopener";
    wa.setAttribute("aria-label", "Escríbenos por WhatsApp");
    wa.title = "Escríbenos por WhatsApp";
    wa.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z"/><path fill="currentColor" d="M9.1 7.6c.3 0 .5 0 .7.5l.8 1.8c.1.3 0 .5-.1.7l-.6.7c.6 1.2 1.6 2.1 2.8 2.7l.7-.8c.2-.2.4-.3.7-.1l1.8.8c.3.1.4.4.3.7-.2 1-1 1.7-2 1.7-3.1-.2-6.2-3.3-6.4-6.4 0-1 .7-1.8 1.7-2Z"/></svg>';
    document.body.appendChild(wa);

    var ordenador = window.matchMedia ? matchMedia("(min-width: 1000px)") : { matches: false };
    var enPantalla = new Map();
    var revisarWa = function () {
      var tapa = false;
      enPantalla.forEach(function (visible, el) {
        if (!visible || el.hidden || el.offsetParent === null) return;
        if (el.id === "carta" && !ordenador.matches) return;
        tapa = true;
      });
      wa.classList.toggle("wa-flotante--oculto", tapa);
    };
    if ("IntersectionObserver" in window) {
      var obsWa = new IntersectionObserver(function (es) {
        es.forEach(function (e) { enPantalla.set(e.target, e.isIntersecting); });
        revisarWa();
      }, { rootMargin: "-100px 0px -40px 0px" });
      ["#pedido-form", "#evento-form", ".pie", "#carta"].forEach(function (s) {
        $$(s).forEach(function (el) { enPantalla.set(el, false); obsWa.observe(el); });
      });
      // El formulario del pedido aparece y desaparece con «Continuar»: se vuelve a mirar
      document.addEventListener("click", function () { setTimeout(revisarWa, 50); });
      if (ordenador.addEventListener) ordenador.addEventListener("change", revisarWa);
    }
  }

  /* ---------- Menú móvil ---------- */
  var botonMenu = $(".menu__abrir"), enlaces = $("#menu-enlaces");
  if (botonMenu) {
    botonMenu.addEventListener("click", function () {
      var abierto = enlaces.classList.toggle("abierto");
      botonMenu.setAttribute("aria-expanded", abierto);
      botonMenu.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    });
    $$("a", enlaces).forEach(function (a) {
      a.addEventListener("click", function () { enlaces.classList.remove("abierto"); botonMenu.setAttribute("aria-expanded", "false"); });
    });
  }

  /* ---------- Fluidez: aparición suave ---------- */
  var sinMovimiento = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  // El agua de la portada se queda quieta si el usuario pide menos movimiento
  if (sinMovimiento) $$(".portada__fondo").forEach(function (s) { if (s.pauseAnimations) s.pauseAnimations(); });
  if ("IntersectionObserver" in window && !sinMovimiento) {
    var obsAparece = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visto"); obsAparece.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    $$("main > section .contenedor > *").forEach(function (el) {
      if (el.closest(".pedido") || el.closest(".carta__pestanas")) return; // el pedido y las pestañas, siempre quietos
      if (el.getBoundingClientRect().top < innerHeight) return; // lo que ya se ve al cargar, sin animar
      el.classList.add("aparece");
      obsAparece.observe(el);
    });
  }

  /* ---------- Eventos (página eventos.html) ---------- */
  var evForm = $("#evento-form");
  if (evForm) {
    var evError = $("#ev-error"), evOk = $("#ev-ok");
    // Si se llega desde "Empresas" o "Celebraciones", se apunta en los comentarios
    var tipoEv = (location.search.match(/[?&]tipo=(empresa|celebracion)/) || [])[1];
    if (tipoEv && !$("#f-ev-notas").value) $("#f-ev-notas").value = tipoEv === "empresa" ? "Evento de empresa. " : "Celebración. ";
    var evFecha = $("#f-ev-fecha"); var hoyEv = new Date(); hoyEv.setMinutes(hoyEv.getMinutes() - hoyEv.getTimezoneOffset()); evFecha.min = hoyEv.toISOString().slice(0, 10);
    // Antes de abrir, los eventos solo pueden ser desde el día de apertura
    var evDesdeApertura = !ABIERTO && AP.fecha && AP.fecha > evFecha.min;
    if (evDesdeApertura) evFecha.min = AP.fecha;

    function evDatos() {
      var o = {};
      new FormData(evForm).forEach(function (v, k) { o[k] = String(v).trim(); });
      return o;
    }
    function evValidar() {
      $$("[aria-invalid]", evForm).forEach(function (e) { e.removeAttribute("aria-invalid"); });
      var faltan = $$("[required]", evForm).filter(function (i) { return !i.value.trim(); });
      faltan.forEach(function (i) { i.setAttribute("aria-invalid", "true"); });
      var errores = [];
      if (faltan.length) errores.push("Completa: " + faltan.map(function (i) { return $('label[for="' + i.id + '"]').textContent.toLowerCase(); }).join(", ") + ".");
      if (evFecha.value && evFecha.value < evFecha.min) { evFecha.setAttribute("aria-invalid", "true"); errores.push(evDesdeApertura ? (AP.aviso || "Todavía no hemos abierto") + ": elige una fecha a partir de ese día." : "La fecha no puede ser anterior a hoy."); }
      evError.hidden = !errores.length;
      evError.textContent = errores.join(" ");
      if (faltan.length) faltan[0].focus();
      return !errores.length;
    }
    function textoEvento() {
      var d = evDatos();
      var t = "Hola, Zarroz. Quiero pedir presupuesto para un evento:\n\n";
      t += "Fecha: " + fechaBonita(d.fecha) + "\nInvitados: " + d.personas + "\nFormato: " + d.formato + "\nLugar: " + d.lugar + "\n";
      t += "Alergias o intolerancias: " + (d.alergias ? "sí" : "no") + "\n";
      t += "Nombre: " + d.nombre + "\nContacto: " + d.contacto + "\n";
      if (d.notas) t += "Comentarios: " + d.notas + "\n";
    t += "Acepta recibir novedades por email: " + (d.novedades ? "Sí" : "No") + "\n";
      return t;
    }
    function evAsunto() { var d = evDatos(); return "Evento Zarroz · " + fechaBonita(d.fecha) + " · " + d.personas + " invitados"; }

    if (C.whatsapp) $('[data-ev-canal="whatsapp"]').hidden = false;
    $('[data-ev-canal="whatsapp"]').addEventListener("click", function () {
      if (!evValidar()) return;
      window.open("https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(textoEvento()), "_blank", "noopener");
    });
    evForm.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (!evValidar()) return;
      window.location.href = "mailto:" + C.email + "?subject=" + encodeURIComponent(evAsunto()) + "&body=" + encodeURIComponent(textoEvento());
      evOk.innerHTML = "<p><strong>Se ha abierto tu correo con los datos del evento.</strong> Revísalo y pulsa enviar.</p><p>Si no se ha abierto, escríbenos a " + esc(C.email) + ".</p>";
      evOk.hidden = false;
    });
  }

  /* ---------- Carta ---------- */
  // pedido: clave -> { nombre, precio, cantidad, unidad }
  var pedido = {};
  var listaEntrantes = $("#lista-entrantes");
  if (!listaEntrantes) return; // páginas legales

  function contador(clave, etiqueta) {
    return '<div class="contador" role="group" aria-label="' + etiqueta + '">' +
      '<button type="button" data-menos="' + clave + '" aria-label="Quitar">−</button>' +
      '<output data-cant="' + clave + '" aria-live="polite">0</output>' +
      '<button type="button" data-mas="' + clave + '" aria-label="Añadir">+</button></div>';
  }
  function esc(t) { var d = document.createElement("div"); d.textContent = t; return d.innerHTML; }
  // Ilustración pequeña a la izquierda de cada plato (opcional, campo "icono" en config.js)
  function icono(nombre) {
    if (!nombre) return "";
    var u = "assets/img/ilustraciones/" + encodeURIComponent(nombre) + ".svg?v=2";
    return '<span class="ilu plato__icono" aria-hidden="true" style="-webkit-mask-image:url(' + u + ');mask-image:url(' + u + ')"></span>';
  }

  // Opiniones de clientes (las marcadas como ejemplo solo se ven con la web en pruebas)
  var opiniones = (C.opiniones || []).filter(function (o) { return !o.ejemplo || C.enPruebas; });
  if (opiniones.length && $("#lista-opiniones")) {
    var tarjetas = opiniones.map(function (o) {
      return '<li class="opinion">' + (o.ejemplo ? '<span class="opinion__ejemplo">Ejemplo</span>' : "") +
        '<blockquote>«' + esc(o.texto) + '»</blockquote><p class="opinion__autor"><strong>' + esc(o.nombre) + "</strong>" +
        (o.detalle ? " · " + esc(o.detalle) : "") + "</p></li>";
    }).join("");
    // Se repiten para que la tira se desplace sin cortes, como la de fotos
    var copias = Math.max(2, Math.ceil(6 / opiniones.length));
    $("#lista-opiniones").innerHTML = new Array(copias * 2 + 1).join(tarjetas);
    $("#lista-opiniones").style.animationDuration = (opiniones.length * copias * 9) + "s";
    $("#opiniones").hidden = false;
  }

  // Redes: cinta con el usuario que se desplaza y tira de fotos (o ilustraciones mientras no haya fotos)
  var R = C.redes || {};
  if ($("#redes")) {
    var usuario = R.usuario || "@zarroz";
    var trozo = '<span>' + esc(usuario) + '</span><span class="ilu" aria-hidden="true" style="-webkit-mask-image:url(assets/img/instagram.svg);mask-image:url(assets/img/instagram.svg)"></span>';
    $("#redes-pista").innerHTML = new Array(17).join(trozo);
    var cinta = $("#redes-cinta");
    cinta.setAttribute("aria-label", "Síguenos en Instagram: " + usuario);
    if (C.instagram) { cinta.href = C.instagram; cinta.target = "_blank"; cinta.rel = "noopener"; }
    else cinta.removeAttribute("href");
    // Las fotos se cargan cuando la tira se acerca a la pantalla (no al abrir la web): la portada carga antes
    var fotos = (R.fotos || []).map(function (f) { return '<img data-src="assets/img/redes/' + encodeURIComponent(f) + '" alt="" decoding="async">'; });
    if (!fotos.length) {
      fotos = ["gente-amigos", "plato-fideua-carabineros", "brindis", "cuchara-socarrat", "gente-sobremesa", "plato-croquetas", "gente-cocinero", "manos-y-paellera", "gente-servir-plato", "plato-bogavante"]
        .map(function (n, i) {
          var u = "assets/img/ilustraciones/" + n + ".svg";
          return '<span class="redes-tira__hueco redes-tira__hueco--' + (i % 3) + '"><span class="ilu" style="-webkit-mask-image:url(' + u + ');mask-image:url(' + u + ')"></span></span>';
        });
    }
    // Tira de fotos al estilo de La Martinuca: avanza hacia la izquierda de una en una, con un deslizamiento
    // suave, alterna fotos cuadradas y alargadas, y se puede arrastrar con el dedo.
    // Se repite la lista para que llene las pantallas anchas. La clase de cada foto viaja con ella al rotar.
    var todas = fotos.concat(fotos).map(function (h, i) {
      return h.replace(/^<(img|span) (class="([^"]*)" )?/, function (m, tag, conClase, clase) {
        return "<" + tag + ' class="' + ((clase ? clase + " " : "") + "redes-tira__foto" + (i % 2 ? " redes-tira__foto--alta" : "")) + '" ';
      });
    });
    $("#redes-fotos").innerHTML = '<div class="redes-tira__pista-fotos">' + todas.join("") + "</div>";
    var pista = $("#redes-fotos .redes-tira__pista-fotos");
    var lento = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var DESLIZ = lento ? 2.4 : 1.8, PAUSA = lento ? 3000 : 100;   // segundos de cada paso / milisegundos entre pasos
    var hueco = function () { return parseFloat(getComputedStyle(pista).columnGap) || 0; };
    var ancho = function (el) { return el.getBoundingClientRect().width + hueco(); };
    var visible = false, arrastrando = false, temporizador = null, x = 0;
    var mover = function (nx, conTransicion) {
      x = nx;
      pista.style.transition = conTransicion ? "transform " + DESLIZ + "s ease" : "none";
      pista.style.transform = "translateX(" + x + "px)";
    };
    var programar = function () {
      clearTimeout(temporizador);
      if (visible && !arrastrando && !document.hidden) temporizador = setTimeout(avanzar, PAUSA);
    };
    function avanzar() { if (pista.firstElementChild) mover(-ancho(pista.firstElementChild), true); }
    // Al terminar cada paso, la primera foto pasa al final y la tira vuelve a su sitio sin que se note
    function asentar() {
      if (x <= -ancho(pista.firstElementChild) + 1) { var d = ancho(pista.firstElementChild); pista.appendChild(pista.firstElementChild); mover(x + d, false); }
      if (Math.abs(x) < 1) mover(0, false);
      void pista.offsetWidth;
      programar();
    }
    pista.addEventListener("transitionend", function (e) { if (e.target === pista && e.propertyName === "transform") asentar(); });
    // Arrastrar con el dedo o el ratón
    var inicioX = 0, baseX = 0, movido = 0;
    pista.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      arrastrando = true; clearTimeout(temporizador);
      var m = getComputedStyle(pista).transform;
      var actual = m && m !== "none" ? parseFloat(m.split(",")[4]) || 0 : 0;
      mover(actual, false);
      inicioX = e.clientX; baseX = actual; movido = 0;
      try { pista.setPointerCapture(e.pointerId); } catch (err) {}
    });
    pista.addEventListener("pointermove", function (e) {
      if (!arrastrando) return;
      movido = e.clientX - inicioX;
      mover(baseX + movido, false);
    });
    var soltar = function () {
      if (!arrastrando) return;
      arrastrando = false;
      var primero = pista.firstElementChild, desde = x;
      if (movido > 30 && x > -ancho(primero) / 2) {
        // Hacia la derecha: la última foto vuelve al principio
        var ultimo = pista.lastElementChild, d = ancho(ultimo);
        pista.insertBefore(ultimo, primero); mover(x - d, false); void pista.offsetWidth;
        mover(0, true);
      } else if (movido < -30 || x <= -ancho(primero) / 2) mover(-ancho(primero), true);
      else mover(0, true);
      // Si no hay que moverse (un toque sin arrastrar), no habrá transición: se sigue directamente
      if (Math.abs(desde - x) < 1) asentar();
    };
    pista.addEventListener("pointerup", soltar);
    pista.addEventListener("pointercancel", soltar);
    pista.addEventListener("dragstart", function (e) { e.preventDefault(); });
    document.addEventListener("visibilitychange", programar);
    // Las fotos se cargan cuando la tira se acerca a la pantalla, y solo se mueve mientras se ve
    var imgsTira = pista.querySelectorAll("img[data-src]");
    var cargarTira = function () {
      Array.prototype.forEach.call(imgsTira, function (img) { if (img.dataset.src) { img.src = img.dataset.src; img.removeAttribute("data-src"); } });
    };
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        if (es.some(function (e) { return e.isIntersecting; })) cargarTira();
      }, { rootMargin: "800px 0px" }).observe($("#redes"));
      new IntersectionObserver(function (es) {
        visible = es.some(function (e) { return e.isIntersecting; });
        programar();
      }).observe($("#redes-fotos"));
    } else { cargarTira(); visible = true; programar(); }
  }

  // Si todos los arroces y fideuàs cuestan lo mismo, el precio se dice una vez arriba
  var paelleras = (C.arroces || []).concat(C.fideuas || []);
  var pu = $("[data-precio-unico]");
  var precioUnico = pu && paelleras.length && paelleras.every(function (a) { return a.precio === paelleras[0].precio; }) ? paelleras[0].precio : null;
  if (precioUnico !== null) {
    pu.innerHTML = "Todos nuestros arroces y fideuàs a <strong>" + euros(precioUnico) + "</strong> la ración";
    pu.hidden = false;
    $$("[data-precio-nota]").forEach(function (e) { e.textContent = ""; });
  }

  // Arroces y fideuà van en paella (tipo "arroz": mínimo y máximo de raciones)
  function platoPaellera(a, k, lista) {
    pedido[k] = { nombre: a.nombre, precio: a.precio, cantidad: 0, tipo: "arroz", icono: a.icono };
    var li = document.createElement("li");
    li.className = "plato"; li.dataset.fila = k;
    var info = [a.descripcion ? esc(a.descripcion) : "", precioUnico === null && PRECIOS ? '<span class="plato__precio">' + euros(a.precio) + " / ración</span>" : ""].filter(Boolean).join(" · ");
    li.innerHTML = '<div class="plato__cuerpo">' + icono(a.icono) + '<div>' + (a.etiqueta ? '<span class="plato__etiqueta">' + esc(a.etiqueta) + '</span>' : "") +
      '<p class="plato__nombre">' + esc(a.nombre) + '</p>' + (a.anfitrion ? '<p class="plato__anfitrion">' + esc(a.anfitrion) + '</p>' : "") + (info ? '<p class="plato__info">' + info + '</p>' : "") + '</div></div>' +
      (ABIERTO ? '<div class="plato__opciones"><div class="opcion opcion--arroz">' + contador(k, "Raciones de " + esc(a.nombre)) +
      '<span class="opcion__min" data-min-de="' + k + '">Mín. ' + MIN + ' raciones</span></div></div>' : "");
    lista.appendChild(li);
  }
  (C.arroces || []).forEach(function (a, i) {
    var lista = $("#lista-" + (a.grupo || "carne")) || $("#lista-carne");
    platoPaellera(a, "a" + i, lista);
  });
  (C.fideuas || []).forEach(function (a, i) { platoPaellera(a, "f" + i, $("#lista-fideua")); });

  // Entrantes y vinos: se piden por unidades, con uno o varios tamaños
  function platosSueltos(items, prefijo, lista) {
    (items || []).forEach(function (e, i) {
      // Los extras (como el alioli) salen al final de varios apartados; las casillas van sincronizadas
      var listas = e.grupos ? e.grupos.map(function (g) { return $("#lista-" + g); }).filter(Boolean) : [lista];
      if (!listas.length || !listas[0]) return;
      var li = document.createElement("li");
      li.className = "plato" + (e.grupos ? " plato--extra" : "");
      var opts = "";
      var precios = [];
      e.opciones.forEach(function (o, j) {
        var k = prefijo + i + "_" + j;
        var nombre = e.opciones.length > 1 ? e.nombre + " (" + o.nombre.toLowerCase() + ")" : e.nombre;
        pedido[k] = { nombre: nombre, precio: o.precio, cantidad: 0, tipo: "entrante", icono: e.icono, detalle: o.detalle || e.nota || "" };
        precios.push(e.opciones.length > 1 ? o.nombre + (o.detalle ? " (" + o.detalle + ")" : "") + (PRECIOS ? " " + euros(o.precio) : "") : (PRECIOS ? euros(o.precio) : ""));
        opts += '<div class="opcion" data-fila="' + k + '">' +
          (e.opciones.length > 1 ? '<span class="opcion__etiqueta">' + esc(o.nombre) + '</span>' : "") +
          contador(k, esc(nombre)) + "</div>";
      });
      // Con un solo tamaño, el precio va al final, como en los arroces: «4 unidades · 6 €»
      var info = e.opciones.length > 1 ? precios.join(", ") + (e.nota ? " · " + esc(e.nota) : "")
        : [e.nota ? esc(e.nota) : "", precios[0]].filter(Boolean).join(" · ");
      li.innerHTML = '<div class="plato__cuerpo">' + icono(e.icono) + '<div>' + (e.grupos ? '<p class="plato__anfitrion">Para acompañar</p>' : "") +
        '<p class="plato__nombre">' + esc(e.nombre) + '</p>' + (info ? '<p class="plato__info">' + info + '</p>' : "") + '</div></div>' +
        (ABIERTO ? '<div class="plato__opciones">' + opts + "</div>" : "");
      listas.forEach(function (l, n) { l.appendChild(n ? li.cloneNode(true) : li); });
    });
  }
  platosSueltos(C.entrantes, "e", listaEntrantes);
  platosSueltos(C.vinos, "v", $("#lista-vinos"));
  platosSueltos(C.extras, "x", null);

  // Oculta los apartados de la carta que se queden vacíos (y su pestaña)
  $$(".carta__grupo").forEach(function (g) {
    var ul = $("ul", g);
    if (ul && !ul.children.length) {
      g.hidden = true;
      var p = $('[data-pestana="' + g.id + '"]'); if (p) p.hidden = true;
    }
  });

  // Pestañas de la carta: filtran y muestran un apartado cada vez
  var grupos = $$(".carta__grupo").filter(function (g) { return !g.hidden; });
  function mostrarApartado(id) {
    grupos.forEach(function (g) { g.classList.toggle("visible", g.id === id); });
    $$("[data-pestana]").forEach(function (a) {
      var on = a.dataset.pestana === id;
      a.classList.toggle("activa", on);
      a.setAttribute("aria-selected", on);
      if (on) a.parentNode.scrollTo({ left: a.offsetLeft - 16, behavior: "smooth" });
    });
  }
  $$("[data-pestana]").forEach(function (a) {
    a.setAttribute("role", "tab");
    a.addEventListener("click", function (ev) { ev.preventDefault(); mostrarApartado(a.dataset.pestana); });
  });
  if (grupos.length) {
    $("#carta").classList.add("carta--filtrada");
    mostrarApartado(grupos[0].id);
  }

  if (!ABIERTO) {
    $$("#pedido > *").forEach(function (el) { if (!el.classList.contains("pedido__pronto")) el.hidden = true; });
    $("#pedido").classList.add("pedido--cerrado");
    $("#pedido").removeAttribute("aria-labelledby");
    $("#pedido").setAttribute("aria-label", AP.aviso || "Próximamente");
    return;
  }

  function cambiar(k, delta) {
    var p = pedido[k], n = p.cantidad;
    if (p.tipo === "arroz") {
      if (delta > 0) n = n === 0 ? MIN : Math.min(MAX, n + 1);
      else n = n <= MIN ? 0 : n - 1;
    } else {
      n = Math.max(0, Math.min(20, n + delta));
    }
    p.cantidad = n;
    pintar();
  }
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-mas],[data-menos]");
    if (!b) return;
    if (b.dataset.mas) cambiar(b.dataset.mas, 1); else cambiar(b.dataset.menos, -1);
  });

  /* ---------- Resumen del pedido ---------- */
  var lineasEl = $("#pedido-lineas"), vacioEl = $("#pedido-vacio"), resumenEl = $("#pedido-resumen"),
      totalEl = $("#pedido-total");

  function lineas() {
    return Object.keys(pedido).filter(function (k) { return pedido[k].cantidad > 0; }).map(function (k) { return pedido[k]; });
  }
  function total() { return lineas().reduce(function (s, p) { return s + p.precio * p.cantidad; }, 0); }

  /* ---------- Envío ----------
     envioDe(cp) devuelve: número = precio, null = no repartimos, undefined = aún sin CP válido,
     "?" = a confirmar (la dirección está en un código postal que toca la zona gratis y aún no se ha
     podido situar en el mapa). La zona gratis (config.js → zonaGratis) se comprueba localizando la
     dirección con CartoCiudad (IGN) y viendo si cae dentro del contorno dibujado. */
  var cpEl = $("#f-cp"), dirEl = $("#f-dir");
  var ZG = C.zonaGratis || null;
  var PD = C.envioPorDistancia || null;
  var geo = { clave: "", estado: "", km: null };   // estado: "buscando" | "dentro" | "fuera" | "error"
  function envioPorCp(cp) {
    for (var i = 0; i < (C.envio || []).length; i++) if (C.envio[i].cps.indexOf(cp) >= 0) return C.envio[i].precio;
    return null;
  }
  function claveGeo() { return (dirEl ? dirEl.value.trim().toLowerCase() : "") + "|" + cpEl.value.trim(); }
  function tocaZona(cp) { return !!(ZG && ZG.poligono && ZG.poligono.length > 2 && (ZG.cps || []).indexOf(cp) >= 0); }
  // Se localiza la dirección si toca la zona gratis o si el precio va por distancia (y repartimos en ese CP)
  function hayQueLocalizar(cp) { return tocaZona(cp) || !!(PD && PD.origen && (PD.tramos || []).length && envioPorCp(cp) !== null); }
  function kmDesdeLocal(lat, lng) {
    var o = PD.origen, R = 6371, r = Math.PI / 180;
    var dLat = (lat - o[0]) * r, dLng = (lng - o[1]) * r;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(o[0] * r) * Math.cos(lat * r) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.sqrt(a));
  }
  function precioPorKm(km) {
    var t = PD.tramos;
    for (var i = 0; i < t.length; i++) if (km <= t[i].hastaKm) return t[i].precio;
    return t[t.length - 1].precio;
  }
  function envioDe(cp) {
    cp = (cp || "").trim();
    if (!/^\d{5}$/.test(cp)) return undefined;
    var base = envioPorCp(cp);
    if (base === null && !tocaZona(cp)) return null;
    var listo = geo.clave === claveGeo();
    if (listo && geo.estado === "dentro") return 0;
    if (listo && geo.estado === "fuera") return PD && geo.km !== null ? precioPorKm(geo.km) : base;
    if (!hayQueLocalizar(cp)) return base;   // sin cálculo por distancia: precio por código postal
    return "?";                              // aún sin localizar o no encontrada: a confirmar
  }
  function precioEnvio(e) { return e === "?" ? "A confirmar" : e === 0 ? "Gratis" : euros(e); }
  function sumaEnvio(e) { return typeof e === "number" ? e : 0; }
  function dentroDeZona(lat, lng) {   // punto en polígono (ray casting)
    var pts = ZG.poligono, dentro = false;
    for (var i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      var yi = pts[i][0], xi = pts[i][1], yj = pts[j][0], xj = pts[j][1];
      if (((yi > lat) !== (yj > lat)) && (lng < (xj - xi) * (lat - yi) / (yj - yi) + xi)) dentro = !dentro;
    }
    return dentro;
  }
  var geoTimer = null, geoN = 0;
  function buscarDireccion() {
    clearTimeout(geoTimer);
    var cp = cpEl.value.trim(), dir = dirEl ? dirEl.value.trim() : "", clave = claveGeo();
    if (!/^\d{5}$/.test(cp) || !hayQueLocalizar(cp) || dir.length < 5) return;
    if (geo.clave === clave && geo.estado !== "error") return;
    geo = { clave: clave, estado: "buscando", km: null };
    geoTimer = setTimeout(function () {
      var n = "zarrozGeo" + (++geoN), s = document.createElement("script"), hecho = false;
      function fin(estado, km) {
        if (hecho) return; hecho = true;
        try { delete window[n]; } catch (e) { window[n] = undefined; }
        if (s.parentNode) s.parentNode.removeChild(s);
        if (geo.clave === clave) { geo.estado = estado; geo.km = typeof km === "number" ? km : null; pintar(); }
      }
      window[n] = function (r) {
        var ok = r && typeof r.lat === "number" && typeof r.lng === "number" && r.lat !== 0;
        if (!ok) return fin("error");
        var dentro = ZG && ZG.poligono && ZG.poligono.length > 2 && dentroDeZona(r.lat, r.lng);
        fin(dentro ? "dentro" : "fuera", PD && PD.origen ? kmDesdeLocal(r.lat, r.lng) : null);
      };
      s.onerror = function () { fin("error"); };
      setTimeout(function () { fin("error"); }, 8000);
      s.src = "https://www.cartociudad.es/geocoder/api/geocoder/findJsonp?q=" +
        encodeURIComponent(dir + ", " + cp + " Madrid") + "&callback=" + n;
      document.head.appendChild(s);
    }, 700);
    pintar();
  }

  $$("[data-sugerir]").forEach(function (a) {
    a.addEventListener("click", function (ev) {
      ev.preventDefault();
      mostrarApartado(a.dataset.sugerir);
      $(".carta__pestanas").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  var paso = 1;
  $("#pedido-seguir").addEventListener("click", function () {
    paso = 2;
    pintar();
    var nombre = $("#f-nombre");
    nombre.focus({ preventScroll: true });
    $("#pedido-form").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  function pintar() {
    Object.keys(pedido).forEach(function (k) {
      var p = pedido[k];
      // $$: un mismo plato puede salir en varios apartados (los extras), y todas sus casillas van a la par
      $$('[data-cant="' + k + '"]').forEach(function (out) { out.textContent = p.cantidad; });
      $$('[data-menos="' + k + '"]').forEach(function (menos) { menos.disabled = p.cantidad === 0; });
      $$('[data-mas="' + k + '"]').forEach(function (mas) {
        var tope = p.tipo === "arroz" ? MAX : 20;
        mas.disabled = p.cantidad >= tope;
        mas.setAttribute("aria-label", p.tipo === "arroz" && p.cantidad === 0 ? "Añadir " + MIN + " raciones" : "Añadir");
      });
      $$('[data-fila="' + k + '"]').forEach(function (fila) { fila.classList.toggle(p.tipo === "arroz" ? "activo" : "activa", p.cantidad > 0); });
      var min = $('[data-min-de="' + k + '"]');
      if (min) min.textContent = p.cantidad ? p.cantidad + " raciones" : "Mín. " + MIN + " raciones";
    });
    var ls = lineas(), t = total();
    lineasEl.innerHTML = ls.map(function (p) {
      var cant = p.tipo === "arroz" ? p.cantidad + " raciones" : p.cantidad + " ×";
      return "<li><span>" + (p.tipo === "arroz" ? esc(p.nombre) + " · " + cant : cant + " " + esc(p.nombre)) + "</span><span>" + euros(p.precio * p.cantidad) + "</span></li>";
    }).join("");
    vacioEl.hidden = ls.length > 0;
    resumenEl.hidden = ls.length === 0;
    // Sugerencia: con un arroz en el pedido y sin entrantes o sin vino, se ofrecen esos apartados
    var conPaella = ls.some(function (p) { return p.tipo === "arroz"; });
    var hayCon = function (pref) { return Object.keys(pedido).some(function (k) { return k.charAt(0) === pref && pedido[k].cantidad > 0; }); };
    var faltaEntrante = !hayCon("e") && !!$('[data-pestana="c-entrantes"]:not([hidden])');
    var faltaVino = !hayCon("v") && !!$('[data-pestana="c-vinos"]:not([hidden])');
    $("#pedido-sugerencia").hidden = !(conPaella && (faltaEntrante || faltaVino));
    $('[data-sugerir="c-entrantes"]').hidden = !faltaEntrante;
    $('[data-sugerir="c-vinos"]').hidden = !faltaVino;
    $("#pedido-sugerencia-texto").textContent = faltaEntrante && faltaVino ? "¿Algo para empezar o para beber?"
      : faltaEntrante ? "¿Algo para empezar?" : "¿Y para beber?";
    // Pedido en dos pasos: primero el resumen y el botón «Continuar»; después, los datos de entrega
    if (!ls.length) paso = 1;
    $("#pedido-continuar").hidden = !ls.length || paso === 2;
    $("#pedido-form").hidden = !ls.length || paso === 1;
    $("#pedido-seguir").setAttribute("aria-expanded", paso === 2 ? "true" : "false");
    var cp = cpEl.value.trim(), env = envioDe(cp), conEnvio = typeof env === "number" || env === "?";
    var zonaTxt = ZG && ZG.barrios ? "gratis en " + ZG.barrios : "gratis en nuestra zona";
    $("#pedido-subtotal-fila").hidden = !conEnvio;
    $("#pedido-envio-fila").hidden = !conEnvio;
    $("#pedido-subtotal").textContent = euros(t);
    var calculando = geo.estado === "buscando" && geo.clave === claveGeo();
    $("#pedido-envio-precio").textContent = conEnvio ? (calculando ? "Calculando…" : precioEnvio(env)) : "";
    $("#pedido-envio").textContent = env === "?" ? "Envío " + zonaTxt + "; si no, 6 € o 9 € según la distancia. Te lo confirmamos con el pedido."
      : conEnvio ? (env === 0 ? "Envío gratis: estás en nuestra zona." : "Envío a tu dirección.")
      : env === null ? "De momento no repartimos en el " + cp + "."
      : "Envío " + zonaTxt + ". En el resto, 6 € o 9 € según la distancia.";
    var aviso = $("#cp-aviso");
    aviso.className = "campo__aviso" + (env === 0 ? " campo__aviso--ok" : env === null ? " campo__aviso--no" : "");
    aviso.textContent = env === "?" ? (geo.estado === "buscando" ? "Buscando tu dirección…"
        : dirEl && dirEl.value.trim().length >= 5 && geo.estado === "error" ? "No hemos podido situar tu dirección: te confirmamos el envío"
        : "Escribe tu dirección para calcular el envío")
      : typeof env === "number" ? (env === 0 ? "✓ Envío gratis a tu zona" : "Envío a tu zona: " + euros(env))
      : env === null ? "De momento no llegamos a tu zona" : "";
    t += sumaEnvio(env);
    totalEl.textContent = euros(t) + (env === "?" ? " + envío" : "");

    // Botón «Pedir» de la cabecera (siempre visible): con platos, lleva al pedido y muestra el total
    var hayPedido = ls.length > 0, botonPedir = $("#cabecera-pedir");
    if (botonPedir) {
      botonPedir.textContent = hayPedido ? "Pedido · " + euros(t) : "Pedir";
      botonPedir.setAttribute("href", hayPedido ? "#pedido" : "#carta");
    }
  }

  cpEl.addEventListener("input", function () { buscarDireccion(); pintar(); });
  if (dirEl) dirEl.addEventListener("input", function () { buscarDireccion(); pintar(); });

  /* ---------- Formulario ---------- */
  var form = $("#pedido-form"), errorEl = $("#pedido-error"), okEl = $("#pedido-ok");
  var fecha = $("#f-fecha");
  var hoy = new Date(); hoy.setMinutes(hoy.getMinutes() - hoy.getTimezoneOffset());
  fecha.min = hoy.toISOString().slice(0, 10);
  var limite = new Date(hoy); limite.setDate(limite.getDate() + 60);
  fecha.max = limite.toISOString().slice(0, 10);

  // Solo las horas y los días en que repartimos (config.js → servicio)
  var S = C.servicio || {};
  var DIAS_SEMANA = ["domingos", "lunes", "martes", "miércoles", "jueves", "viernes", "sábados"];
  (S.horas || []).forEach(function (h) {
    var o = document.createElement("option"); o.value = o.textContent = h; $("#f-hora").appendChild(o);
  });
  function diaDeServicio(iso) {
    if (!iso || !S.dias) return true;
    var p = iso.split("-");
    if ((S.festivos && S.festivos[p[0]] || []).indexOf(iso) >= 0 || especial(iso)) return true;
    return S.dias.indexOf(new Date(+p[0], +p[1] - 1, +p[2]).getDay()) >= 0;
  }
  function textoDias() {
    return S.textoDias || (S.dias || []).map(function (d) { return DIAS_SEMANA[d]; }).join(", ");
  }
  $$("[data-dias-servicio]").forEach(function (e) { e.textContent = textoDias(); });
  function especial(iso) {
    return (S.especiales || []).filter(function (e) { return e.fecha === iso; })[0];
  }
  // En días especiales (Nochebuena, Nochevieja…) se ofrece también pedir por email o teléfono
  function avisoEspecial() {
    var e = especial(fecha.value), aviso = $("#fecha-especial");
    if (!e) { aviso.hidden = true; return; }
    var dia = fechaBonita(e.fecha);
    aviso.innerHTML = "<strong>" + esc(e.nombre) + " (" + esc(dia) + ").</strong> Ese día tenemos mucha demanda: si lo prefieres, pide escribiéndonos a <a href=\"mailto:" + esc(C.email) + "?subject=" + encodeURIComponent("Pedido " + e.nombre) + "\">" + esc(C.email) + "</a>" +
      (C.telefono ? " o llamándonos al <a href=\"tel:+34" + C.telefono.replace(/\s/g, "") + "\">" + esc(C.telefono) + "</a>" : "") + ".";
    aviso.hidden = false;
  }
  fecha.addEventListener("change", avisoEspecial);
  fecha.addEventListener("change", function () {
    var ok = diaDeServicio(fecha.value);
    if (ok) fecha.removeAttribute("aria-invalid"); else fecha.setAttribute("aria-invalid", "true");
    errorEl.hidden = ok;
    errorEl.textContent = ok ? "" : "Ese día no repartimos (servimos " + textoDias() + "). Si lo necesitas para otro día, escríbenos a " + C.email + (C.telefono ? " o llámanos al " + C.telefono : "") + ".";
  });
  if (C.confirmacion) $$("[data-confirmacion]").forEach(function (e) { e.textContent = C.confirmacion; });

  if (C.whatsapp) $('[data-canal="whatsapp"]').hidden = false;

  function datos() {
    var f = new FormData(form), o = {};
    f.forEach(function (v, k) { o[k] = String(v).trim(); });
    return o;
  }
  // Envío del pedido por email desde la propia web (EmailJS). Si faltan las claves en config.js, se usa el correo del cliente.
  var EJ = C.emailjs || {};
  var conEmailJS = !!(EJ.publicKey && EJ.servicio && EJ.plantillaZarroz);
  var emailEl = $("#f-email");
  if (!conEmailJS && emailEl) emailEl.closest(".campo").hidden = true;

  function validar(porEmail) {
    var errores = [];
    if (emailEl) emailEl.removeAttribute("required");
    $$("[aria-invalid]", form).forEach(function (e) { e.removeAttribute("aria-invalid"); });
    if (!lineas().length) errores.push("Elige al menos un plato de la carta.");
    else if (!lineas().some(function (p) { return p.tipo === "arroz"; })) errores.push("Añade al menos un arroz o una fideuà.");
    var faltan = $$("[required]", form).filter(function (i) { return !i.value.trim(); });
    faltan.forEach(function (i) { i.setAttribute("aria-invalid", "true"); });
    if (faltan.length) errores.push("Completa: " + faltan.map(function (i) { return $('label[for="' + i.id + '"]').textContent.toLowerCase(); }).join(", ") + ".");
    var cp = $("#f-cp");
    var env = envioDe(cp.value);
    if (cp.value.trim() && env === undefined) { cp.setAttribute("aria-invalid", "true"); errores.push("Escribe un código postal de 5 cifras."); }
    else if (env === null) { cp.setAttribute("aria-invalid", "true"); errores.push("De momento no repartimos en el código postal " + cp.value.trim() + ". Si quieres, llámanos y lo vemos."); }
    if (emailEl && conEmailJS) {
      var em = emailEl.value.trim();
      if (porEmail && !em) { emailEl.setAttribute("aria-invalid", "true"); errores.push("Escribe tu email para enviarte la confirmación del pedido."); }
      else if (em && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) { emailEl.setAttribute("aria-invalid", "true"); errores.push("Revisa tu email: parece que le falta algo."); }
    }
    if (fecha.value && fecha.value < fecha.min) { fecha.setAttribute("aria-invalid", "true"); errores.push("El día no puede ser anterior a hoy."); }
    else if (!diaDeServicio(fecha.value)) { fecha.setAttribute("aria-invalid", "true"); errores.push("Ese día no repartimos (servimos " + textoDias() + "). Si lo necesitas para otro día, escríbenos a " + C.email + (C.telefono ? " o llámanos al " + C.telefono : "") + "."); }
    errorEl.hidden = !errores.length;
    errorEl.textContent = errores.join(" ");
    if (faltan.length) faltan[0].focus();
    return !errores.length;
  }
  function fechaBonita(iso) {
    if (!iso) return "";
    var p = iso.split("-"), d = new Date(+p[0], +p[1] - 1, +p[2]);
    return d.toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" });
  }
  function textoPedido() {
    var d = datos();
    var t = "Hola, Zarroz. Quiero hacer este pedido:\n\n";
    lineas().forEach(function (p) {
      t += p.tipo === "arroz"
        ? "- " + p.nombre + ": " + p.cantidad + " raciones (" + euros(p.precio * p.cantidad) + ")\n"
        : "- " + p.cantidad + " x " + p.nombre + " (" + euros(p.precio * p.cantidad) + ")\n";
    });
    var env = envioDe(d.cp);
    t += "\nPlatos: " + euros(total()) + "\nEnvío: " + precioEnvio(env) + "\nTotal (IVA incluido): " + euros(total() + sumaEnvio(env)) + (env === "?" ? " + envío" : "") + "\n\n";
    t += "Día: " + fechaBonita(d.fecha) + "\nHora: " + d.hora + "\n";
    t += "Dirección: " + d.direccion + ", " + d.cp + (d.cp === "28109" ? " La Moraleja (Alcobendas)" : " Madrid") + "\n";
    t += "Nombre: " + d.nombre + "\nTeléfono: " + d.telefono + "\n";
    if (d.email) t += "Email: " + d.email + "\n";
    if (d.notas) t += "Comentarios: " + d.notas + "\n";
    t += "\nPago al recibir el pedido.";
    return t;
  }
  function asunto() { var d = datos(); return "Pedido Zarroz · " + fechaBonita(d.fecha) + " · " + d.nombre; }
  function confirmar(html) { okEl.innerHTML = html; okEl.hidden = false; okEl.scrollIntoView({ block: "nearest" }); }
  // Qué pasa después de enviar: se dice siempre igual, sea por WhatsApp, email o copiado
  function despues() {
    return "<p>Te confirmamos el pedido " + esc(C.confirmacion || "lo antes posible") + "." +
      (C.telefono ? " Si no te llega nuestra respuesta, llámanos al " + esc(C.telefono) + "." : "") + "</p>";
  }

  /* ---------- Envío por email con EmailJS ---------- */
  var enviando = false;
  function mayus(t) { return t ? t.charAt(0).toUpperCase() + t.slice(1) : t; }
  function referencia() {
    var letras = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", r = "";
    for (var i = 0; i < 4; i++) r += letras.charAt(Math.floor(Math.random() * letras.length));
    return "Z-" + r;
  }
  // Dirección de la web (sirve igual en zarroz-madrid.github.io y, tras el lanzamiento, en zarroz.com)
  function baseWeb() { return location.origin + location.pathname.replace(/[^\/]*$/, ""); }
  function lineasHtml() {
    var img = baseWeb() + "assets/img/email/";
    return lineas().map(function (p) {
      var det = p.tipo === "arroz" ? p.cantidad + " raciones · " + euros(p.precio) + " la ración"
        : p.cantidad + " × " + euros(p.precio) + (p.detalle ? " · " + p.detalle : "");
      return '<tr><td width="64" valign="middle" style="padding:14px 0;border-bottom:1px solid #e6dcc6">' +
        (p.icono ? '<img src="' + img + encodeURIComponent(p.icono) + '.png" width="52" height="52" alt="" style="display:block;border-radius:8px">' : "") + "</td>" +
        '<td valign="middle" style="padding:14px 12px;border-bottom:1px solid #e6dcc6;font-family:Arial,Helvetica,sans-serif">' +
        '<div style="font-weight:bold;font-size:16px;color:#362b29">' + esc(p.nombre) + "</div>" +
        '<div style="font-size:14px;color:#7a6c62">' + esc(det) + "</div></td>" +
        '<td align="right" valign="middle" style="padding:14px 0;border-bottom:1px solid #e6dcc6;white-space:nowrap;font-weight:bold;color:#362b29;font-family:Arial,Helvetica,sans-serif">' +
        euros(p.precio * p.cantidad) + "</td></tr>";
    }).join("");
  }
  function parametros(ref) {
    var d = datos(), env = envioDe(d.cp);
    return {
      ref: ref,
      nombre: d.nombre,
      email: d.email || "",
      telefono: d.telefono,
      telefono_wa: (function (t) { t = (t || "").replace(/\D/g, "").replace(/^00/, ""); return t.length === 9 ? "34" + t : t; })(d.telefono),
      dia: mayus(fechaBonita(d.fecha)),
      hora: d.hora,
      direccion: d.direccion,
      cp_ciudad: d.cp + (d.cp === "28109" ? " La Moraleja (Alcobendas)" : " Madrid"),
      novedades: d.novedades ? "Sí" : "No",
      notas: d.notas || "",
      notas_html: d.notas ? '<tr><td width="96" valign="top" style="padding:7px 0;font-size:12px;letter-spacing:1px;color:#9a8a7e;text-transform:uppercase;font-family:Arial,Helvetica,sans-serif">Notas</td><td style="padding:7px 0;font-size:15px;color:#362b29;font-family:Arial,Helvetica,sans-serif">' + esc(d.notas) + "</td></tr>" : "",
      subtotal: euros(total()),
      envio: precioEnvio(env),
      total: euros(total() + sumaEnvio(env)) + (env === "?" ? " + envío" : ""),
      lineas_html: lineasHtml(),
      pedido_texto: textoPedido(),
      recogida: C.recogidaPaellera || "",
      telefono_zarroz: C.telefono || "",
      whatsapp_zarroz: C.whatsapp || "",
      email_zarroz: C.email || "",
      web: baseWeb()
    };
  }
  function mandar(plantilla, params) {
    return fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ service_id: EJ.servicio, template_id: plantilla, user_id: EJ.publicKey, template_params: params })
    }).then(function (r) { if (!r.ok) throw new Error("EmailJS " + r.status); });
  }
  function botonesActivos(si) { $$(".pedido__acciones button", form).forEach(function (b) { b.disabled = !si; }); }
  function enviarPorEmail() {
    if (enviando) return;
    enviando = true;
    var ref = referencia(), params = parametros(ref), botonEmail = $('[data-canal="email"]'), textoBoton = botonEmail.textContent;
    botonesActivos(false);
    botonEmail.textContent = "Enviando…";
    okEl.hidden = true;
    mandar(EJ.plantillaZarroz, params).then(function () {
      var alCliente = params.email && EJ.plantillaCliente
        ? mandar(EJ.plantillaCliente, params).then(function () { return true; }, function () { return false; })
        : Promise.resolve(false);
      return alCliente.then(function (llegaCopia) {
        confirmar("<p><strong>¡Pedido enviado! Tu referencia es " + esc(ref) + ".</strong></p>" +
          (llegaCopia ? "<p>Te hemos mandado un email a " + esc(params.email) + " con el resumen. Si no lo ves, mira en la carpeta de spam o promociones.</p>" : "") +
          despues());
        enviado = true;
      });
    }).catch(function () {
      // Si EmailJS falla (sin conexión, límite del plan…), se ofrece el camino de siempre
      confirmar("<p><strong>No hemos podido enviar el pedido desde la web.</strong> Tus datos siguen aquí: envíalo por WhatsApp, " +
        '<a href="mailto:' + esc(C.email) + "?subject=" + encodeURIComponent(asunto()) + "&body=" + encodeURIComponent(textoPedido()) + '">ábrelo en tu correo</a>' +
        " o usa «Copiar el pedido»." + (C.telefono ? " También puedes llamarnos al " + esc(C.telefono) + "." : "") + "</p>");
    }).then(function () {
      enviando = false;
      // Tras un envío correcto, los botones quedan bloqueados hasta que se cambie algo (evita pedidos repetidos)
      botonesActivos(!enviado);
      botonEmail.textContent = enviado ? "Pedido enviado ✓" : textoBoton;
    });
  }
  var enviado = false;
  function desbloquear() {
    if (!enviado) return;
    enviado = false;
    botonesActivos(true);
    $('[data-canal="email"]').textContent = "Enviar por email";
  }
  form.addEventListener("input", desbloquear);
  document.addEventListener("click", function (ev) { if (ev.target.closest("[data-mas],[data-menos]")) desbloquear(); });

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    if (!validar(conEmailJS)) return;
    if (conEmailJS && window.fetch) { enviarPorEmail(); return; }
    window.location.href = "mailto:" + C.email + "?subject=" + encodeURIComponent(asunto()) + "&body=" + encodeURIComponent(textoPedido());
    confirmar("<p><strong>Se ha abierto tu correo con el pedido escrito.</strong> Revísalo y pulsa enviar.</p>" + despues() + "<p>Si no se ha abierto, usa «Copiar el pedido» y pégalo en un email a " + esc(C.email) + ".</p>");
  });

  $('[data-canal="whatsapp"]').addEventListener("click", function () {
    if (!validar()) return;
    window.open("https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(textoPedido()), "_blank", "noopener");
    confirmar("<p><strong>Te hemos abierto WhatsApp con el pedido escrito.</strong> Solo tienes que pulsar enviar.</p>" + despues());
  });

  $('[data-canal="copiar"]').addEventListener("click", function () {
    if (!validar()) return;
    var t = "Para: " + C.email + "\nAsunto: " + asunto() + "\n\n" + textoPedido();
    var hecho = function () { confirmar("<p><strong>Pedido copiado.</strong> Pégalo en un email a " + esc(C.email) + " y envíalo.</p>" + despues()); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(t).then(hecho, function () { mostrarTexto(t); });
    } else { mostrarTexto(t); }
  });
  function mostrarTexto(t) {
    confirmar('<p>Selecciona este texto, cópialo y envíalo a ' + esc(C.email) + ':</p><textarea readonly style="width:100%;min-height:200px;font:inherit;font-size:.9rem">' + esc(t) + "</textarea>");
  }

  pintar();

})();

/* Portada en ordenador: el agua de la Albufera en movimiento.
   Se añade cuando la página ya ha cargado y solo en pantallas grandes, para que el móvil vaya ligero. */
(function () {
  var portada = document.querySelector(".portada");
  if (!portada || !window.matchMedia) return;
  if (!window.matchMedia("(min-width: 760px) and (hover: hover)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  window.addEventListener("load", function () {
    var ns = "http://www.w3.org/2000/svg";
    var html = '<svg class="portada__agua" viewBox="0 0 1717 961" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<defs><filter id="agua-h" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.004 0.05" numOctaves="2" seed="4">' +
      '<animate attributeName="baseFrequency" dur="24s" values="0.004 0.05;0.005 0.056;0.004 0.05" repeatCount="indefinite"/></feTurbulence>' +
      '<feDisplacementMap in="SourceGraphic" scale="4" xChannelSelector="R" yChannelSelector="G"/></filter>' +
      '<linearGradient id="orilla-h" x1="0" y1="0" x2="0" y2="1"><stop offset="0.72" stop-color="#000"/><stop offset="0.77" stop-color="#fff"/></linearGradient>' +
      '<mask id="mascara-h"><rect width="1717" height="961" fill="url(#orilla-h)"/></mask></defs>' +
      '<g mask="url(#mascara-h)"><image href="assets/img/albufera-horizontal.webp" width="1717" height="961" filter="url(#agua-h)"/></g></svg>';
    var caja = document.createElement("div");
    caja.innerHTML = html;
    var svg = caja.firstChild;
    if (svg && svg.namespaceURI === ns) portada.insertBefore(svg, portada.querySelector(".contenedor"));
  });
})();
