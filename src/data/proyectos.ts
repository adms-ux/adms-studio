export interface ProyectoItem {
  id: string;
  estado: "laboratorio" | "publicado";
  categoria: string;
  titulo: string;
  descripcion: string;
  enfoqueTecnico: string[];
  imagenDesktop: string;
  imagenMobile: string;
  imagenAlt: string;
  tipoSugerido: string;
}

export const PROYECTOS_DATA: ProyectoItem[] = [
  {
    id: "lab-scroll-canvas",
    estado: "laboratorio",
    categoria: "Demostrador de formato",
    titulo: "Cine Interactivo Dual 16:9 y 9:16",
    descripcion:
      "Arquitectura scroll-driven sobre un único canvas WebP continuo con micro-loops boomerang y encuadre independiente para monitor y celular, sin recortes ni saltos al desplazar.",
    enfoqueTecnico: [
      "Secuencia concatenada de fotogramas WebP con precarga progresiva",
      "Posicionamiento sticky nativo compatible con Chrome Android e iOS",
      "Degradación adaptativa para movimiento reducido y ahorro de datos",
    ],
    imagenDesktop: "/media/desktop/keyframe-02.webp",
    imagenMobile: "/media/mobile/keyframe-02.webp",
    imagenAlt: "Demostrador visual de recorrido scroll-driven sobre cielo estrellado",
    tipoSugerido: "Sitio Scroll-Driven Inmersivo",
  },
  {
    id: "lab-sistema-multipagina",
    estado: "laboratorio",
    categoria: "Demostrador de formato",
    titulo: "Editorial Multipágina High-Ticket",
    descripcion:
      "Sistema híbrido que une una portada atmosférica en Azul Medianoche con subpáginas de lectura limpia sobre Blanco Editorial, diseñado para presentar servicios con máxima claridad comercial.",
    enfoqueTecnico: [
      "Cabeceras fotográficas dedicadas por ruta en relación 16:9 y 9:16",
      "Jerarquía tipográfica combinando Instrument Serif y Plus Jakarta Sans",
      "Contraste verificado y carga instantánea sin pantallas bloqueantes",
    ],
    imagenDesktop: "/media/desktop/subpage-proyectos.webp",
    imagenMobile: "/media/mobile/subpage-proyectos.webp",
    imagenAlt: "Galería arquitectónica de tres portales bajo cielo azul estrellado",
    tipoSugerido: "Sitio Corporativo Multipágina",
  },
  {
    id: "lab-conversion-blindada",
    estado: "laboratorio",
    categoria: "Demostrador de formato",
    titulo: "Flujo Comercial y Cotización Blindada",
    descripcion:
      "Arquitectura de captación directa pensada para estudios y marcas de servicios: alterna entre cotización rápida y brief ampliado con validación real de dominio y cumplimiento normativo.",
    enfoqueTecnico: [
      "Validación estricta en servidor con verificación DNS MX",
      "Protección antispam con honeypot y límite de solicitudes por IP",
      "Aviso de privacidad integrado sin rastreadores invasivos",
    ],
    imagenDesktop: "/media/desktop/subpage-cotizar.webp",
    imagenMobile: "/media/mobile/subpage-cotizar.webp",
    imagenAlt: "Consola retro-futurista blanca y oro sobre pedestal de travertino",
    tipoSugerido: "Landing High-Ticket",
  },
];
