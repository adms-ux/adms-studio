export interface ProyectoItem {
  id: string;
  titulo: string;
  categoria: string;
  anio: string;
  resumen: string;
  imagenDesktop: string;
  imagenMobile: string;
  imagenAlt: string;
  enlace?: string;
}

/**
 * Arreglo listo para agregar proyectos reales publicados por ADMS Studio.
 * Al incorporar elementos aqui, se mostraran automaticamente en /proyectos.
 */
export const proyectos: ProyectoItem[] = [];
