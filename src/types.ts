export interface Materia {
  id: string;
  n: string; // nombre
  c: number; // creditos
  a: string; // area
  reqCurso?: string[];
  reqExamen?: string[];
  anualId?: string; // ID para agrupar partes de materias anuales
}

export interface Semestre {
  sem: number;
  materias: Materia[];
}

export interface SCPConfig {
  campos: string[];
  pesos: number[];
}

export type MateriaEstado = 0 | 1 | 2; // 0: nada, 1: cursada, 2: aprobada

export interface CustomOptativa {
  n?: string;
  c?: number;
}

export interface MissingPrereqDetail {
  subject: Materia;
  sem?: number;
  type: 'curso' | 'examen';
  rawStatus: MateriaEstado;
}

export interface SubjectConnectionItem {
  subject: Materia;
  sem?: number;
  type: 'curso' | 'examen';
  rawStatus: MateriaEstado;
}

export interface BlockedNoticeState {
  title: string;
  subtitle?: string;
  items: string[];
  missingDetails?: MissingPrereqDetail[];
  unmarkSubject?: Materia;
  approveExoneratedSubject?: Materia;
}

export interface UnmarkConfirmState {
  label: string;
  targetIds: string[];
  affected: Materia[];
}

export interface OptativaEditState {
  base: Materia;
  nombre: string;
  creditos: string;
  error: string | null;
}
