export interface ServicioFormato {
  id: string;
  titulo: string;
  tipoFormulario: string;
  resumen: string;
  idealPara: string;
  alcance: string[];
}

export const SERVICIOS_FORMATOS: ServicioFormato[] = [
  {
    id: "scroll-driven",
    titulo: "Sitios Scroll-Driven Inmersivos",
    tipoFormulario: "Sitio Scroll-Driven Inmersivo",
    resumen:
      "Experiencias cinematográficas controladas por el desplazamiento del usuario, con secuencias duales 16:9 para monitor y 9:16 para celular.",
    idealPara:
      "Marcas insignia, estudios creativos y lanzamientos que buscan diferenciación visual inmediata.",
    alcance: [
      "Dirección de arte y storyboard narrativo por escenas",
      "Producción de secuencias WebP y micro-loops sin corte",
      "Ingeniería en Canvas optimizada para escritorio y móvil",
      "Subpáginas editoriales y conversión directa",
    ],
  },
  {
    id: "landings-high-ticket",
    titulo: "Landings High-Ticket",
    tipoFormulario: "Landing High-Ticket",
    resumen:
      "Páginas de aterrizaje de alta claridad comercial diseñadas para presentar ofertas de alto valor con jerarquía editorial y ritmo preciso.",
    idealPara:
      "Servicios profesionales, consultoras, desarrollos premium y productos de ticket elevado.",
    alcance: [
      "Arquitectura de mensaje orientada a conversión",
      "Diseño a medida sin plantillas genéricas",
      "Formularios blindados contra spam con validación real",
      "Velocidad de carga instantánea y tarjeta Open Graph",
    ],
  },
  {
    id: "corporativos-multipagina",
    titulo: "Sitios Corporativos Multipágina",
    tipoFormulario: "Sitio Corporativo Multipágina",
    resumen:
      "Plataformas institucionales completas con navegación ágil, cabeceras fotográficas dedicadas y estructura preparada para crecer.",
    idealPara:
      "Empresas, despachos, firmas de arquitectura y organizaciones con múltiples líneas de servicio.",
    alcance: [
      "Sistema de diseño coherente en todas las rutas",
      "Cabeceras visuales a medida para escritorio y celular",
      "SEO técnico, metadatos enriquecidos y accesibilidad",
      "Cumplimiento base de privacidad y cabeceras de seguridad",
    ],
  },
  {
    id: "tiendas-online-hibridas",
    titulo: "Tiendas Online Híbridas",
    tipoFormulario: "Tienda Online Híbrida",
    resumen:
      "Comercio electrónico que combina narrativa de marca en portada con un catálogo ágil, limpio y sin fricción al momento de comprar.",
    idealPara:
      "Marcas de moda, objetos de diseño, cosmética, gastronomía de autor y ediciones limitadas.",
    alcance: [
      "Portada editorial de alto impacto conectada al catálogo",
      "Fichas de producto rápidas, legibles y responsivas",
      "Integración de carrito, inventario y pasarelas de pago",
      "Flujo de compra optimizado para tráfico móvil",
    ],
  },
  {
    id: "portafolios-de-autor",
    titulo: "Portafolios de Autor",
    tipoFormulario: "Portafolio de Autor",
    resumen:
      "Escaparates digitales construidos alrededor de tu obra, donde la interfaz se retira para que cada pieza respire con nitidez fotográfica.",
    idealPara:
      "Directores creativos, fotógrafos, arquitectos, cineastas, diseñadores industriales y artistas.",
    alcance: [
      "Curaduría visual y retículas adaptadas al material",
      "Galerías de alto rendimiento sin pérdida de nitidez",
      "Estructura modular para publicar nuevos casos fácilmente",
      "Contacto directo y presentación lista para clientes globales",
    ],
  },
  {
    id: "eventos-y-lanzamientos",
    titulo: "Eventos y Lanzamientos",
    tipoFormulario: "Evento o Lanzamiento",
    resumen:
      "Micrositios memorables creados para presentar un producto, festival, exhibición o conferencia con agenda clara y registro sin fricciones.",
    idealPara:
      "Lanzamientos de colección, conferencias, festivales culturales y campañas por temporada.",
    alcance: [
      "Identidad visual dedicada para la campaña o edición",
      "Presentación de programa, ponentes o piezas clave",
      "Registro de asistentes o lista de espera validada",
      "Tarjeta optimizada para compartir en WhatsApp y redes",
    ],
  },
];
