// Datos editables de la web. Cambia aquí el contacto y los proyectos sin tocar el HTML.
// `tipo`: "real" (proyecto real), "demo" (concepto ilustrativo) o "proximo" (en preparación).

window.ECLYVOR = {
  contacto: {
    // Formato internacional, solo dígitos: prefijo del país + número, sin "+" ni espacios.
    // Ejemplo para Colombia: "573001234567". Si se deja vacío, el botón aparece desactivado.
    whatsapp: "573001002399",
    mensaje: "Hola, ECLYVOR. Me gustaría hablar sobre una solución digital para mi negocio.",
    // Opcional. Vacío = no se muestra.
    correo: ""
  },

  // Se muestran en el pie
  redes: [
    {
      nombre: "GitHub",
      enlace: "https://github.com/Alejo962"
    },
    {
      nombre: "Facebook",
      enlace: "https://www.facebook.com/profile.php?id=61594677965976"
    },
    {
      nombre: "Instagram",
      enlace: "https://www.instagram.com/eclyvor4"
    }
  ],

  // enlace: null mientras no haya URL pública.
  proyectos: [
    {
      titulo: "Sitio web de ECLYVOR",
      descripcion: "Esta misma landing page: diseñada sin dependencias pesadas para cargar rápido en móvil y explicar soluciones con claridad.",
      categoria: "Web",
      tecnologias: ["HTML", "CSS", "JavaScript"],
      estado: "Proyecto real",
      tipo: "real",
      enlace: null,
      provisional: false
    },
    {
      titulo: "Landing de reservas con aviso automático",
      descripcion: "Concepto funcional de página de reservas que registra cada solicitud en una hoja de cálculo y envía un aviso al instante.",
      categoria: "Automatización",
      tecnologias: ["Landing page", "Automatización"],
      estado: "Demo conceptual",
      tipo: "demo",
      enlace: null,
      provisional: true
    },
    {
      titulo: "Pieza publicitaria para lanzamiento local",
      descripcion: "Ejemplo de creatividad visual e imagen de campaña adaptada a redes sociales para captar atención desde el primer segundo.",
      categoria: "Contenido",
      tecnologias: ["Imagen publicitaria", "Identidad visual"],
      estado: "Demo conceptual",
      tipo: "demo",
      enlace: null,
      provisional: true
    },
    {
      titulo: "Asistente de preguntas frecuentes",
      descripcion: "Prototipo exploratorio para responder consultas habituales de clientes y derivar casos complejos a WhatsApp.",
      categoria: "Próximamente",
      tecnologias: ["Agente IA", "En preparación"],
      estado: "En preparación",
      tipo: "proximo",
      enlace: null,
      provisional: true
    }
  ]
};
