// Comportamiento de la página

const datos = window.ECLYVOR ?? {};
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const prefiereReducido = matchMedia("(prefers-reduced-motion: reduce)").matches;

function ariaActivo(elemento, atributo, activo) {
  if (activo) elemento.setAttribute(atributo, "true");
  else elemento.removeAttribute(atributo);
}

function crear(etiqueta, clase, texto) {
  const elemento = document.createElement(etiqueta);
  if (clase) elemento.className = clase;
  if (texto) elemento.textContent = texto;
  return elemento;
}

// Luz morada interactiva vinculada al puntero (estilo eclipse / Antigravity)

const luzEclipse = $("[data-luz-eclipse]");
const punteroFino = matchMedia("(hover: hover) and (pointer: fine)").matches;

if (luzEclipse && punteroFino && !prefiereReducido) {
  let objetivoX = window.innerWidth * 0.65;
  let objetivoY = window.innerHeight * 0.25;
  let actualX = objetivoX;
  let actualY = objetivoY;
  let rafId = null;

  function animarLuz() {
    actualX += (objetivoX - actualX) * 0.12;
    actualY += (objetivoY - actualY) * 0.12;
    luzEclipse.style.setProperty("--raton-x", `${actualX.toFixed(1)}px`);
    luzEclipse.style.setProperty("--raton-y", `${actualY.toFixed(1)}px`);

    if (Math.abs(objetivoX - actualX) > 0.4 || Math.abs(objetivoY - actualY) > 0.4) {
      rafId = requestAnimationFrame(animarLuz);
    } else {
      rafId = null;
    }
  }

  document.addEventListener(
    "pointermove",
    (evento) => {
      if (evento.pointerType && evento.pointerType !== "mouse") return;
      luzEclipse.classList.add("activa");
      objetivoX = evento.clientX;
      objetivoY = evento.clientY;
      if (!rafId) rafId = requestAnimationFrame(animarLuz);
    },
    { passive: true }
  );

  document.addEventListener("pointerleave", () => {
    luzEclipse.classList.remove("activa");
  });
}

// Menú móvil

const cabecera = $("[data-cabecera]");
const botonMenu = $("[data-boton-menu]");

function abrirMenu(abrir) {
  cabecera.classList.toggle("abierta", abrir);
  botonMenu.setAttribute("aria-expanded", abrir);
  botonMenu.setAttribute("aria-label", abrir ? "Cerrar menú" : "Abrir menú");
}

botonMenu.addEventListener("click", () => {
  abrirMenu(!cabecera.classList.contains("abierta"));
});

$("[data-menu]").addEventListener("click", (evento) => {
  if (evento.target.closest("a")) abrirMenu(false);
});

document.addEventListener("click", (evento) => {
  if (!cabecera.contains(evento.target)) abrirMenu(false);
});

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && cabecera.classList.contains("abierta")) {
    abrirMenu(false);
    botonMenu.focus();
  }
});

matchMedia("(min-width: 820px)").addEventListener("change", () => abrirMenu(false));

// La cabecera toma fondo en cuanto se deja atrás la parte superior

new IntersectionObserver(([entrada]) => {
  cabecera.classList.toggle("con-fondo", !entrada.isIntersecting);
}).observe($("[data-marcador]"));

// Marca en el menú la sección visible

const enlacesMenu = $$(".menu-lista a");
const enlacePorSeccion = new Map(
  enlacesMenu.map((enlace) => [enlace.hash.slice(1), enlace])
);

function marcarActual(actual) {
  for (const enlace of enlacesMenu) {
    enlace.classList.toggle("actual", enlace === actual);
    ariaActivo(enlace, "aria-current", enlace === actual);
  }
}

const vigiaSecciones = new IntersectionObserver((entradas) => {
  for (const entrada of entradas) {
    if (entrada.isIntersecting) marcarActual(enlacePorSeccion.get(entrada.target.id));
  }
}, { rootMargin: "-45% 0px -45% 0px" });

