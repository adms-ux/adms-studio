export interface ServicioFormato {
  id: string;
  titulo: string;
  tipoFormulario: string;
  resumen: string;
  idealPara: string;
  beneficios: string[];
}

export const SERVICIOS_FORMATOS: ServicioFormato[] = [
  {
    id: "paginas-web-inmersivas",
    titulo: "Páginas Web Inmersivas",
    tipoFormulario: "Página Web Inmersiva",
    resumen:
      "Sitios con identidad visual propia y recorridos interactivos que atrapan la atención desde el primer segundo y hacen que tu marca se recuerde.",
    idealPara:
      "Marcas, estudios creativos y negocios que buscan destacar muy por encima de la competencia.",
    beneficios: [
      "Diseño original creado desde cero para tu marca",
      "Experiencia fluida adaptada a celular y computadora",
      "Narrativa visual clara que guía al visitante a contactarte",
      "Carga ágil y presentación impecable al compartir en WhatsApp",
    ],
  },
  {
    id: "sitios-para-negocios",
    titulo: "Sitios para Negocios",
    tipoFormulario: "Sitio para Negocio",
    resumen:
      "Páginas completas y claras que explican qué ofreces, transmiten confianza inmediata y convierten visitas en solicitudes reales de clientes.",
    idealPara:
      "Empresas, consultorios, despachos, restaurantes, hoteles y prestadores de servicios.",
    beneficios: [
      "Secciones claras para servicios, trayectoria y contacto directo",
      "Mensajes directos para que el cliente entienda tu valor rápido",
      "Formulario confiable directo a tu correo electrónico",
      "Aviso de privacidad incluido y listo para operar",
    ],
  },
  {
    id: "tiendas-online",
    titulo: "Tiendas Online",
    tipoFormulario: "Tienda Online",
    resumen:
      "Espacios pensados para mostrar tus productos con estética cuidada y facilitar que tus clientes compren desde su celular sin pasos confusos.",
    idealPara:
      "Marcas de ropa, accesorios, cosmética, artículos de diseño, alimentos y catálogos en crecimiento.",
    beneficios: [
      "Portada atractiva conectada a un catálogo ordenado y fácil de explorar",
      "Fichas de producto claras con fotografías nítidas",
      "Proceso de compra simple pensado para visitas desde teléfono",
      "Base preparada para crecer con nuevas colecciones",
    ],
  },
  {
    id: "portafolios-profesionales",
    titulo: "Portafolios Profesionales",
    tipoFormulario: "Portafolio Profesional",
    resumen:
      "Un escaparate sobrio y elegante donde tu trabajo es el protagonista, pensado para presentar tu trayectoria a clientes y marcas con nivel.",
    idealPara:
      "Arquitectos, fotógrafos, diseñadores, artistas, cineastas y consultores independientes.",
    beneficios: [
      "Presentación limpia que resalta tus piezas sin distracciones",
      "Galerías rápidas que se ven nítidas en cualquier pantalla",
      "Estructura fácil de actualizar con cada proyecto nuevo",
      "Contacto inmediato para recibir propuestas y colaboraciones",
    ],
  },
  {
    id: "eventos-y-lanzamientos",
    titulo: "Páginas para Eventos y Lanzamientos",
    tipoFormulario: "Evento o Lanzamiento",
    resumen:
      "Páginas creadas para presentar un estreno, conferencia, festival o campaña especial con toda la información clave y registro sin fricciones.",
    idealPara:
      "Lanzamientos de marca, conferencias, exposiciones, festivales y eventos privados o culturales.",
    beneficios: [
      "Identidad visual dedicada exclusivamente a la fecha o campaña",
      "Programa, horarios, sede y detalles organizados con claridad",
      "Formulario de registro, confirmación o lista de espera",
      "Enlace atractivo y listo para difundir en redes y mensajería",
    ],
  },
  {
    id: "rediseno-completo",
    titulo: "Rediseño Completo",
    tipoFormulario: "Rediseño Completo",
    resumen:
      "Transformamos una página web antigua, lenta o confusa en una presencia moderna, rápida en celular y alineada al nivel actual de tu negocio.",
    idealPara:
      "Negocios que ya tienen sitio web, pero sienten que ya no representa la calidad de lo que venden.",
    beneficios: [
      "Nueva dirección visual más limpia, actual y coherente",
      "Reorganización de textos y botones para generar más contactos",
      "Mejora notable en velocidad y lectura desde teléfonos",
      "Transición ordenada sin perder tu presencia en línea",
    ],
  },
];
