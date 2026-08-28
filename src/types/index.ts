export type RutaType = "explorador" | "creador" | "innovador";

export type DimensionType = "lenguaje" | "decisiones" | "creacion" | "trabajo" | "sociedad";

export interface Actividad {
  id: string;
  ruta: RutaType;
  dimension: DimensionType;
  titulo: string;
  tiempoEstimado: string;
  herramientas: string[];
  detonante: string;
  pasos: string[];
  miniProducto: string;
  checklist: string[];
  planB: string;
}

export interface ProgresoActividad {
  pasosCompletados: boolean[]; // Array of booleans corresponding to pasos
  checklistCompletado: boolean[]; // Array of 4 booleans corresponding to checklist criteria
  respuestasReflexion: { [key: string]: string }; // Dictionary of responses for reflexion inputs
  completada: boolean;
}

export interface ProgresoUsuario {
  [actividadId: string]: ProgresoActividad;
}