for (const seccion of $$("main > section")) vigiaSecciones.observe(seccion);

// WhatsApp utilidades (solo en la sección de Contacto)

const contacto = datos.contacto ?? {};
const numero = String(contacto.whatsapp ?? "").replace(/\D/g, "");

const enlaceWhatsApp = (mensaje) =>
  `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;

function configurarEnlaceWhatsApp(enlace) {
  if (!enlace) return;
  if (numero) {
    enlace.href = enlaceWhatsApp(contacto.mensaje);
    enlace.target = "_blank";
    enlace.rel = "noopener noreferrer";
  } else {
    const aviso = $("[data-aviso-whatsapp]");
    if (aviso) {
      aviso.hidden = false;
      enlace.setAttribute("aria-describedby", aviso.id);
    }
    enlace.setAttribute("aria-disabled", "true");
  }
}

for (const enlace of $$("[data-whatsapp]")) {
  configurarEnlaceWhatsApp(enlace);
}

// Experiencia principal: Selector de reto

const RETOS = {
  clientes: {
    etiqueta: "Contenido publicitario + Landing",
    enfoque: "Enfoque: captar atención y convertir visitas",
    titulo: "Haz que te descubran con piezas que detienen el scroll",
    descripcion:
      "Creamos imágenes y videos publicitarios adaptados a tu marca para tus anuncios y redes, conectados a una página clara donde el visitante entiende tu oferta y te escribe por WhatsApp en un toque.",
    escenaNombre: "Recorrido sugerido",
    escenaMeta: "Anuncio → Página → WhatsApp",
    pasos: [
      {
        titulo: "Pieza visual con identidad propia",
        detalle: "Una imagen o video corto muestra tu producto o servicio sin verse genérico.",
        destacado: false
      },
      {
        titulo: "Llegada a una página enfocada en un objetivo",
        detalle: "El cliente ve qué ofreces, resuelve sus dudas básicas y da el siguiente paso.",
        destacado: true
      },
      {
        titulo: "Conversación directa en tu WhatsApp",
        detalle: "Recibes un mensaje claro con lo que la persona necesita.",
        destacado: false
      }
    ]
  },
  imagen: {
    etiqueta: "Sitio web o landing page",
    enfoque: "Enfoque: confianza y claridad desde el celular",
    titulo: "Proyecta el nivel real de tu negocio desde la primera visita",
    descripcion:
      "Diseñamos una web ordenada, rápida y fácil de leer en cualquier pantalla, para que tus clientes entiendan tu valor en segundos en lugar de perderse entre enlaces o perfiles sueltos.",
    escenaNombre: "Transformación de presencia",
    escenaMeta: "Orden → Confianza → Contacto",
    pasos: [
      {
        titulo: "Propuesta clara arriba de todo",
        detalle: "Quien entra sabe de inmediato qué haces, para quién y cómo empezar.",
        destacado: false
      },
      {
        titulo: "Diseño alineado con tu marca",
        detalle: "Colores, estructura y ejemplos visuales que respaldan la calidad de tu trabajo.",
        destacado: true
      },
      {
        titulo: "Acceso rápido desde el teléfono",
        detalle: "Botones cómodos para escribirte o consultar sin llenar formularios eternos.",
        destacado: false
      }
    ]
  },
  tiempo: {
    etiqueta: "Automatizaciones",
    enfoque: "Enfoque: eliminar pasos manuales",
    titulo: "Deja de copiar datos de un sitio a otro todos los días",
    descripcion:
      "Conectamos formularios, hojas de cálculo y notificaciones para que cada solicitud o pedido quede registrado solo y recibas un aviso oportuno sin intervención manual.",
    escenaNombre: "Flujo sin intervención manual",
    escenaMeta: "Registro → Orden → Aviso",
    pasos: [
      {
        titulo: "El cliente envía su solicitud desde tu web",
        detalle: "Un formulario sencillo recoge nombre, pedido o consulta en segundos.",
        destacado: false
      },
      {
        titulo: "Se organiza automáticamente en tu hoja o panel",
        detalle: "Sin copiar ni pegar entre chats, correos y archivos sueltos.",
        destacado: true
      },
      {
        titulo: "Recibes un aviso listo para responder",
        detalle: "Atiendes a tiempo con toda la información ya ordenada.",
        destacado: false
      }
    ]
  }
};

const botonesReto = $$("[data-reto-id]");
const visorReto = $("[data-reto-visor]");

function seleccionarReto(id, enfocarVisor = false) {
  const info = RETOS[id];
  if (!info || !visorReto) return;

  for (const boton of botonesReto) {
    const activo = boton.dataset.retoId === id;
    boton.setAttribute("aria-selected", String(activo));
    if (activo) visorReto.setAttribute("aria-labelledby", boton.id);
  }

  $("[data-reto-solucion-tag]").textContent = info.etiqueta;
  $("[data-reto-enfoque]").textContent = info.enfoque;
  $("[data-reto-visor-titulo]").textContent = info.titulo;
  $("[data-reto-visor-desc]").textContent = info.descripcion;
  $("[data-reto-escena-nombre]").textContent = info.escenaNombre;
  $("[data-reto-escena-meta]").textContent = info.escenaMeta;

  const contenedorPasos = $("[data-reto-escena-pasos]");
  contenedorPasos.replaceChildren(
    ...info.pasos.map((paso, indice) => {
      const item = crear(
        "div",
        `reto-escena-item${paso.destacado ? " reto-escena-item--destacado" : ""}`
      );
      const punto = crear("span", "reto-escena-punto", String(indice + 1));
      punto.setAttribute("aria-hidden", "true");

      const cuerpo = crear("div");
      cuerpo.append(crear("strong", "", paso.titulo), crear("span", "", paso.detalle));

      item.append(punto, cuerpo);
      return item;
    })
  );

  visorReto.classList.remove("cambiando");
  void visorReto.offsetWidth;
  visorReto.classList.add("cambiando");

  if (enfocarVisor) visorReto.focus({ preventScroll: true });
}

for (const boton of botonesReto) {
  boton.addEventListener("click", () => seleccionarReto(boton.dataset.retoId));

  boton.addEventListener("keydown", (evento) => {
    const idx = botonesReto.indexOf(boton);
    let siguiente = -1;

    if (evento.key === "ArrowDown" || evento.key === "ArrowRight") {
      siguiente = (idx + 1) % botonesReto.length;
    } else if (evento.key === "ArrowUp" || evento.key === "ArrowLeft") {
      siguiente = (idx - 1 + botonesReto.length) % botonesReto.length;
    } else if (evento.key === "Home") {
      siguiente = 0;
    } else if (evento.key === "End") {
      siguiente = botonesReto.length - 1;
    }

    if (siguiente >= 0) {
      evento.preventDefault();
      botonesReto[siguiente].focus();
      seleccionarReto(botonesReto[siguiente].dataset.retoId);
    }
  });
}

// Demostraciones por categoría

function tarjetaProyecto(proyecto) {
  const tarjeta = crear("article", "tarjeta tarjeta-proyecto");

  const meta = crear("div", "tarjeta-meta");
  const claseEstado =
    proyecto.tipo === "real" ? "etiqueta etiqueta-real" : "etiqueta etiqueta-provisional";
  meta.append(crear("span", claseEstado, proyecto.estado));

  if (proyecto.categoria) {
    meta.append(crear("span", "etiqueta", proyecto.categoria));
  }

  const tecnologias = crear("ul", "tecnologias");
  tecnologias.setAttribute("aria-label", "Características");
  for (const nombre of proyecto.tecnologias ?? []) tecnologias.append(crear("li", "", nombre));

  let enlace;
  if (proyecto.enlace) {
    enlace = crear("a", "tarjeta-enlace", "Ver demostración →");
    enlace.href = proyecto.enlace;
    enlace.target = "_blank";
    enlace.rel = "noopener noreferrer";
    enlace.setAttribute("aria-label", `Ver ${proyecto.titulo} (se abre en otra pestaña)`);
  } else {
    enlace = crear(
      "p",
      "tarjeta-enlace pendiente",
      proyecto.tipo === "proximo" ? "Disponible próximamente" : "Enlace disponible pronto"
    );
  }

  tarjeta.append(
    meta,
    crear("h3", "tarjeta-titulo", proyecto.titulo),
    crear("p", "", proyecto.descripcion),
    tecnologias,
    enlace
  );
  return tarjeta;
}

const proyectos = datos.proyectos ?? [];
const contenedorProyectos = $("[data-proyectos]");
const botonesFiltro = $$("[data-filtro]");

function renderizarProyectos(categoria = "Todas") {
  const filtrados =
    categoria === "Todas"
      ? proyectos
      : proyectos.filter((p) => p.categoria === categoria);

  contenedorProyectos.replaceChildren(
    ...(filtrados.length
      ? filtrados.map(tarjetaProyecto)
      : [crear("p", "suave", "Aún no hay demostraciones publicadas en esta categoría.")])
  );
}

for (const boton of botonesFiltro) {
  boton.addEventListener("click", () => {
    const filtro = boton.dataset.filtro;
    for (const b of botonesFiltro) {
      b.setAttribute("aria-pressed", String(b === boton));
    }
    renderizarProyectos(filtro);
  });
}

renderizarProyectos("Todas");

// Proceso: Carrusel automático a velocidad prudente (2.5s) con control manual

const carrusel = $("[data-carrusel]");
const carruselVentana = $("[data-carrusel-ventana]");
const carruselPista = $("[data-carrusel-pista]");
const carruselSlides = $$("[data-carrusel-slide]");
const carruselDots = $$("[data-carrusel-ir]");
const btnPrev = $("[data-carrusel-prev]");
const btnNext = $("[data-carrusel-next]");
const barraProgreso = $("[data-carrusel-progreso]");

let etapaActual = 0;
let autoTimer = null;
let carruselPausado = false;

function actualizarCarrusel(indice, desplazar = true) {
  if (!carruselVentana || !carruselPista || !carruselSlides.length) return;
  etapaActual = ((indice % carruselSlides.length) + carruselSlides.length) % carruselSlides.length;

  for (let i = 0; i < carruselSlides.length; i++) {
    const activo = i === etapaActual;
    carruselSlides[i].dataset.activo = String(activo);
    if (carruselDots[i]) carruselDots[i].setAttribute("aria-selected", String(activo));
  }

  if (barraProgreso) {
    barraProgreso.style.width = `${((etapaActual + 1) / carruselSlides.length) * 100}%`;
  }

  if (btnPrev) btnPrev.disabled = false;
  if (btnNext) btnNext.disabled = false;

  if (desplazar) {
    const slide = carruselSlides[etapaActual];
    const destino = Math.max(0, slide.offsetLeft - carruselPista.offsetLeft);
    carruselVentana.scrollTo({
      left: destino,
      behavior: prefiereReducido ? "auto" : "smooth"
    });
  }
}

function detenerAutoCarrusel() {
  if (autoTimer) {
    clearInterval(autoTimer);
    autoTimer = null;
  }
}

function iniciarAutoCarrusel() {
  detenerAutoCarrusel();
  if (prefiereReducido || carruselPausado || document.hidden) return;
  autoTimer = setInterval(() => {
    actualizarCarrusel(etapaActual + 1);
  }, 2500);
}

if (carrusel && carruselVentana && carruselPista && carruselSlides.length) {
  actualizarCarrusel(0, false);
  iniciarAutoCarrusel();

  btnPrev?.addEventListener("click", () => {
    actualizarCarrusel(etapaActual - 1);
    iniciarAutoCarrusel();
  });

  btnNext?.addEventListener("click", () => {
    actualizarCarrusel(etapaActual + 1);
    iniciarAutoCarrusel();
  });

  for (const dot of carruselDots) {
    dot.addEventListener("click", () => {
      actualizarCarrusel(Number(dot.dataset.carruselIr));
      iniciarAutoCarrusel();
    });

    dot.addEventListener("keydown", (evento) => {
      if (evento.key === "ArrowRight") {
        evento.preventDefault();
        const sig = (etapaActual + 1) % carruselSlides.length;
        carruselDots[sig].focus();
        actualizarCarrusel(sig);
        iniciarAutoCarrusel();
      } else if (evento.key === "ArrowLeft") {
        evento.preventDefault();
        const ant = (etapaActual - 1 + carruselSlides.length) % carruselSlides.length;
        carruselDots[ant].focus();
        actualizarCarrusel(ant);
        iniciarAutoCarrusel();
      }
    });
  }

  carrusel.addEventListener("focusin", () => {
    carruselPausado = true;
    detenerAutoCarrusel();
  });

  carrusel.addEventListener("focusout", (evento) => {
    if (!carrusel.contains(evento.relatedTarget)) {
      carruselPausado = false;
      iniciarAutoCarrusel();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) detenerAutoCarrusel();
    else iniciarAutoCarrusel();
  });

  // Sincroniza al deslizar con el dedo en móvil
  let scrollTimer;
  carruselVentana.addEventListener(
    "scroll",
    () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const scrollLeft = carruselVentana.scrollLeft;
        let masCercano = 0;
        let menorDist = Infinity;
        for (let i = 0; i < carruselSlides.length; i++) {
          const dist = Math.abs((carruselSlides[i].offsetLeft - carruselPista.offsetLeft) - scrollLeft);
          if (dist < menorDist) {
            menorDist = dist;
            masCercano = i;
          }
        }
        if (masCercano !== etapaActual) actualizarCarrusel(masCercano, false);
      }, 120);
    },
    { passive: true }
  );
}

// Formulario: compone el mensaje y lo abre en WhatsApp. No se guarda ni se envía nada.

const formulario = $("[data-formulario]");

function marcarInvalido(campo) {
  ariaActivo(campo, "aria-invalid", !campo.validity.valid);
}

formulario.addEventListener("focusout", (evento) => {
  if (evento.target.required) marcarInvalido(evento.target);
});

formulario.addEventListener("invalid", (evento) => marcarInvalido(evento.target), true);

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  if (!numero) return;

  const { nombre, negocio, servicio, detalle } = Object.fromEntries(new FormData(formulario));
  const mensaje = [
    `Hola, ECLYVOR. Soy ${nombre.trim()}${negocio.trim() ? ` (${negocio.trim()})` : ""}.`,
    `Me interesa: ${servicio}.`,
    detalle.trim()
  ].join("\n");

  window.open(enlaceWhatsApp(mensaje), "_blank", "noopener,noreferrer");
});

// Correo y redes

if (contacto.correo) {
  const correo = $("[data-correo]");
  correo.href = `mailto:${contacto.correo}`;
  correo.textContent = contacto.correo;
  correo.closest("[hidden]").hidden = false;
}

for (const red of datos.redes ?? []) {
  const enlace = crear("a", "", red.nombre);
  enlace.href = red.enlace;
  enlace.target = "_blank";
  enlace.rel = "noopener noreferrer";
  const item = crear("li");
  item.append(enlace);
  $("[data-redes]").append(item);
}

$("[data-anio]").textContent = new Date().getFullYear();

// Aparición sutil al hacer scroll

const bloquesAparecer = $$(".aparecer");

if (prefiereReducido || !("IntersectionObserver" in window)) {
  for (const el of bloquesAparecer) el.classList.add("visible");
} else {
  const vigiaAparecer = new IntersectionObserver(
    (entradas, observador) => {
      for (const entrada of entradas) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          observador.unobserve(entrada.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  for (const el of bloquesAparecer) vigiaAparecer.observe(el);
}
