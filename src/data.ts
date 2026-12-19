import { Semestre, SCPConfig } from './types';

export interface DepartamentoUTEC {
  id: 'ti' | 'mlb' | 'alimentos' | 'innovacion' | 'ambiental';
  nombre: string;
  nombreCorto: string;
  color: string;
  rgb: string;
  cmyk: string;
  isotipoTipo: 'circulo_departamento';
}

/**
 * Departamentos académicos oficiales según el Manual de Identidad Visual UTEC v2.1 (Sección A.4, pág. 10)
 */
export const DEPARTAMENTOS_UTEC: Record<DepartamentoUTEC['id'], DepartamentoUTEC> = {
  ti: {
    id: 'ti',
    nombre: 'Departamento de Tecnologías de la Información',
    nombreCorto: 'Tecnologías de la Información',
    color: '#184897',
    rgb: '24, 72, 151',
    cmyk: '100 / 84 / 06 / 0',
    isotipoTipo: 'circulo_departamento',
  },
  mlb: {
    id: 'mlb',
    nombre: 'Departamento de Mecatrónica, Logística y Biomédica',
    nombreCorto: 'Mecatrónica, Logística y Biomédica',
    color: '#DF2B31',
    rgb: '224, 43, 49',
    cmyk: '07 / 97 / 90 / 0',
    isotipoTipo: 'circulo_departamento',
  },
  alimentos: {
    id: 'alimentos',
    nombre: 'Departamento de Alimentos',
    nombreCorto: 'Alimentos',
    color: '#DE7A27',
    rgb: '223, 123, 42',
    cmyk: '10 / 60 / 90 / 0',
    isotipoTipo: 'circulo_departamento',
  },
  innovacion: {
    id: 'innovacion',
    nombre: 'Departamento de Innovación y Emprendimientos',
    nombreCorto: 'Innovación y Emprendimientos',
    color: '#F6CA21',
    rgb: '246, 202, 36',
    cmyk: '5 / 20 / 90 / 0',
    isotipoTipo: 'circulo_departamento',
  },
  ambiental: {
    id: 'ambiental',
    nombre: 'Departamento de Sostenibilidad Ambiental',
    nombreCorto: 'Sostenibilidad Ambiental',
    color: '#86BB4C',
    rgb: '134, 187, 76',
    cmyk: '55 / 02 / 85 / 0',
    isotipoTipo: 'circulo_departamento',
  },
};

export interface CareerMeta {
  id: string;
  prefix: string;
  name: string;
  plan: string;
  departmentId: DepartamentoUTEC['id'];
  department: string;
  departmentColor: string;
  firma: {
    textoRegular: string;
    textoBold: string;
    isologoColor: string;
    varianteLogo: 'isotipo_circular_blanco' | 'isologotipo_horizontal';
  };
  disponible: boolean;
}

/**
 * Firmas e isologos institucionales por carrera (Manual de Identidad Visual UTEC v2.1, Secciones B.1 y B.4, págs. 20, 24–26)
 */
export const CARRERAS_UTEC: Record<string, CareerMeta> = {
  // === Departamento de Mecatrónica, Logística y Biomédica (#DF2B31) ===
  imec_2023: {
    id: 'imec_2023',
    prefix: 'Ingeniería en',
    name: 'Mecatrónica',
    plan: 'Plan 2023',
    departmentId: 'mlb',
    department: DEPARTAMENTOS_UTEC.mlb.nombre,
    departmentColor: DEPARTAMENTOS_UTEC.mlb.color,
    firma: {
      textoRegular: 'Ingeniería en',
      textoBold: 'Mecatrónica',
      isologoColor: DEPARTAMENTOS_UTEC.mlb.color,
      varianteLogo: 'isotipo_circular_blanco',
    },
    disponible: true,
  },
  ibio_2021: {
    id: 'ibio_2021',
    prefix: 'Ingeniería',
    name: 'Biomédica',
    plan: 'Plan 2021',
    departmentId: 'mlb',
    department: DEPARTAMENTOS_UTEC.mlb.nombre,
    departmentColor: DEPARTAMENTOS_UTEC.mlb.color,
    firma: {
      textoRegular: 'Ingeniería',
      textoBold: 'Biomédica',
      isologoColor: DEPARTAMENTOS_UTEC.mlb.color,
      varianteLogo: 'isotipo_circular_blanco',
    },
    disponible: true,
  },
  ilog: {
    id: 'ilog',
    prefix: 'Ingeniería en',
    name: 'Logística',
    plan: 'Plan vigente · cr. ref.',
    departmentId: 'mlb',
    department: DEPARTAMENTOS_UTEC.mlb.nombre,
    departmentColor: DEPARTAMENTOS_UTEC.mlb.color,
    firma: {
      textoRegular: 'Ingeniería en',
      textoBold: 'Logística',
      isologoColor: DEPARTAMENTOS_UTEC.mlb.color,
      varianteLogo: 'isotipo_circular_blanco',
    },
    disponible: true,
  },
  ica: {
    id: 'ica',
    prefix: 'Ingeniería en',
    name: 'Control y Automática',
    plan: 'Plan pendiente',
    departmentId: 'mlb',
    department: DEPARTAMENTOS_UTEC.mlb.nombre,
    departmentColor: DEPARTAMENTOS_UTEC.mlb.color,
    firma: {
      textoRegular: 'Ingeniería en',
      textoBold: 'Control y Automática',
      isologoColor: DEPARTAMENTOS_UTEC.mlb.color,
      varianteLogo: 'isotipo_circular_blanco',
    },
    disponible: false,
  },
  tmec: {
    id: 'tmec',
    prefix: 'Tecnólogo en',
    name: 'Mecatrónica Industrial',
    plan: 'Plan pendiente',
    departmentId: 'mlb',
    department: DEPARTAMENTOS_UTEC.mlb.nombre,
    departmentColor: DEPARTAMENTOS_UTEC.mlb.color,
    firma: {
      textoRegular: 'Tecnólogo en',
      textoBold: 'Mecatrónica Industrial',
      isologoColor: DEPARTAMENTOS_UTEC.mlb.color,
      varianteLogo: 'isotipo_circular_blanco',
    },
    disponible: false,
  },
  tindm: {
    id: 'tindm',
    prefix: 'Tecnólogo',
    name: 'Industrial Mecánico',
    plan: 'Plan pendiente',
    departmentId: 'mlb',
    department: DEPARTAMENTOS_UTEC.mlb.nombre,
    departmentColor: DEPARTAMENTOS_UTEC.mlb.color,
    firma: {
      textoRegular: 'Tecnólogo',
      textoBold: 'Industrial Mecánico',
      isologoColor: DEPARTAMENTOS_UTEC.mlb.color,
      varianteLogo: 'isotipo_circular_blanco',
    },
    disponible: false,
  },

  // === Departamento de Tecnologías de la Información (#184897) ===
  lti_2024: {
    id: 'lti_2024',
    prefix: 'Licenciatura en',
    name: 'Tecnologías de la Información',
    plan: 'Plan 2024',
    departmentId: 'ti',
    department: DEPARTAMENTOS_UTEC.ti.nombre,
    departmentColor: DEPARTAMENTOS_UTEC.ti.color,
    firma: {
      textoRegular: 'Licenciatura en',
      textoBold: 'Tecnologías de la Información',
      isologoColor: DEPARTAMENTOS_UTEC.ti.color,
      varianteLogo: 'isotipo_circular_blanco',
    },
    disponible: true,
  },
  idia: {
    id: 'idia',
    prefix: 'Licenciatura en',
    name: 'Ingeniería de Datos e Inteligencia Artificial',
    plan: 'Plan pendiente',
    departmentId: 'ti',
    department: DEPARTAMENTOS_UTEC.ti.nombre,
    departmentColor: DEPARTAMENTOS_UTEC.ti.color,
    firma: {
      textoRegular: 'Licenciatura en',
      textoBold: 'Ingeniería de Datos e Inteligencia Artificial',
      isologoColor: DEPARTAMENTOS_UTEC.ti.color,
      varianteLogo: 'isotipo_circular_blanco',
    },
    disponible: false,
  },
  tinf: {
    id: 'tinf',
    prefix: 'Tecnólogo en',
    name: 'Informática',
    plan: 'Plan pendiente',
    departmentId: 'ti',
    department: DEPARTAMENTOS_UTEC.ti.nombre,
    departmentColor: DEPARTAMENTOS_UTEC.ti.color,
    firma: {
      textoRegular: 'Tecnólogo en',
      textoBold: 'Informática',
      isologoColor: DEPARTAMENTOS_UTEC.ti.color,
      varianteLogo: 'isotipo_circular_blanco',
    },
    disponible: false,
  },
  tads: {
    id: 'tads',
    prefix: 'Tecnólogo en',
    name: 'Análisis y Desarrollo de Sistemas',
    plan: 'Plan pendiente',
    departmentId: 'ti',
    department: DEPARTAMENTOS_UTEC.ti.nombre,
    departmentColor: DEPARTAMENTOS_UTEC.ti.color,
    firma: {
      textoRegular: 'Tecnólogo en',
      textoBold: 'Análisis y Desarrollo de Sistemas',
      isologoColor: DEPARTAMENTOS_UTEC.ti.color,
      varianteLogo: 'isotipo_circular_blanco',
    },
    disponible: false,
  },

  // === Departamento de Alimentos (#DE7A27) ===
  laal_2022: {
    id: 'laal_2022',
    prefix: 'Licenciatura en',
    name: 'Análisis Alimentario',
    plan: 'Plan 2022 · cr. ref.',
    departmentId: 'alimentos',
    department: DEPARTAMENTOS_UTEC.alimentos.nombre,
    departmentColor: DEPARTAMENTOS_UTEC.alimentos.color,
    firma: {
      textoRegular: 'Licenciatura en',
      textoBold: 'Análisis Alimentario',
      isologoColor: DEPARTAMENTOS_UTEC.alimentos.color,
      varianteLogo: 'isotipo_circular_blanco',
    },
    disponible: true,
  },
  lctl: {
    id: 'lctl',
    prefix: 'Licenciatura en',
    name: 'Ciencia y Tecnología de Lácteos',
    plan: 'Plan pendiente',
    departmentId: 'alimentos',
    department: DEPARTAMENTOS_UTEC.alimentos.nombre,
    departmentColor: DEPARTAMENTOS_UTEC.alimentos.color,
    firma: {
      textoRegular: 'Licenciatura en',
      textoBold: 'Ciencia y Tecnología de Lácteos',
      isologoColor: DEPARTAMENTOS_UTEC.alimentos.color,
      varianteLogo: 'isotipo_circular_blanco',
    },
    disponible: false,
  },
  tquim: {
    id: 'tquim',
    prefix: 'Tecnólogo',
    name: 'Químico',
    plan: 'Plan pendiente',
    departmentId: 'alimentos',
    department: DEPARTAMENTOS_UTEC.alimentos.nombre,
    departmentColor: DEPARTAMENTOS_UTEC.alimentos.color,
    firma: {
      textoRegular: 'Tecnólogo',
      textoBold: 'Químico',
      isologoColor: DEPARTAMENTOS_UTEC.alimentos.color,
      varianteLogo: 'isotipo_circular_blanco',
    },
    disponible: false,
  },
  tmspl: {
    id: 'tmspl',
    prefix: 'Tecnólogo en',
    name: 'Manejo de Sistemas de Producción Lechera',
    plan: 'Plan pendiente',
    departmentId: 'alimentos',
    department: DEPARTAMENTOS_UTEC.alimentos.nombre,
    departmentColor: DEPARTAMENTOS_UTEC.alimentos.color,
    firma: {
      textoRegular: 'Tecnólogo en',
      textoBold: 'Manejo de Sistemas de Producción Lechera',
      isologoColor: DEPARTAMENTOS_UTEC.alimentos.color,
      varianteLogo: 'isotipo_circular_blanco',
    },
    disponible: false,
  },
  tcga: {
    id: 'tcga',
    prefix: 'Tecnólogo en',
    name: 'Ciencias Gastronómicas y de Alimentación',
    plan: 'Plan pendiente',
    departmentId: 'alimentos',
    department: DEPARTAMENTOS_UTEC.alimentos.nombre,
    departmentColor: DEPARTAMENTOS_UTEC.alimentos.color,
    firma: {
      textoRegular: 'Tecnólogo en',
      textoBold: 'Ciencias Gastronómicas y de Alimentación',
      isologoColor: DEPARTAMENTOS_UTEC.alimentos.color,
      varianteLogo: 'isotipo_circular_blanco',
    },
    disponible: false,
  },

  // === Departamento de Sostenibilidad Ambiental (#86BB4C) ===
  iaam: {
    id: 'iaam',
    prefix: 'Ingeniería',
    name: 'Agroambiental',
    plan: 'Plan pendiente',
    departmentId: 'ambiental',
    department: DEPARTAMENTOS_UTEC.ambiental.nombre,
    departmentColor: DEPARTAMENTOS_UTEC.ambiental.color,
    firma: {
      textoRegular: 'Ingeniería',
      textoBold: 'Agroambiental',
      isologoColor: DEPARTAMENTOS_UTEC.ambiental.color,
      varianteLogo: 'isotipo_circular_blanco',
    },
    disponible: false,
  },
  iads: {
    id: 'iads',
    prefix: 'Ingeniería en',
    name: 'Agua y Desarrollo Sostenible',
    plan: 'Plan pendiente',
    departmentId: 'ambiental',
    department: DEPARTAMENTOS_UTEC.ambiental.nombre,
    departmentColor: DEPARTAMENTOS_UTEC.ambiental.color,
    firma: {
      textoRegular: 'Ingeniería en',
      textoBold: 'Agua y Desarrollo Sostenible',
      isologoColor: DEPARTAMENTOS_UTEC.ambiental.color,
      varianteLogo: 'isotipo_circular_blanco',
    },
    disponible: false,
  },
  ier: {
    id: 'ier',
    prefix: 'Ingeniería en',
    name: 'Energías Renovables',
    plan: 'Plan pendiente',
    departmentId: 'ambiental',
    department: DEPARTAMENTOS_UTEC.ambiental.nombre,
    departmentColor: DEPARTAMENTOS_UTEC.ambiental.color,
    firma: {
      textoRegular: 'Ingeniería en',
      textoBold: 'Energías Renovables',
      isologoColor: DEPARTAMENTOS_UTEC.ambiental.color,
      varianteLogo: 'isotipo_circular_blanco',
    },
    disponible: false,
  },
  tca: {
    id: 'tca',
    prefix: 'Tecnólogo en',
    name: 'Control Ambiental',
    plan: 'Plan pendiente',
    departmentId: 'ambiental',
    department: DEPARTAMENTOS_UTEC.ambiental.nombre,
    departmentColor: DEPARTAMENTOS_UTEC.ambiental.color,
    firma: {
      textoRegular: 'Tecnólogo en',
      textoBold: 'Control Ambiental',
      isologoColor: DEPARTAMENTOS_UTEC.ambiental.color,
      varianteLogo: 'isotipo_circular_blanco',
    },
    disponible: false,
  },
  tgeo: {
    id: 'tgeo',
    prefix: 'Tecnicatura en',
    name: 'Geoprocesamiento',
    plan: 'Plan pendiente',
    departmentId: 'ambiental',
    department: DEPARTAMENTOS_UTEC.ambiental.nombre,
    departmentColor: DEPARTAMENTOS_UTEC.ambiental.color,
    firma: {
      textoRegular: 'Tecnicatura en',
      textoBold: 'Geoprocesamiento',
      isologoColor: DEPARTAMENTOS_UTEC.ambiental.color,
      varianteLogo: 'isotipo_circular_blanco',
    },
    disponible: false,
  },

  // === Departamento de Innovación y Emprendimientos (#F6CA21) ===
  ljmc_2025_perf: {
    id: 'ljmc_2025_perf',
    prefix: 'Licenciatura en',
    name: 'Jazz y Música Creativa — Performance Musical',
    plan: 'Plan 2025',
    departmentId: 'innovacion',
    department: DEPARTAMENTOS_UTEC.innovacion.nombre,
    departmentColor: DEPARTAMENTOS_UTEC.innovacion.color,
    firma: {
      textoRegular: 'Licenciatura en',
      textoBold: 'Jazz y Música Creativa (Performance)',
      isologoColor: DEPARTAMENTOS_UTEC.innovacion.color,
      varianteLogo: 'isotipo_circular_blanco',
    },
    disponible: true,
  },
  ljmc_2025_comp: {
    id: 'ljmc_2025_comp',
    prefix: 'Licenciatura en',
    name: 'Jazz y Música Creativa — Composición y Arreglos',
    plan: 'Plan 2025',
    departmentId: 'innovacion',
    department: DEPARTAMENTOS_UTEC.innovacion.nombre,
    departmentColor: DEPARTAMENTOS_UTEC.innovacion.color,
    firma: {
      textoRegular: 'Licenciatura en',
      textoBold: 'Jazz y Música Creativa (Composición)',
      isologoColor: DEPARTAMENTOS_UTEC.innovacion.color,
      varianteLogo: 'isotipo_circular_blanco',
    },
    disponible: true,
  },
  ljmc_2025_son: {
    id: 'ljmc_2025_son',
    prefix: 'Licenciatura en',
    name: 'Jazz y Música Creativa — Sonido y Producción Musical',
    plan: 'Plan 2025',
    departmentId: 'innovacion',
    department: DEPARTAMENTOS_UTEC.innovacion.nombre,
    departmentColor: DEPARTAMENTOS_UTEC.innovacion.color,
    firma: {
      textoRegular: 'Licenciatura en',
      textoBold: 'Jazz y Música Creativa (Sonido)',
      isologoColor: DEPARTAMENTOS_UTEC.innovacion.color,
      varianteLogo: 'isotipo_circular_blanco',
    },
    disponible: true,
  },
};

export const nombresCarreras: Record<string, { titulo: string; subtitulo: string; logo?: string; departamento?: DepartamentoUTEC['id'] }> = {
  "imec_2023": {
    titulo: "IMEC_PLAN_2023",
    subtitulo: "INGENIERÍA_MECATRÓNICA // UTEC",
    logo: "imec_logo.jpg",
    departamento: "mlb",
  },
  "ibio_2021": {
    titulo: "IBIO_PLAN_2021",
    subtitulo: "INGENIERÍA_BIOMÉDICA // UTEC",
    logo: "ibio_logo.jpg",
    departamento: "mlb",
  },
  "ilog": {
    titulo: "ILOG_PLAN_VIGENTE",
    subtitulo: "INGENIERÍA_EN_LOGÍSTICA // UTEC",
    departamento: "mlb",
  },
  "lti_2024": {
    titulo: "LTI_PLAN_2024",
    subtitulo: "LICENCIATURA_TECNOLOGÍAS_DE_LA_INFORMACIÓN // UTEC",
    logo: "lti_logo.png",
    departamento: "ti",
  },
  "ljmc_2025_perf": {
    titulo: "LJMC_PLAN_2025_PERF",
    subtitulo: "LICENCIATURA_JAZZ_Y_MÚSICA_CREATIVA_PERFORMANCE // UTEC",
    departamento: "innovacion",
  },
  "ljmc_2025_comp": {
    titulo: "LJMC_PLAN_2025_COMP",
    subtitulo: "LICENCIATURA_JAZZ_Y_MÚSICA_CREATIVA_COMPOSICIÓN // UTEC",
    departamento: "innovacion",
  },
  "ljmc_2025_son": {
    titulo: "LJMC_PLAN_2025_SON",
    subtitulo: "LICENCIATURA_JAZZ_Y_MÚSICA_CREATIVA_SONIDO // UTEC",
    departamento: "innovacion",
  },
  "laal_2022": {
    titulo: "LAAL_PLAN_2022",
    subtitulo: "LICENCIATURA_EN_ANÁLISIS_ALIMENTARIO // UTEC",
    departamento: "alimentos",
  },

  // === Carreras con plan de estudios pendiente (descomentar al cargar plan) ===
  // "ica_XXXX": { titulo: "ICA_PLAN_XXXX", subtitulo: "INGENIERÍA_EN_CONTROL_Y_AUTOMÁTICA // UTEC", departamento: "mlb" },
  // "tmec_XXXX": { titulo: "TMEC_PLAN_XXXX", subtitulo: "TECNÓLOGO_EN_MECATRÓNICA_INDUSTRIAL // UTEC", departamento: "mlb" },
  // "tindm_XXXX": { titulo: "TINDM_PLAN_XXXX", subtitulo: "TECNÓLOGO_INDUSTRIAL_MECÁNICO // UTEC", departamento: "mlb" },
  // "idia_XXXX": { titulo: "IDIA_PLAN_XXXX", subtitulo: "LICENCIATURA_EN_INGENIERÍA_DE_DATOS_E_IA // UTEC", departamento: "ti" },
  // "tinf_XXXX": { titulo: "TINF_PLAN_XXXX", subtitulo: "TECNÓLOGO_EN_INFORMÁTICA // UTEC", departamento: "ti" },
  // "tads_XXXX": { titulo: "TADS_PLAN_XXXX", subtitulo: "TECNÓLOGO_EN_ANÁLISIS_Y_DESARROLLO_DE_SISTEMAS // UTEC", departamento: "ti" },
  // "lctl_XXXX": { titulo: "LCTL_PLAN_XXXX", subtitulo: "LICENCIATURA_EN_CIENCIA_Y_TECNOLOGÍA_DE_LÁCTEOS // UTEC", departamento: "alimentos" },
  // "tquim_XXXX": { titulo: "TQUIM_PLAN_XXXX", subtitulo: "TECNÓLOGO_QUÍMICO // UTEC", departamento: "alimentos" },
  // "tmspl_XXXX": { titulo: "TMSPL_PLAN_XXXX", subtitulo: "TECNÓLOGO_EN_MANEJO_DE_SISTEMAS_DE_PRODUCCIÓN_LECHERA // UTEC", departamento: "alimentos" },
  // "tcga_XXXX": { titulo: "TCGA_PLAN_XXXX", subtitulo: "TECNÓLOGO_EN_CIENCIAS_GASTRONÓMICAS_Y_DE_ALIMENTACIÓN // UTEC", departamento: "alimentos" },
  // "iaam_XXXX": { titulo: "IAAM_PLAN_XXXX", subtitulo: "INGENIERÍA_AGROAMBIENTAL // UTEC", departamento: "ambiental" },
  // "iads_XXXX": { titulo: "IADS_PLAN_XXXX", subtitulo: "INGENIERÍA_EN_AGUA_Y_DESARROLLO_SOSTENIBLE // UTEC", departamento: "ambiental" },
  // "ier_XXXX": { titulo: "IER_PLAN_XXXX", subtitulo: "INGENIERÍA_EN_ENERGÍAS_RENOVABLES // UTEC", departamento: "ambiental" },
  // "tca_XXXX": { titulo: "TCA_PLAN_XXXX", subtitulo: "TECNÓLOGO_EN_CONTROL_AMBIENTAL // UTEC", departamento: "ambiental" },
  // "tgeo_XXXX": { titulo: "TGEO_PLAN_XXXX", subtitulo: "TECNICATURA_EN_GEOPROCESAMIENTO // UTEC", departamento: "ambiental" },
};

// Tramo Tecnólogo común (Semestres 1–6 = 296 cr.: 264 cr. obligatorios + 10 cr. Orquesta + 12 cr. Optativas + 10 cr. Extracurriculares)
// Plan versión 2025 — Resolución CDC N° 340/25
const ljmcTramoTecnologo: Semestre[] = [
  { sem: 1, materias: [
    { id: "IP1_LJMC", n: "Instrumento Principal 1", c: 3, a: "Troncal Académica" },
    { id: "ETIA1_LJMC", n: "Elementos Técnicos de Improvisación Aplicados 1", c: 6, a: "Troncal Académica" },
    { id: "ET1_LJMC", n: "Elementos Técnicos 1", c: 6, a: "Troncal Académica" },
    { id: "ENS1_LJMC", n: "Ensamble 1", c: 4, a: "Troncal de Formación Profesional" },
    { id: "EA1_LJMC", n: "Entrenamiento Auditivo 1", c: 5, a: "Soporte" },
    { id: "IC1_LJMC", n: "Instrumento Complementario 1", c: 3, a: "Soporte" },
    { id: "HJAZ_LJMC", n: "Historia del Jazz", c: 5, a: "Soporte" },
    { id: "SAM_LJMC", n: "Sonido y Acústica Musical", c: 5, a: "Soporte" },
    { id: "ORQ1_LJMC", n: "Orquesta 1", c: 5, a: "Troncal de Formación Profesional" },
    { id: "PE1_LJMC", n: "Programas Especiales 1", c: 2, a: "Otro" },
    { id: "ING1_LJMC", n: "Inglés 1", c: 4, a: "Idiomas" }
  ]},
  { sem: 2, materias: [
    { id: "IP2_LJMC", n: "Instrumento Principal 2", c: 3, a: "Troncal Académica", reqExamen: ["IP1_LJMC"] },
    { id: "IMP1_LJMC", n: "Improvisación 1", c: 6, a: "Troncal Académica", reqExamen: ["ETIA1_LJMC"] },
    { id: "ET2_LJMC", n: "Elementos Técnicos 2", c: 6, a: "Troncal Académica", reqExamen: ["ET1_LJMC"] },
    { id: "TIAM1_LJMC", n: "Tecnología e Informática Aplicada a la Música 1", c: 5, a: "Troncal Académica", reqExamen: ["SAM_LJMC"] },
    { id: "ENS2_LJMC", n: "Ensamble 2", c: 4, a: "Troncal de Formación Profesional" },
    { id: "ORQ2_LJMC", n: "Orquesta 2", c: 5, a: "Troncal de Formación Profesional" },
    { id: "EA2_LJMC", n: "Entrenamiento Auditivo 2", c: 5, a: "Soporte", reqExamen: ["EA1_LJMC"] },
    { id: "IC2_LJMC", n: "Instrumento Complementario 2", c: 3, a: "Soporte", reqExamen: ["IC1_LJMC"] },
    { id: "HMS_LJMC", n: "Historia de la Música Sudamericana", c: 5, a: "Soporte", reqExamen: ["HJAZ_LJMC"] },
    { id: "OPT1_LJMC", n: "Optativa TJMC 1 (ej. Ensamble Vocal)", c: 3, a: "Optativa" },
    { id: "PE2_LJMC", n: "Programas Especiales 2", c: 2, a: "Otro" },
    { id: "ING2_LJMC", n: "Inglés 2", c: 4, a: "Idiomas" }
  ]},
  { sem: 3, materias: [
    { id: "IP3_LJMC", n: "Instrumento Principal 3", c: 3, a: "Troncal Académica", reqExamen: ["IP2_LJMC", "ETIA1_LJMC", "EA1_LJMC", "ET1_LJMC"] },
    { id: "ETIA2_LJMC", n: "Elementos Técnicos de Improvisación Aplicados 2", c: 6, a: "Troncal Académica", reqExamen: ["IMP1_LJMC"] },
    { id: "ET3_LJMC", n: "Elementos Técnicos 3", c: 6, a: "Troncal Académica", reqExamen: ["ET2_LJMC"] },
    { id: "TIAM2_LJMC", n: "Tecnología e Informática Aplicada a la Música 2", c: 5, a: "Troncal Académica", reqExamen: ["TIAM1_LJMC"] },
    { id: "REMFS1_LJMC", n: "Raíces y Evolución de la Música Folklórica Sudamericana 1", c: 9, a: "Troncal Académica", reqExamen: ["HMS_LJMC"] },
    { id: "ENS3_LJMC", n: "Ensamble 3", c: 4, a: "Troncal de Formación Profesional" },
    { id: "EA3_LJMC", n: "Entrenamiento Auditivo 3", c: 5, a: "Soporte", reqExamen: ["EA2_LJMC"] },
    { id: "OPT2_LJMC", n: "Optativa TJMC 2 (ej. Ensamble Mús. Popular)", c: 3, a: "Optativa" },
    { id: "PE3_LJMC", n: "Programas Especiales 3", c: 2, a: "Otro" },
    { id: "ING3_LJMC", n: "Inglés 3", c: 4, a: "Idiomas" }
  ]},
  { sem: 4, materias: [
    { id: "IP4_LJMC", n: "Instrumento Principal 4", c: 3, a: "Troncal Académica", reqExamen: ["IP3_LJMC", "IMP1_LJMC", "EA2_LJMC", "ET2_LJMC"] },
    { id: "IMP2_LJMC", n: "Improvisación 2", c: 6, a: "Troncal Académica", reqExamen: ["ETIA2_LJMC"] },
    { id: "TREAR_LJMC", n: "Técnicas de Rearmonización", c: 6, a: "Troncal Académica", reqExamen: ["ET3_LJMC"] },
    { id: "REMFS2_LJMC", n: "Raíces y Evolución de la Música Folklórica Sudamericana 2", c: 9, a: "Troncal Académica", reqExamen: ["REMFS1_LJMC"] },
    { id: "ENS4_LJMC", n: "Ensamble 4", c: 4, a: "Troncal de Formación Profesional" },
    { id: "TME_LJMC", n: "Taller de Medios Electroacústicos", c: 5, a: "Troncal de Formación Profesional", reqExamen: ["TIAM2_LJMC"] },
    { id: "EA4_LJMC", n: "Entrenamiento Auditivo 4", c: 5, a: "Soporte", reqExamen: ["EA3_LJMC"] },
    { id: "OPT3_LJMC", n: "Optativa TJMC 3 (ej. Entrenamiento Rítmico)", c: 3, a: "Optativa" },
    { id: "PE4_LJMC", n: "Programas Especiales 4", c: 2, a: "Otro" },
    { id: "ING4_LJMC", n: "Inglés 4", c: 4, a: "Idiomas" }
  ]},
  { sem: 5, materias: [
    { id: "IP5_LJMC", n: "Instrumento Principal 5", c: 3, a: "Troncal Académica", reqExamen: ["IP4_LJMC", "ETIA2_LJMC", "EA3_LJMC", "ET3_LJMC"] },
    { id: "IMPAA_LJMC", n: "Improvisación Aplicada al Acompañamiento", c: 6, a: "Troncal Académica", reqExamen: ["IMP2_LJMC"] },
    { id: "PFC_LJMC", n: "Proyecto Final Comunitario", c: 4, a: "Troncal Académica", reqExamen: ["ENS4_LJMC", "IMP2_LJMC", "IP4_LJMC", "TREAR_LJMC", "REMFS2_LJMC", "TIAM2_LJMC"] },
    { id: "MIA_LJMC", n: "Metodología de Investigación Artística", c: 4, a: "Troncal Académica", reqExamen: ["ENS4_LJMC", "IMP2_LJMC", "IP2_LJMC", "TREAR_LJMC", "REMFS2_LJMC"] },
    { id: "ENS5_LJMC", n: "Ensamble 5", c: 4, a: "Troncal de Formación Profesional" },
    { id: "TDS_LJMC", n: "Taller de Diseño Sonoro", c: 5, a: "Troncal de Formación Profesional", reqExamen: ["TME_LJMC"] },
    { id: "COMP1_LJMC", n: "Composición 1", c: 6, a: "Troncal de Formación Profesional", reqExamen: ["TREAR_LJMC", "IC2_LJMC", "IP2_LJMC", "IMP1_LJMC", "EA2_LJMC"] },
    { id: "ARRE1_LJMC", n: "Arreglos y Orquestación 1", c: 6, a: "Troncal de Formación Profesional", reqExamen: ["TREAR_LJMC", "IC2_LJMC", "IP2_LJMC", "IMP1_LJMC", "EA2_LJMC"] },
    { id: "PE5_LJMC", n: "Programas Especiales 5", c: 2, a: "Otro" },
    { id: "ING5_LJMC", n: "Inglés 5", c: 4, a: "Idiomas" }
  ]},
  { sem: 6, materias: [
    { id: "IP6_LJMC", n: "Instrumento Principal 6", c: 3, a: "Troncal Académica", reqExamen: ["IP5_LJMC", "IMP2_LJMC"] },
    { id: "IMP3_LJMC", n: "Improvisación 3", c: 6, a: "Troncal Académica", reqExamen: ["IMPAA_LJMC"] },
    { id: "PFCT_LJMC", n: "Proyecto Final Comunitario - Tutoría", c: 5, a: "Troncal Académica", reqExamen: ["PFC_LJMC"] },
    { id: "IIM_LJMC", n: "Introducción a la Investigación en Música", c: 5, a: "Troncal Académica", reqExamen: ["MIA_LJMC"] },
    { id: "ENS6_LJMC", n: "Ensamble 6", c: 4, a: "Troncal de Formación Profesional" },
    { id: "COMP2_LJMC", n: "Composición 2", c: 6, a: "Troncal de Formación Profesional", reqExamen: ["COMP1_LJMC"] },
    { id: "ARRE2_LJMC", n: "Arreglos y Orquestación 2", c: 6, a: "Troncal de Formación Profesional", reqExamen: ["ARRE1_LJMC"] },
    { id: "TEC_EC_LJMC", n: "Taller de Escucha Crítica", c: 5, a: "Soporte", reqExamen: ["TDS_LJMC"] },
    { id: "OPT4_LJMC", n: "Optativa TJMC 4 (ej. Pedagogía / Orquesta)", c: 3, a: "Optativa" },
    { id: "EXTRA_LJMC", n: "Actividades Extracurriculares (TJMC)", c: 10, a: "Otro" },
    { id: "PE6_LJMC", n: "Programas Especiales 6", c: 2, a: "Otro" },
    { id: "ING6_LJMC", n: "Inglés 6", c: 4, a: "Idiomas" }
  ]}
];

export const basesDeDatos: Record<string, Semestre[]> = {
  "imec_2023": [
    { sem: 1, materias: [
      { id: "COES", n: "Comunicación Oral y Escrita", c: 5, a: "General" },
      { id: "PRG1", n: "Programación 1", c: 6, a: "Informática" },
      { id: "TDC1", n: "Teoría de Circuitos 1", c: 6, a: "Electricidad/Electrónica"},
      { id: "MAT1", n: "Matemática 1", c: 8, a: "Ciencias Básicas" },
      { id: "QMCA", n: "Química", c: 6, a: "Ciencias Básicas" },
      { id: "INTM", n: "Introd. a la Mecatrónica", c: 4, a: "Mecánica" },
      { id: "ING1", n: "Inglés 1", c: 4, a: "Idiomas" },
      { id: "PE1", n: "Programas Especiales 1", c: 2, a: "Otro" }
    ]},
    { sem: 2, materias: [
      { id: "MAT2", n: "Matemática 2", c: 8, a: "Ciencias Básicas", reqCurso: ["MAT1"] },
      { id: "FMIN", n: "Fundamentos Matemáticos con Informatica", c: 6, a: "Informática", reqCurso: ["MAT1", "PRG1"] },
      { id: "TDC2", n: "Teoría de Circuitos 2", c: 6, a: "Electricidad/Electrónica", reqCurso: ["TDC1"]},
      { id: "FIS1", n: "Física 1", c: 7, a: "Ciencias Básicas", reqCurso: ["MAT1"] },
      { id: "TDM1", n: "Tecnologías de Materiales", c: 6, a: "Mecánica", reqCurso: ["QMCA"] },
      { id: "DCAD", n: "Dibujo Computarizado", c: 5, a: "Mecánica", reqCurso: ["INTM"] },
      { id: "PIC1", n: "Proyecto Integrador de Competencias 1", c: 3, a: "Competencias", reqCurso: ["INTM", "FMIN","TDC2","TDM1","DCAD"] },
      { id: "ING2", n: "Inglés 2", c: 4, a: "Idiomas", reqExamen:["ING1"] },
      { id: "PE2", n: "Programas Especiales 2", c: 2, a: "Otro", reqExamen:["PE1"] }
    ]},
    { sem: 3, materias: [
      { id: "MAT3", n: "Matemática 3", c: 8, a: "Ciencias Básicas", reqCurso: ["MAT2"], reqExamen: ["MAT1"] },
      { id: "PRG2", n: "Programación 2", c: 6, a: "Informática", reqCurso: ["FMIN"], reqExamen: ["PRG1"]},
      { id: "EALG", n: "Electrónica Analógica Aplicada 1", c: 6, a: "Electricidad/Electrónica", reqCurso: ["TDC2", "FIS1","MAT2"], reqExamen: ["MAT1", "TDC1"] },
      { id: "SLSO", n: "Seguridad Laboral y Salud Ocupacional", c: 5, a: "General", reqExamen: ["SEM_1"] },
      { id: "DIES", n: "Dinámica y Estática", c: 7, a: "Mecánica" ,reqCurso: ["FIS1"], reqExamen: ["INTM"]},
      { id: "EDG1", n: "Electrónica Digital 1", c: 7, a: "Electricidad/Electrónica", reqCurso: ["FMIN"], reqExamen: ["TDC1"] },
      { id: "ING3", n: "Inglés 3", c: 4, a: "Idiomas", reqExamen:["ING2"] },
      { id: "PE3", n: "Programas Especiales 3", c: 2, a: "Otro", reqExamen:["PE2"]}
    ]},
    { sem: 4, materias: [
      { id: "TMPR", n: "Tecnologías de Microprocesamiento", c: 7, a: "Electricidad/Electrónica", reqCurso: ["EDG1"], reqExamen: ["FMIN"] },
      { id: "PRG3", n: "Programación 3", c: 7, a: "Informática", reqCurso: ["PRG1","MAT1"] },
      { id: "MEM1", n: "Materiales y Elementos de Maquinas 1", c: 6, a: "Mecánica", reqCurso: ["DIES"], reqExamen: ["FMIN"] },
      { id: "FIS2", n: "Física 2", c: 7, a: "Ciencias Básicas", reqExamen: ["MAT1", "FMIN","FIS1"] },
      { id: "AEIN", n: "Aplicaciones Electro Industriales", c: 6, a: "Electricidad/Electrónica", reqCurso: ["EALG"], reqExamen: ["TDC2", "FMIN"] },
      { id: "PIC2", n: "Proyecto Integrador de Competencias 2", c: 3, a: "Competencias", reqCurso: ["TMPR","PRG3","MEM1","AEIN"], reqExamen:["PIC1"] },
      { id: "ING4", n: "Inglés 4", c: 4, a: "Idiomas", reqExamen:["ING3"] },
      { id: "PE4", n: "Programas Especiales 4", c: 2, a: "Otro", reqExamen:["PE3"] }
    ]},
    { sem: 5, materias: [
      { id: "MAEL", n: "Máquinas Eléctricas", c: 7, a: "Electricidad/Electrónica", reqCurso: ["AEIN"], reqExamen: ["EALG"]  },
      { id: "TIND", n: "Telemática Industrial", c: 7, a: "Telemática", reqCurso: ["EALG", "PRG3"], reqExamen: ["TMPR", "PRG2"]  },
      { id: "FIS3", n: "Física 3", c: 7, a: "Ciencias Básicas", reqExamen: ["SEM_3"] },
      { id: "INSC", n: "Introducción a los Sistemas de Control", c: 7, a: "Electricidad/Electrónica", reqCurso: ["AEIN"], reqExamen: ["SEM_3"] },
      { id: "LEGL", n: "Legislación Laboral", c: 5, a: "General", reqExamen: ["SEM_3"] },
      { id: "PFAB", n: "Procesos de Fabricación", c: 5, a: "Mecánica", reqExamen: ["SEM_3"] },
      { id: "APTM", n: "Anteproyecto de Tecnólogo", c: 5, a: "Competencias", reqExamen: ["PIC2"] },
      { id: "PPCU", n: "Practica Profesional Curricular", c: 8, a: "Competencias", reqExamen: ["SEM_3"] },
      { id: "ING5", n: "Inglés 5", c: 4, a: "Idiomas", reqExamen:["ING4"] },
      { id: "PE5", n: "Programas Especiales 5", c: 2, a: "Otro", reqExamen:["PE4"] }
    ]},
    { sem: 6, materias: [
      { id: "EDG2", n: "Electrónica Digital 2", c: 7, a: "Electricidad/Electrónica", reqExamen: ["EALG","EDG1"] },
      { id: "HYNE", n: "Hidráulica y Neumática", c: 7, a: "Mecánica", reqExamen: ["SEM_4" ] },
      { id: "AUTM", n: "Automatización", c: 7, a: "Telemática", reqCurso: ["TIND", "INSC"], reqExamen: ["SEM_4" ] },
      { id: "TDCR", n: "Tecnologías de Control y Robótica", c: 7, a: "Mecatrónica", reqCurso: ["INSC"] },
      { id: "IMEL", n: "Instrumentación y Medidas Eléctricas", c: 7, a: "Electricidad/Electrónica", reqCurso: ["MAEL", "INSC"], reqExamen: ["SEM_4" ]  },
      { id: "PIND", n: "Procesos Industriales", c: 5, a: "Soporte", reqExamen: ["SEM_4" ] },
      { id: "PFTM", n: "Proyecto Final de Tecnólogo", c: 5, a: "Competencias", reqExamen: ["APTM"] },
      { id: "ING6", n: "Inglés 6", c: 4, a: "Idiomas", reqExamen:["ING5"] },
      { id: "PE6", n: "Programas Especiales 6", c: 2, a: "Otro" , reqExamen:["PE5"]}
    ]},
    { sem: 7, materias: [
      { id: "MAT4", n: "Matemática 4", c: 8, a: "Ciencias Básicas", reqExamen: ["SEM_5"]},
      { id: "EPOT", n: "Electrónica de Potencia", c: 7, a: "Electricidad/Electrónica", reqCurso: ["TDCR", "IMEL"], reqExamen: ["SEM_5"] },
      { id: "MEM2", n: "Materiales y Elementos de Maquinas 2", c: 6, a: "Mecánica", reqExamen:["SEM_5"]},
      { id: "GPYE", n: "Gestión de Proyectos y Emprendimientos", c: 4, a: "General", reqExamen:["SEM_5"] },
      { id: "SEMB", n: "Sistemas Embebidos", c: 6, a: "Telemática" , reqCurso: ["TDCR"], reqExamen:["SEM_5"]},
      { id: "TCYF", n: "Transferencia de Calor y Fluidos", c: 6, a: "Mecánica", reqExamen: ["SEM_5"]},
      { id: "ING7", n: "Inglés 7", c: 4, a: "Idiomas", reqExamen:["ING6"] },
      { id: "PE7", n: "Programas Especiales 7", c: 2, a: "Otro", reqExamen:["PE6"]}
    ]},
    { sem: 8, materias: [
      { id: "PYES", n: "Probabilidad y Estadística", c: 5, a: "Ciencias Básicas", reqExamen:["SEM_6"] },
      { id: "MNPI", n: "Métodos Numéricos para Ingeniería", c: 7, a: "Soporte", reqCurso: ["MAT4"], reqExamen:["SEM_6"]},
      { id: "PRDS", n: "Procesamiento de Señales", c: 7, a: "Telemática", reqExamen:["SEM_6"]},
      { id: "MDSA", n: "Mantenimiento de Sistemas Automatizados", c: 6, a: "Mecánica", reqCurso: ["SEMB"], reqExamen:["SEM_6"]},
      { id: "SCAP", n: "Sistemas de Control Aplicados", c: 7, a: "Mecatrónica", reqCurso: ["EPOT"], reqExamen:["SEM_6"]},
      { id: "TDM2", n: "Tecnologías de Materiales 2", c: 6, a: "Mecánica", reqExamen: ["SEM_6"] },
      { id: "ING8", n: "Inglés 8", c: 4, a: "Idiomas", reqExamen:["ING7"] },
      { id: "PE8", n: "Programas Especiales 8", c: 2, a: "Otro", reqExamen:["PE7"] }
    ]},
    { sem: 9, materias: [
      { id: "DMEC", n: "Diseño Mecatrónico", c: 7, a: "Mecatrónica", reqCurso: ["SCAP","MDSA"], reqExamen: ["SEM_7"] },
      { id: "RBIN", n: "Robótica Industrial", c: 7, a: "Mecatrónica", reqCurso: ["SCAP"] , reqExamen:["SEM_7"]},
      { id: "MIAC", n: "Manufactura Asistida por Computador", c: 5, a: "Soporte", reqExamen:["SEM_7"] },
      { id: "CPIN", n: "Costos para Ingeniería", c: 5, a: "Soporte" , reqExamen:["SEM_7"]},
      { id: "OPT1", n: "Optativa 1", c: 6, a: "Optativa", reqExamen:["SEM_7"] },
      { id: "PFG1", n: "Proyecto Final de Grado 1", c: 8, a: "Competencias" , reqExamen:["SEM_8"]},
      { id: "ING9", n: "Inglés 9", c: 4, a: "Idiomas", reqExamen:["ING8"] },
      { id: "PE9", n: "Programas Especiales 9", c: 2, a: "Otro", reqExamen:["PE8"] }
    ]},
    { sem: 10, materias: [
      { id: "GCAL", n: "Gestión de Calidad", c: 5, a: "Soporte" , reqExamen:["SEM_8"]},
      { id: "GIAM", n: "Gestión de Impacto Ambiental", c: 5, a: "Soporte" , reqExamen:["SEM_8"]},
      { id: "SICF", n: "Sistemas Inteligentes y Ciberfísicos", c: 7, a: "Mecatrónica", reqExamen: ["SEM_8"] },
      { id: "OPT2", n: "Optativa 2", c: 6, a: "Optativa", reqExamen: ["SEM_8"]},
      { id: "PFG2", n: "Proyecto Final de Grado 2", c: 8, a: "Competencias", reqExamen: ["SEM_8","OPT1","CPIN","MIAC","PFG1"] },
      { id: "ING10", n: "Inglés 10", c: 4, a: "Idiomas", reqExamen:["ING9"] },
      { id: "PE10", n: "Programas Especiales 10", c: 2, a: "Otro", reqExamen:["PE9"] }
    ]}
  ],
    
  "ibio_2021": [
      { sem: 1, materias: [
      { id: "AAGA_IBIO", n: "Álgebra, Análisis y Geometría Analítica", c: 8, a: "Básicas" },
      { id: "MEC_IBIO", n: "Mecánica, Ondas y Calor", c: 10, a: "Básicas" },
      { id: "QGI_IBIO", n: "Química General e Inorgánicа", c: 9, a: "Básicas"},
      { id: "TIT1_IBIO", n: "Taller Inicial de Tecnologías I", c: 0, a: "",anualId: "TIT_IBIO"},
      { id: "SS_IBIO", n: "Salud & Sociedad", c: 8, a: ""},
      { id: "ING1_IBIO", n: "Inglés 1", c: 4, a: "Idiomas"},
      { id: "PE1_IBIO", n: "Programas Especiales 1", c: 2, a: "Otro"}
    ]},
    { sem: 2, materias: [
      { id: "NCEA_IBIO", n: "Números Complejos y Ecuaciones Diferenciales", c: 8, a: "Básicas", reqCurso: ["AAGA_IBIO"] },
      { id: "EMAG_IBIO", n: "Electricidad y Magnetismo", c: 10, a: "Básicas", reqCurso: ["AAGA_IBIO", "MEC_IBIO"] },
      { id: "QOB_IBIO", n: "Química Orgánica y Biológica", c: 9, a: "Básicas", reqCurso: ["QGI_IBIO"] },
      { id: "TIT2_IBIO", n: "Taller Inicial de Tecnologías II", c: 8, a: "General", anualId: "TIT_IBIO", reqCurso: ["TIT1_IBIO"] },
      { id: "AFH_IBIO", n: "Anatomía y Fisiología Humanas", c: 10, a: "", reqCurso: ["SS_IBIO", "MEC_IBIO"] },
      { id: "ING2_IBIO", n: "Inglés 2", c: 4, a: "Idiomas", reqExamen: ["ING1_IBIO"] },
      { id: "PE2_IBIO", n: "Programas Especiales 2", c: 2, a: "Otros", reqExamen: ["PE1_IBIO"] }
    ]},
    { sem: 3, materias: [
      { id: "RADI_IBIO", n: "Óptica y Radiaciones", c: 10, a: "", reqCurso: ["AAGA_IBIO", "MEC_IBIO"] },
      { id: "EANA_IBIO", n: "Electrónica Analógica", c: 10, a: "Electrónica", reqCurso: ["NCEA_IBIO", "EMAG_IBIO", "TIT1_IBIO", "TIT2_IBIO"] },
      { id: "ETEC_IBIO", n: "Electrotecnia", c: 9, a: "Electrónica", reqCurso: ["EMAG_IBIO"] },
      { id: "IHOS_IBIO", n: "Instalaciones Hospitalarias", c: 9, a: "General", reqCurso: [ "QGI_IBIO","EMAG_IBIO", "AFH_IBIO"] },
      { id: "PRG_IBIO", n: "Programación de Computadoras", c: 8, a: "Informática", reqCurso: ["AAGA_IBIO"] },
      { id: "ING3_IBIO", n: "Inglés 3", c: 4, a: "Idiomas", reqExamen: ["ING2_IBIO"] },
      { id: "PE3_IBIO", n: "Programas Especiales 3", c: 2, a: "Otros", reqExamen: ["PE2_IBIO"] }
    ]},
    { sem: 4, materias: [
      { id: "EFIS_IBIO", n: "Electrofisiología Clínica", c: 10, a: "", reqCurso: ["AFH_IBIO", "EANA_IBIO"] },
      { id: "EDIG_IBIO", n: "Electrónica Digital", c: 10, a: "Electrónica", reqCurso: ["EANA_IBIO"] },
      { id: "MMM_IBIO", n: "Mecánica, Máquinas y Materiales", c: 9, a: "Mecánica", reqCurso: ["AAGA_IBIO", "MEC_IBIO"] },
      { id: "IMED_IBIO", n: "Imágenes Médicas", c: 10, a: "General", reqCurso: ["RADI_IBIO", "AFH_IBIO"] },
      { id: "PPC_A1", n: "PPC A (Internado Rot.) I", c: 0, a: "Competencias", anualId: "PPC_A", reqCurso: ["AAGA_IBIO","MEC_IBIO","QGI_IBIO","TIT1_IBIO", "SS_IBIO","NCEA_IBIO","EMAG_IBIO","QOB_IBIO","TIT2_IBIO","AFH_IBIO", "RADI_IBIO","EANA_IBIO","ETEC_IBIO", "PRG_IBIO"], reqExamen: ["IHOS_IBIO"]},
      { id: "ING4_IBIO", n: "Inglés 4", c: 4, a: "Idiomas", reqExamen: ["ING3_IBIO"] },
      { id: "PE4_IBIO", n: "Programas Especiales 4", c: 2, a: "Otros", reqExamen: ["PE3_IBIO"] }
    ]},    
    { sem: 5, materias: [
      { id: "SERA_IBIO", n: "Seguridad Eléctrica y Radiante", c: 10, a: "General", reqCurso: ["ETEC_IBIO", "IHOS_IBIO", "EFIS_IBIO","IMED_IBIO"] },
      { id: "NEMA_IBIO", n: "Normativa sobre Equipamiento Médico", c: 8, a: "General", reqCurso: ["ETEC_IBIO", "IHOS_IBIO", "EFIS_IBIO","IMED_IBIO"] },
      { id: "TMEM_IBIO", n: "Taller Mantenimiento de Equipos Médicos", c: 10, a: "Soporte", reqCurso: ["ETEC_IBIO", "IHOS_IBIO", "EFIS_IBIO","MMM_IBIO","IMED_IBIO" ] },
      { id: "MAV1_IBIO", n: "Matemática Avanzada I", c: 9, a: "Básicas", reqCurso: ["NCEA_IBIO","PRG_IBIO"] },
      { id: "PPC_A2", n: "PPC A (Internado Rot.) II", c: 12, a: "Competencias", anualId: "PPC_A", reqCurso: ["AAGA_IBIO","MEC_IBIO","QGI_IBIO","TIT1_IBIO", "SS_IBIO","NCEA_IBIO","EMAG_IBIO","QOB_IBIO","TIT2_IBIO","AFH_IBIO", "RADI_IBIO","EANA_IBIO","ETEC_IBIO", "PRG_IBIO"], reqExamen: ["IHOS_IBIO"] },
      { id: "ING5_IBIO", n: "Inglés 5", c: 4, a: "Idiomas", reqExamen: ["ING4_IBIO"] },
      { id: "PE5_IBIO", n: "Programas Especiales 5", c: 2, a: "Otros", reqExamen: ["PE4_IBIO"] }
    ]},
    { sem: 6, materias: [
      { id: "ILC_IBIO", n: "Instrumental de Laboratorio Clínico", c: 9, a: "General", reqCurso: ["QOB_IBIO", "IHOS_IBIO"] },
      { id: "IMED2_IBIO", n: "Informática Médica", c: 8, a: "Informática", reqCurso: ["PRG_IBIO", "EFIS_IBIO","IMED_IBIO"] },
      { id: "IMC_IBIO", n: "Instrumentación Médica Complementaria", c: 10, a: "General", reqCurso: ["ETEC_IBIO", "IHOS_IBIO", "EFIS_IBIO","IMED_IBIO"] },
      { id: "MAV2_IBIO", n: "Matemática Avanzada II", c: 9, a: "Básicas", reqCurso: ["MAV1_IBIO"] },
      { id: "FAV_IBIO", n: "Física Avanzada", c: 8, a: "Básicas", reqCurso: ["RADI_IBIO","ETEC_IBIO"] },
      { id: "PFT_IBIO", n: "Proyecto Final Tecnólogo", c: 8, a: "Competencias", reqExamen: ["AAGA_IBIO","MEC_IBIO","QGI_IBIO","TIT1_IBIO", "SS_IBIO","NCEA_IBIO","EMAG_IBIO","QOB_IBIO","TIT2_IBIO","AFH_IBIO", "RADI_IBIO","EANA_IBIO","ETEC_IBIO", "PRG_IBIO","EFIS_IBIO","EDIG_IBIO","MMM_IBIO","IMED_IBIO","PPC_A1","SERA_IBIO","NEMA_IBIO","TMEM_IBIO","MAV1_IBIO","PPC_A2","ILC_IBIO","IMED2_IBIO","IMC_IBIO"]},
      { id: "ING6_IBIO", n: "Inglés 6", c: 4, a: "Idiomas", reqExamen: ["ING5_IBIO"] },
      { id: "PE6_IBIO", n: "Programas Especiales 6", c: 2, a: "Otros", reqExamen: ["PE5_IBIO"] }
    ]},    
    { sem: 7, materias: [
      { id: "FIP_IBIO", n: "Fisiopatología", c: 9, a: "", reqCurso: ["ILC_IBIO","IMC_IBIO"] },
      { id: "RNI_IBIO", n: "Radiaciones No-ionizantes", c: 7, a: "", reqCurso: ["MAV1_IBIO","FAV_IBIO"] },
      { id: "PDA_IBIO", n: "Programación Digital Avanzada", c: 7, a: "Informática", reqCurso: ["IMED2_IBIO","MAV1_IBIO"] },
      { id: "LEGS_IBIO", n: "Legislación para la Salud", c: 5, a: "General" , reqCurso: [ "NEMA_IBIO","ILC_IBIO","IMED2_IBIO","IMC_IBIO"]},
      { id: "ECOS_IBIO", n: "Economía para la Salud", c: 5, a: "General", reqCurso: ["TMEM_IBIO","ILC_IBIO","IMED2_IBIO","IMC_IBIO"] },
      { id: "ING7_IBIO", n: "Inglés 7", c: 4, a: "Idiomas", reqExamen: ["ING6_IBIO"] },
      { id: "PE7_IBIO", n: "Programas Especiales 7", c: 2, a: "Otros", reqExamen: ["PE6_IBIO"] }
    ]},    
    { sem: 8, materias: [
      { id: "BEST_IBIO", n: "Bioestadística", c: 7, a: "Básicas", reqCurso: ["IMED2_IBIO"] },
      { id: "SSIS_IBIO", n: "Señales y Sistemas", c: 8, a: "Electrónica", reqCurso: ["EFIS_IBIO","EDIG_IBIO","MAV2_IBIO"] },
      { id: "BMBM_IBIO", n: "Biomecánica y Biomateriales", c: 7, a: "Mecánica", reqCurso: ["AFH_IBIO", "MMM_IBIO"] },
      { id: "MINV_IBIO", n: "Metodología de la Investigación", c: 5, a: "Soporte", reqCurso: ["FAV_IBIO","FIP_IBIO"] },
      { id: "HSAM_IBIO", n: "Higiene y Seguridad en Ambientes Hospitalarios", c: 5, a: "Soporte", reqCurso:["FIP_IBIO","LEGS_IBIO"] },
      { id: "ING8_IBIO", n: "Inglés 8", c: 4, a: "Idiomas", reqExamen: ["ING7_IBIO"] },
      { id: "PE8_IBIO", n: "Programas Especiales 8", c: 2, a: "Otros", reqExamen: ["PE7_IBIO"] }
    ]},
    { sem: 9, materias: [
      { id: "RT_IBIO", n: "Radioterapia", c: 7, a: "", reqCurso: ["SERA_IBIO","FAV_IBIO","FIP_IBIO"] },
      { id: "GSAL_IBIO", n: "Gestión de Sist. de Salud", c: 9, a: "General", reqCurso: ["FIP_IBIO","LEGS_IBIO", "ECOS_IBIO","BEST_IBIO"] },
      { id: "ICB_IBIO", n: "Investigación Clínica y Bioética", c: 5, a: "Soporte", reqCurso: ["MINV_IBIO","HSAM_IBIO"] },
      { id: "UCE1_IBIO", n: "UC Electiva 1", c: 4, a: "Optativa"},
      { id: "UCE2_IBIO", n: "UC Electiva 2", c: 4, a: "Optativa"},
      { id: "PPCB1", n: "PPC B", c: 6, a: "Competencias", anualId: "PPC_B", reqCurso: ["AAGA_IBIO","MEC_IBIO","QGI_IBIO","TIT1_IBIO", "SS_IBIO","NCEA_IBIO","EMAG_IBIO","QOB_IBIO","TIT2_IBIO","AFH_IBIO", "RADI_IBIO","EANA_IBIO","ETEC_IBIO", "PRG_IBIO","EFIS_IBIO","EDIG_IBIO","MMM_IBIO","IMED_IBIO","PPC_A1","SERA_IBIO","NEMA_IBIO","TMEM_IBIO","MAV1_IBIO","PPC_A2",    "ILC_IBIO","IMED2_IBIO","IMC_IBIO","MAV2_IBIO","FAV_IBIO","PFT_IBIO","FIP_IBIO","RNI_IBIO", "PDA_IBIO","LEGS_IBIO","ECOS_IBIO","BEST_IBIO","SSIS_IBIO","BMBM_IBIO","MINV_IBIO","HSAM_IBIO"]},
      { id: "ING9_IBIO", n: "Inglés 9", c: 4, a: "Idiomas", reqExamen: ["ING8_IBIO"] },
      { id: "PE9_IBIO", n: "Programas Especiales 9", c: 2, a: "Otros", reqExamen: ["PE8_IBIO"] }   
    ]},
    { sem: 10, materias: [
      { id: "TELE_IBIO", n: "Telesalud y Telemedicina", c: 8, a: "Telemática", reqCurso: ["GSAL_IBIO"]  },
      { id: "UCE3_IBIO", n: "UC Electiva 3", c: 4, a: "Optativa"},
      { id: "UCE4_IBIO", n: "UC Electiva 4", c: 4, a: "Optativa"},
      { id: "PFTI", n: "Proyecto Final Ingeniero", c: 8, a: "Competencias", anualId: "PFTI", reqExamen: ["AAGA_IBIO","MEC_IBIO","QGI_IBIO","TIT1_IBIO", "SS_IBIO","NCEA_IBIO","EMAG_IBIO","QOB_IBIO","TIT2_IBIO","AFH_IBIO", "RADI_IBIO","EANA_IBIO","ETEC_IBIO", "PRG_IBIO","EFIS_IBIO","EDIG_IBIO","MMM_IBIO","IMED_IBIO","PPC_A1","SERA_IBIO","NEMA_IBIO","TMEM_IBIO","MAV1_IBIO","PPC_A2",    "ILC_IBIO","IMED2_IBIO","IMC_IBIO","MAV2_IBIO","FAV_IBIO","PFT_IBIO","FIP_IBIO","RNI_IBIO", "PDA_IBIO","LEGS_IBIO","ECOS_IBIO","BEST_IBIO","SSIS_IBIO","BMBM_IBIO","MINV_IBIO","HSAM_IBIO","TELE_IBIO","UCE1_IBIO","UCE2_IBIO","UCE3_IBIO","UCE4_IBIO"]  },
      { id: "ING10_IBIO", n: "Inglés 10", c: 4, a: "Idiomas", reqExamen: ["ING9_IBIO"] },
      { id: "PE10_IBIO", n: "Programas Especiales 10", c: 2, a: "Otros", reqExamen: ["PE9_IBIO"] }
    ]}
    ],

  "lti_2024": [
    { sem: 1, materias: [
      { id: "INT_TI", n: "Introducción y Perspectivas de las TI", c: 2, a: "Troncal Académica" },
      { id: "FIPR", n: "Fundamentos e Introducción a la Programación", c: 10, a: "Troncal Académica" },
      { id: "AREQ", n: "Análisis de Requerimientos", c: 6, a: "Troncal Académica" },
      { id: "BDCD", n: "Base de Datos: Conceptos y Diseño", c: 6, a: "Troncal Académica" },
      { id: "MTFU", n: "Metodologías de Testing Funcional", c: 5, a: "Troncal Académica" },
      { id: "PROY1_LTI", n: "Proyecto S1", c: 6, a: "Integración" },
      { id: "UINN1", n: "UTEC Innova 1", c: 2, a: "Otro" },
      { id: "ING1_LTI", n: "Inglés 1", c: 4, a: "Idiomas" },
      { id: "VME1", n: "Vinculación con el Medio 1", c: 4, a: "Troncal Profesional" }
    ]},
    { sem: 2, materias: [
      { id: "ALPD", n: "Algoritmos y Patrones de Diseño", c: 10, a: "Troncal Académica" },
      { id: "PSQL", n: "Programación SQL", c: 8, a: "Troncal Académica" },
      { id: "ITFU", n: "Implementación del Testing Funcional", c: 5, a: "Troncal Académica" },
      { id: "FACC", n: "Fundamentos de Arquitectura, Ciberseguridad y Cloud", c: 7, a: "Troncal Académica" },
      { id: "PROY2_LTI", n: "Proyecto S2", c: 7, a: "Integración", reqCurso: ["PROY1_LTI"] },
      { id: "UINN2", n: "UTEC Innova 2", c: 2, a: "Otro", reqExamen: ["UINN1"] },
      { id: "ING2_LTI", n: "Inglés 2", c: 4, a: "Idiomas", reqExamen: ["ING1_LTI"] },
      { id: "VME2", n: "Vinculación con el Medio 2", c: 2, a: "Troncal Profesional" }
    ]},
    { sem: 3, materias: [
      { id: "RII", n: "Redes, Infraestructura e Interconexión", c: 12, a: "Troncal Académica", reqExamen: ["SEM1"] },
      { id: "GIS", n: "Gestión de Ingeniería de Software", c: 5, a: "Troncal Académica", reqExamen: ["SEM1"] },
      { id: "PBE", n: "Programación Backend", c: 7, a: "Troncal Académica", reqExamen: ["SEM1"] },
      { id: "MDEV", n: "Metodologías de Desarrollo", c: 3, a: "Troncal Académica", reqExamen: ["SEM1"] },
      { id: "DUX", n: "Diseño y Experiencia de Usuario", c: 3, a: "Troncal Académica", reqExamen: ["SEM1"] },
      { id: "PROY3_LTI", n: "Proyecto S3", c: 5, a: "Integración", reqExamen: ["SEM1", "PROY2_LTI"] },
      { id: "UINN3", n: "UTEC Innova 3", c: 2, a: "Otro", reqExamen: ["UINN2"]  },
      { id: "ING3_LTI", n: "Inglés 3", c: 4, a: "Idiomas", reqExamen: ["ING2_LTI"] },
      { id: "VME3", n: "Vinculación con el Medio 3", c: 2, a: "Troncal Profesional" },
      { id: "OPT1_LTI", n: "Optativa 1", c: 2, a: "Optativa" }
    ]},
    { sem: 4, materias: [
      { id: "SORV", n: "Sistemas Operativos de Red y Virtualización", c: 9, a: "Troncal Académica", reqExamen: ["SEM1-2"] },
      { id: "SAR", n: "Seguridad y Auditoría de Redes", c: 6, a: "Troncal Académica", reqExamen: ["SEM1-2"] },
      { id: "PFE", n: "Programación Frontend", c: 7, a: "Troncal Académica", reqExamen: ["SEM1-2"] },
      { id: "DWH", n: "Datawarehousing", c: 4, a: "Troncal Académica", reqExamen: ["SEM1-2"] },
      { id: "PROY4_LTI", n: "Proyecto Final Tecnicatura", c: 9, a: "Integración", reqExamen: ["SEM1-2", "PROY3_LTI"] },
      { id: "UINN4", n: "UTEC Innova 4", c: 2, a: "Otro", reqExamen: ["UINN3"] },
      { id: "ING4_LTI", n: "Inglés 4", c: 4, a: "Idiomas", reqExamen: ["ING3_LTI"] },
      { id: "VME4", n: "Vinculación con el Medio 4", c: 2, a: "Troncal Profesional" },
      { id: "OPT2_LTI", n: "Optativa 2", c: 2, a: "Optativa" }
    ]},
    { sem: 5, materias: [
      { id: "PDM", n: "Programación en Dispositivos Móviles", c: 6, a: "Troncal Académica", reqExamen: ["SEM1-3"] },
      { id: "BDNR", n: "Bases de Datos No Relacionales", c: 6, a: "Troncal Académica", reqExamen: ["SEM1-3"] },
      { id: "GCAL_LTI", n: "Gestión de la Calidad", c: 4, a: "Troncal Académica", reqExamen: ["SEM1-3"] },
      { id: "DSCI", n: "Data Science", c: 7, a: "Troncal Académica", reqExamen: ["SEM1-3"] },
      { id: "DINA", n: "Derecho Informático y Normativa Asociada", c: 2, a: "Troncal Académica", reqExamen: ["SEM1-3"] },
      { id: "GPRO", n: "Gestión de Proyectos", c: 5, a: "Troncal Académica", reqExamen: ["SEM1-3"] },
      { id: "ATES", n: "Automatización del Testing", c: 5, a: "Troncal Académica", reqExamen: ["SEM1-3"] },
      { id: "UINN5", n: "UTEC Innova 5", c: 2, a: "Otro", reqExamen: ["UINN4"]  },
      { id: "ING5_LTI", n: "Inglés 5", c: 4, a: "Idiomas", reqExamen: ["ING4_LTI"] },
      { id: "VME5", n: "Vinculación con el Medio 5", c: 2, a: "Troncal Profesional" },
      { id: "OPT3_LTI", n: "Optativa 3", c: 2, a: "Optativa" }
    ]},
    { sem: 6, materias: [
      { id: "IAPL", n: "Inteligencia Artificial Aplicada", c: 7, a: "Troncal Académica", reqExamen: ["SEM1-4"] },
      { id: "PFUN", n: "Programación Funcional", c: 5, a: "Troncal Académica", reqExamen: ["SEM1-4"] },
      { id: "AMCC", n: "Arquitectura y Modelos de Cloud Computing", c: 11, a: "Troncal Académica", reqExamen: ["SEM1-4"] },
      { id: "TPER", n: "Testing de Performance", c: 4, a: "Troncal Académica", reqExamen: ["SEM1-4"] },
      { id: "CSCL", n: "Ciberseguridad en Ambientes Cloud", c: 6, a: "Troncal Académica", reqExamen: ["SEM1-4"] },
      { id: "ETS", n: "Ética, Tecnología y Sociedad", c: 2, a: "Troncal Académica", reqExamen: ["SEM1-4"] },
      { id: "UINN6", n: "UTEC Innova 6", c: 2, a: "Otro" , reqExamen: ["UINN5"] },
      { id: "ING6_LTI", n: "Inglés 6", c: 4, a: "Idiomas", reqExamen: ["ING5_LTI"] },
      { id: "VME6", n: "Vinculación con el Medio 6", c: 2, a: "Troncal Profesional" },
      { id: "OPT4_LTI", n: "Optativa 4", c: 2, a: "Optativa" }
    ]},
    { sem: 7, materias: [
      { id: "FRSA", n: "Fundamentos de Robótica y Sistemas Autónomos", c: 6, a: "Troncal Académica", reqExamen: ["SEM1-5"] },
      { id: "GCIB", n: "Gestión de la Ciberseguridad", c: 12, a: "Troncal Académica", reqExamen: ["SEM1-5"] },
      { id: "TCIB", n: "Taller de Ciberseguridad", c: 5, a: "Troncal Académica", reqExamen: ["SEM1-5"] },
      { id: "IDEV", n: "Introducción a DevOps", c: 7, a: "Troncal Académica", reqExamen: ["SEM1-5"] },
      { id: "ANTE_LTI", n: "Anteproyecto Licenciatura", c: 5, a: "Integración", reqExamen: ["SEM1-5", "ETS"] },
      { id: "UINN7", n: "UTEC Innova 7", c: 2, a: "Otro", reqExamen: ["UINN6"] },
      { id: "ING7_LTI", n: "Inglés 7", c: 4, a: "Idiomas", reqExamen: ["ING6_LTI"] },
      { id: "VME7", n: "Vinculación con el Medio 7", c: 2, a: "Troncal Profesional" },
      { id: "OPT5_LTI", n: "Optativa 5", c: 2, a: "Optativa" }
    ]},
    { sem: 8, materias: [
      { id: "TDEV", n: "Taller DevOps", c: 8, a: "Troncal Académica", reqExamen: ["SEM1-7"] },
      { id: "PPRY", n: "Preparación Proyecto Final", c: 2, a: "Troncal Académica", reqExamen: ["SEM1-7"] },
      { id: "PFLI", n: "Proyecto Final Licenciatura", c: 25, a: "Integración", reqExamen: ["SEM1-7"] },
      { id: "UINN8", n: "UTEC Innova 8", c: 2, a: "Otro", reqExamen: ["UINN7"] },
      { id: "ING8_LTI", n: "Inglés 8", c: 4, a: "Idiomas", reqExamen: ["ING7_LTI"] },
      { id: "VME8", n: "Vinculación con el Medio 8", c: 2, a: "Troncal Profesional" },
      { id: "OPT6_LTI", n: "Optativa 6", c: 2, a: "Optativa" }
    ]}
  ],

  "ljmc_2025_perf": [
    ...ljmcTramoTecnologo,
    { sem: 7, materias: [
      { id: "IP7_LJMC", n: "Instrumento Principal 7", c: 3, a: "Troncal Académica", reqExamen: ["IP6_LJMC", "ENS6_LJMC", "IMP3_LJMC", "EA3_LJMC", "ING3_LJMC"] },
      { id: "IMP4_LJMC", n: "Improvisación 4", c: 6, a: "Troncal Académica", reqExamen: ["IMP3_LJMC", "IP6_LJMC", "ENS6_LJMC", "EA3_LJMC", "ING3_LJMC"] },
      { id: "TAISJ_LJMC", n: "Transcripción, Análisis e Interpretación de Solos de Jazz", c: 5, a: "Troncal Académica", reqExamen: ["IMP3_LJMC", "IP6_LJMC", "ENS6_LJMC", "EA3_LJMC", "ING3_LJMC"] },
      { id: "ENS7_LJMC", n: "Ensamble 7 - Tecnológico", c: 4, a: "Troncal de Formación Profesional", reqExamen: ["ENS6_LJMC", "IMP3_LJMC", "IP6_LJMC", "EA3_LJMC", "ING3_LJMC"] },
      { id: "ORQ7_PERF_LJMC", n: "Orquesta (S7)", c: 5, a: "Troncal de Formación Profesional" },
      { id: "OPT_LIC1_PERF", n: "Optativa Licenciatura 1", c: 4, a: "Optativa" },
      { id: "PE7_PERF_LJMC", n: "Programas Especiales 7", c: 2, a: "Otro" },
      { id: "ING7_PERF_LJMC", n: "Inglés 7", c: 4, a: "Idiomas" }
    ]},
    { sem: 8, materias: [
      { id: "PFL_PERF_LJMC", n: "Proyecto Final de Licenciatura", c: 10, a: "Troncal Académica", reqExamen: ["PFCT_LJMC", "IP7_LJMC", "IMP4_LJMC", "TAISJ_LJMC", "ENS7_LJMC", "ORQ7_PERF_LJMC"] },
      { id: "ENS8_LJMC", n: "Ensamble 8 (Post-Jazz)", c: 4, a: "Troncal de Formación Profesional", reqExamen: ["ENS6_LJMC", "IMP3_LJMC", "IP6_LJMC", "EA3_LJMC", "ING3_LJMC"] },
      { id: "ORQ8_PERF_LJMC", n: "Orquesta (S8)", c: 5, a: "Troncal de Formación Profesional" },
      { id: "GIC_PERF_LJMC", n: "Gestión de Industrias Creativas", c: 2, a: "Soporte", reqExamen: ["ENS6_LJMC", "IMP3_LJMC", "IP6_LJMC", "COMP2_LJMC", "ARRE2_LJMC", "TEC_EC_LJMC", "REMFS2_LJMC", "EA3_LJMC"] },
      { id: "OPT_LIC2_PERF", n: "Optativa Licenciatura 2", c: 4, a: "Optativa" },
      { id: "PE8_PERF_LJMC", n: "Programas Especiales 8", c: 2, a: "Otro" },
      { id: "ING8_PERF_LJMC", n: "Inglés 8", c: 4, a: "Idiomas" }
    ]}
  ],

  "ljmc_2025_comp": [
    ...ljmcTramoTecnologo,
    { sem: 7, materias: [
      { id: "SEC_LJMC", n: "Seminario de Escritura para Cuerdas", c: 5, a: "Troncal Académica", reqExamen: ["COMP2_LJMC", "ARRE2_LJMC", "EA3_LJMC", "IP4_LJMC", "ENS4_LJMC", "ING3_LJMC"] },
      { id: "COMP3_LJMC", n: "Composición 3", c: 5, a: "Troncal de Formación Profesional", reqExamen: ["COMP2_LJMC", "ARRE2_LJMC", "EA3_LJMC", "IP4_LJMC", "ENS4_LJMC", "ING3_LJMC"] },
      { id: "ARRE3_LJMC", n: "Arreglos y Orquestación 3", c: 5, a: "Troncal de Formación Profesional", reqExamen: ["COMP2_LJMC", "ARRE2_LJMC", "EA3_LJMC", "IP4_LJMC", "ENS4_LJMC", "ING3_LJMC"] },
      { id: "ORQ7_COMP_LJMC", n: "Orquesta (S7)", c: 2, a: "Troncal de Formación Profesional" },
      { id: "OPT_LIC1_COMP", n: "Optativa Licenciatura 1", c: 4, a: "Optativa" },
      { id: "PE7_COMP_LJMC", n: "Programas Especiales 7", c: 2, a: "Otro" },
      { id: "ING7_COMP_LJMC", n: "Inglés 7", c: 4, a: "Idiomas" }
    ]},
    { sem: 8, materias: [
      { id: "PFL_COMP_LJMC", n: "Proyecto Final de Licenciatura", c: 10, a: "Troncal Académica", reqExamen: ["PFCT_LJMC", "SEC_LJMC", "COMP3_LJMC", "ARRE3_LJMC", "ORQ7_COMP_LJMC"] },
      { id: "COMP4_LJMC", n: "Composición 4", c: 5, a: "Troncal de Formación Profesional", reqExamen: ["COMP3_LJMC"] },
      { id: "ARRE4_LJMC", n: "Arreglos y Orquestación 4", c: 5, a: "Troncal de Formación Profesional", reqExamen: ["ARRE3_LJMC"] },
      { id: "ORQ8_COMP_LJMC", n: "Orquesta (S8)", c: 5, a: "Troncal de Formación Profesional" },
      { id: "GIC_COMP_LJMC", n: "Gestión de Industrias Creativas", c: 2, a: "Soporte", reqExamen: ["ENS6_LJMC", "IMP3_LJMC", "IP6_LJMC", "COMP2_LJMC", "ARRE2_LJMC", "TEC_EC_LJMC", "REMFS2_LJMC", "EA3_LJMC"] },
      { id: "OPT_LIC2_COMP", n: "Optativa Licenciatura 2", c: 4, a: "Optativa" },
      { id: "PE8_COMP_LJMC", n: "Programas Especiales 8", c: 2, a: "Otro" },
      { id: "ING8_COMP_LJMC", n: "Inglés 8", c: 4, a: "Idiomas" }
    ]}
  ],

  "ljmc_2025_son": [
    ...ljmcTramoTecnologo,
    { sem: 7, materias: [
      { id: "TAUD1_LJMC", n: "Tecnología del Audio 1", c: 3, a: "Troncal Académica", reqExamen: ["TEC_EC_LJMC", "IMP3_LJMC", "COMP2_LJMC", "ARRE2_LJMC", "ENS6_LJMC", "ING3_LJMC"] },
      { id: "GRAB1_LJMC", n: "Grabación 1", c: 4, a: "Troncal de Formación Profesional", reqExamen: ["TEC_EC_LJMC", "IMP3_LJMC", "COMP2_LJMC", "ARRE2_LJMC", "ENS6_LJMC", "ING3_LJMC"] },
      { id: "MEZC1_LJMC", n: "Mezcla 1", c: 5, a: "Troncal de Formación Profesional", reqExamen: ["TEC_EC_LJMC", "IMP3_LJMC", "COMP2_LJMC", "ARRE2_LJMC", "ENS6_LJMC", "ING3_LJMC"] },
      { id: "PMUS1_LJMC", n: "Producción Musical 1", c: 3, a: "Troncal de Formación Profesional", reqExamen: ["TEC_EC_LJMC", "IMP3_LJMC", "COMP2_LJMC", "ARRE2_LJMC", "ENS6_LJMC", "ING3_LJMC"] },
      { id: "SON_OP1_LJMC", n: "Taller de Prog. y Síntesis / Musicaliz. de la Imagen 1", c: 3, a: "Optativa", reqExamen: ["TEC_EC_LJMC", "COMP2_LJMC", "ARRE2_LJMC", "ING3_LJMC"] },
      { id: "OPT_LIC1_SON", n: "Optativa Licenciatura 1", c: 4, a: "Optativa" },
      { id: "PE7_SON_LJMC", n: "Programas Especiales 7", c: 2, a: "Otro" },
      { id: "ING7_SON_LJMC", n: "Inglés 7", c: 4, a: "Idiomas" }
    ]},
    { sem: 8, materias: [
      { id: "TAUD2_LJMC", n: "Tecnología del Audio 2", c: 3, a: "Troncal Académica", reqExamen: ["TAUD1_LJMC"] },
      { id: "PFL_SON_LJMC", n: "Proyecto Final de Licenciatura", c: 8, a: "Troncal Académica", reqExamen: ["PFCT_LJMC", "TAUD1_LJMC", "GRAB1_LJMC", "MEZC1_LJMC", "PMUS1_LJMC", "SON_OP1_LJMC"] },
      { id: "GRAB2_LJMC", n: "Grabación 2", c: 4, a: "Troncal de Formación Profesional", reqExamen: ["GRAB1_LJMC"] },
      { id: "MEZC2_LJMC", n: "Mezcla 2", c: 3, a: "Troncal de Formación Profesional", reqExamen: ["MEZC1_LJMC"] },
      { id: "PMUS2_LJMC", n: "Producción Musical 2", c: 3, a: "Troncal de Formación Profesional", reqExamen: ["PMUS1_LJMC"] },
      { id: "SON_OP2_LJMC", n: "Taller de Prod. en Vivo / Musicaliz. de la Imagen 2", c: 3, a: "Optativa", reqExamen: ["SON_OP1_LJMC"] },
      { id: "GIC_SON_LJMC", n: "Gestión de Industrias Creativas", c: 2, a: "Soporte", reqExamen: ["ENS6_LJMC", "IMP3_LJMC", "IP6_LJMC", "COMP2_LJMC", "ARRE2_LJMC", "TEC_EC_LJMC", "REMFS2_LJMC", "EA3_LJMC"] },
      { id: "OPT_LIC2_SON", n: "Optativa Licenciatura 2", c: 4, a: "Optativa" },
      { id: "PE8_SON_LJMC", n: "Programas Especiales 8", c: 2, a: "Otro" },
      { id: "ING8_SON_LJMC", n: "Inglés 8", c: 4, a: "Idiomas" }
    ]}
  ],

  // Ingeniería en Logística (UTEC — 10 semestres, 434 créditos totales oficiales; créditos individuales y previas de referencia)
  "ilog": [
    { sem: 1, materias: [
      { id: "HOP1_ILOG", n: "Herramientas Operativas I", c: 6, a: "Ciencias Básicas" },
      { id: "CIE1_ILOG", n: "Ciencias I", c: 6, a: "Ciencias Básicas" },
      { id: "LEMP_ILOG", n: "Logística Empresarial", c: 5, a: "Troncal Profesional" },
      { id: "LMUL1_ILOG", n: "Logística Multimodal I", c: 5, a: "Troncal Profesional" },
      { id: "HLN_ILOG", n: "Hábitos Laborales y Negociación", c: 4, a: "General" },
      { id: "INF1_ILOG", n: "Informática I", c: 5, a: "Informática" },
      { id: "PROY1_ILOG", n: "Proyecto P1", c: 7, a: "Integración" },
      { id: "PE1_ILOG", n: "Programas Especiales 1", c: 2, a: "Otro" },
      { id: "ING1_ILOG", n: "Inglés 1", c: 4, a: "Idiomas" }
    ]},
    { sem: 2, materias: [
      { id: "HOP2_ILOG", n: "Herramientas Operativas II", c: 6, a: "Ciencias Básicas", reqCurso: ["HOP1_ILOG"] },
      { id: "FIS1_ILOG", n: "Física Aplicada", c: 5, a: "Ciencias Básicas", reqCurso: ["CIE1_ILOG"] },
      { id: "QIND_ILOG", n: "Química Industrial", c: 4, a: "Ciencias Básicas", reqCurso: ["CIE1_ILOG"] },
      { id: "LENT_ILOG", n: "Logística de Entrada", c: 5, a: "Troncal Profesional", reqCurso: ["LEMP_ILOG"] },
      { id: "LMUL2_ILOG", n: "Logística Multimodal II", c: 5, a: "Troncal Profesional", reqCurso: ["LMUL1_ILOG"] },
      { id: "GPRO_ILOG", n: "Gestión de Procesos", c: 4, a: "Soporte", reqCurso: ["LEMP_ILOG"] },
      { id: "INF2_ILOG", n: "Informática II", c: 4, a: "Informática", reqCurso: ["INF1_ILOG"] },
      { id: "PROY2_ILOG", n: "Proyecto P2", c: 6, a: "Integración", reqExamen: ["PROY1_ILOG"] },
      { id: "PE2_ILOG", n: "Programas Especiales 2", c: 2, a: "Otro", reqExamen: ["PE1_ILOG"] },
      { id: "ING2_ILOG", n: "Inglés 2", c: 4, a: "Idiomas", reqExamen: ["ING1_ILOG"] }
    ]},
    { sem: 3, materias: [
      { id: "MAT1_ILOG", n: "Matemática I", c: 6, a: "Ciencias Básicas", reqCurso: ["HOP2_ILOG"] },
      { id: "ESTD_ILOG", n: "Estadística Descriptiva", c: 5, a: "Ciencias Básicas", reqCurso: ["HOP2_ILOG"] },
      { id: "ABAS_ILOG", n: "Abastecimiento", c: 5, a: "Troncal Profesional", reqCurso: ["LENT_ILOG"] },
      { id: "COMEX1_ILOG", n: "COMEX y Transporte de Entrada", c: 5, a: "Troncal Profesional", reqCurso: ["LMUL2_ILOG"] },
      { id: "TIMM_ILOG", n: "Transporte Interno y Movimiento de Mercaderías", c: 5, a: "Troncal Profesional", reqCurso: ["LENT_ILOG"] },
      { id: "AEMP_ILOG", n: "Administración de Empresas", c: 5, a: "Soporte", reqCurso: ["GPRO_ILOG"] },
      { id: "PROY3_ILOG", n: "Proyecto P3", c: 7, a: "Integración", reqExamen: ["PROY2_ILOG"] },
      { id: "PE3_ILOG", n: "Programas Especiales 3", c: 2, a: "Otro", reqExamen: ["PE2_ILOG"] },
      { id: "ING3_ILOG", n: "Inglés 3", c: 4, a: "Idiomas", reqExamen: ["ING2_ILOG"] }
    ]},
    { sem: 4, materias: [
      { id: "MAT2_ILOG", n: "Matemática II", c: 6, a: "Ciencias Básicas", reqCurso: ["MAT1_ILOG"] },
      { id: "FIS2_ILOG", n: "Física II", c: 5, a: "Ciencias Básicas", reqCurso: ["FIS1_ILOG"] },
      { id: "AUTO_ILOG", n: "Automatización en la Industria Logística", c: 4, a: "Electrónica", reqCurso: ["INF2_ILOG", "FIS1_ILOG"] },
      { id: "GSTK_ILOG", n: "Gestión de Stocks", c: 4, a: "Troncal Profesional", reqCurso: ["ABAS_ILOG", "ESTD_ILOG"] },
      { id: "SALM1_ILOG", n: "Sistemas de Almacenamiento I", c: 4, a: "Troncal Profesional", reqCurso: ["TIMM_ILOG"] },
      { id: "LESP_ILOG", n: "Logística Especializada y Sectorial", c: 4, a: "Troncal Profesional", reqCurso: ["COMEX1_ILOG"] },
      { id: "OUTS_ILOG", n: "Outsourcing Logístico", c: 3, a: "Soporte", reqCurso: ["AEMP_ILOG"] },
      { id: "DTEC_ILOG", n: "Dibujo Técnico", c: 3, a: "Mecánica", reqCurso: ["INF1_ILOG"] },
      { id: "PROY4_ILOG", n: "Proyecto P4", c: 6, a: "Integración", reqExamen: ["PROY3_ILOG"] },
      { id: "PE4_ILOG", n: "Programas Especiales 4", c: 2, a: "Otro", reqExamen: ["PE3_ILOG"] },
      { id: "ING4_ILOG", n: "Inglés 4", c: 4, a: "Idiomas", reqExamen: ["ING3_ILOG"] }
    ]},
    { sem: 5, materias: [
      { id: "MAT3_ILOG", n: "Matemática III", c: 6, a: "Ciencias Básicas", reqCurso: ["MAT2_ILOG"] },
      { id: "MDLG_ILOG", n: "Metodología de Diagnóstico Logístico", c: 5, a: "Soporte", reqCurso: ["GSTK_ILOG", "OUTS_ILOG"] },
      { id: "LSAL_ILOG", n: "Logística de Salida", c: 5, a: "Troncal Profesional", reqCurso: ["GSTK_ILOG"] },
      { id: "SALM2_ILOG", n: "Sistemas de Almacenamiento II", c: 5, a: "Troncal Profesional", reqCurso: ["SALM1_ILOG"] },
      { id: "LISM_ILOG", n: "Logismática", c: 5, a: "Informática", reqCurso: ["INF2_ILOG", "GSTK_ILOG"] },
      { id: "SLSO_ILOG", n: "Seguridad Laboral y Salud Ocupacional", c: 4, a: "General", reqExamen: ["SEM_2"] },
      { id: "PROY5_ILOG", n: "Proyecto P5", c: 8, a: "Integración", reqExamen: ["PROY4_ILOG"] },
      { id: "PE5_ILOG", n: "Programas Especiales 5", c: 2, a: "Otro", reqExamen: ["PE4_ILOG"] },
      { id: "ING5_ILOG", n: "Inglés 5", c: 4, a: "Idiomas", reqExamen: ["ING4_ILOG"] }
    ]},
    { sem: 6, materias: [
      { id: "AROP_ILOG", n: "Análisis de Riesgos y Optimización", c: 5, a: "Ciencias Básicas", reqCurso: ["MAT3_ILOG"] },
      { id: "ELEC_ILOG", n: "Electrónica", c: 4, a: "Electrónica", reqCurso: ["AUTO_ILOG"] },
      { id: "GRPP_ILOG", n: "Gestión de Recepción y Preparación de Pedidos", c: 5, a: "Troncal Profesional", reqCurso: ["SALM2_ILOG"] },
      { id: "COMEX2_ILOG", n: "COMEX y Transporte de Salida", c: 5, a: "Troncal Profesional", reqCurso: ["LSAL_ILOG", "COMEX1_ILOG"] },
      { id: "LINA_ILOG", n: "Logística Inversa y Ambiental", c: 4, a: "Troncal Profesional", reqCurso: ["LSAL_ILOG"] },
      { id: "LEGL_ILOG", n: "Legislación Logística", c: 4, a: "General", reqCurso: ["SLSO_ILOG"] },
      { id: "PPRO_ILOG", n: "Presentación de Proyectos", c: 3, a: "Soporte", reqCurso: ["MDLG_ILOG"] },
      { id: "PTI_ILOG", n: "Proyecto de Titulación Intermedia", c: 8, a: "Integración", reqExamen: ["PROY5_ILOG", "SEM_4"] },
      { id: "PE6_ILOG", n: "Programas Especiales 6", c: 2, a: "Otro", reqExamen: ["PE5_ILOG"] },
      { id: "ING6_ILOG", n: "Inglés 6", c: 4, a: "Idiomas", reqExamen: ["ING5_ILOG"] }
    ]},
    { sem: 7, materias: [
      { id: "IROP_ILOG", n: "Investigación Operativa", c: 5, a: "Ciencias Básicas", reqCurso: ["AROP_ILOG"] },
      { id: "TELE_ILOG", n: "Telemática", c: 4, a: "Telemática", reqCurso: ["LISM_ILOG", "ELEC_ILOG"] },
      { id: "MECA_ILOG", n: "Mecatrónica", c: 5, a: "Mecatrónica", reqCurso: ["AUTO_ILOG", "ELEC_ILOG"] },
      { id: "DCSU_ILOG", n: "Diseño de Cadenas de Suministros", c: 5, a: "Troncal Profesional", reqExamen: ["SEM_5"] },
      { id: "LSRV_ILOG", n: "Logística en Empresas de Servicios", c: 4, a: "Troncal Profesional", reqCurso: ["GRPP_ILOG"] },
      { id: "LIND_ILOG", n: "Logística Industrial", c: 4, a: "Troncal Profesional", reqCurso: ["LINA_ILOG"] },
      { id: "ETCP_ILOG", n: "Ética y Conducta Profesional", c: 4, a: "General", reqCurso: ["LEGL_ILOG"] },
      { id: "PROY7_ILOG", n: "Proyecto P7", c: 8, a: "Integración", reqExamen: ["PTI_ILOG"] },
      { id: "PE7_ILOG", n: "Programas Especiales 7", c: 2, a: "Otro", reqExamen: ["PE6_ILOG"] },
      { id: "ING7_ILOG", n: "Inglés 7", c: 4, a: "Idiomas", reqExamen: ["ING6_ILOG"] }
    ]},
    { sem: 8, materias: [
      { id: "ECON_ILOG", n: "Economía (Micro y Macro)", c: 5, a: "Soporte", reqCurso: ["AEMP_ILOG"] },
      { id: "ENER_ILOG", n: "Energías (Combustión, Green y Renovables)", c: 5, a: "Soporte", reqCurso: ["FIS2_ILOG"] },
      { id: "ROBO_ILOG", n: "Robótica en la Industria Logística", c: 6, a: "Mecatrónica", reqCurso: ["MECA_ILOG"] },
      { id: "GCSU_ILOG", n: "Gestión de la Cadena de Suministros", c: 6, a: "Troncal Profesional", reqCurso: ["DCSU_ILOG"] },
      { id: "SIM_ILOG", n: "Simulación", c: 5, a: "Informática", reqCurso: ["IROP_ILOG", "LISM_ILOG"] },
      { id: "OPT1_ILOG", n: "Optativa 1", c: 4, a: "Optativa" },
      { id: "PROY8_ILOG", n: "Proyecto P8", c: 6, a: "Integración", reqExamen: ["PROY7_ILOG"] },
      { id: "PE8_ILOG", n: "Programas Especiales 8", c: 2, a: "Otro", reqExamen: ["PE7_ILOG"] },
      { id: "ING8_ILOG", n: "Inglés 8", c: 4, a: "Idiomas", reqExamen: ["ING7_ILOG"] }
    ]},
    { sem: 9, materias: [
      { id: "DDCL_ILOG", n: "Diseño de Centros y Terminales Logísticas", c: 7, a: "Troncal Profesional", reqCurso: ["DCSU_ILOG", "DTEC_ILOG"] },
      { id: "MINT_ILOG", n: "Mantenimiento de Infraestructura Logística", c: 5, a: "Soporte", reqCurso: ["LIND_ILOG"] },
      { id: "EINF_ILOG", n: "Estadística Inferencial", c: 6, a: "Ciencias Básicas", reqCurso: ["ESTD_ILOG", "MAT3_ILOG"] },
      { id: "OPT2_ILOG", n: "Optativa 2", c: 5, a: "Optativa" },
      { id: "ANTE_ILOG", n: "Anteproyecto Final de Ingeniería", c: 11, a: "Integración", reqExamen: ["PROY8_ILOG", "SEM_6"] },
      { id: "PE9_ILOG", n: "Programas Especiales 9", c: 2, a: "Otro", reqExamen: ["PE8_ILOG"] },
      { id: "ING9_ILOG", n: "Inglés 9", c: 4, a: "Idiomas", reqExamen: ["ING8_ILOG"] }
    ]},
    { sem: 10, materias: [
      { id: "ILMI_ILOG", n: "Integración de la Logística Multimodal e Industrial", c: 7, a: "Troncal Profesional", reqCurso: ["GCSU_ILOG", "DDCL_ILOG"] },
      { id: "OPT3_ILOG", n: "Optativa 3", c: 5, a: "Optativa" },
      { id: "OPT4_ILOG", n: "Optativa 4", c: 5, a: "Optativa" },
      { id: "PFC_ILOG", n: "Proyecto Final de Carrera", c: 17, a: "Integración", reqExamen: ["ANTE_ILOG", "SEM_8"] },
      { id: "PE10_ILOG", n: "Programas Especiales 10", c: 2, a: "Otro", reqExamen: ["PE9_ILOG"] },
      { id: "ING10_ILOG", n: "Inglés 10", c: 4, a: "Idiomas", reqExamen: ["ING9_ILOG"] }
    ]}
  ],

  // Licenciatura en Análisis Alimentario (UTEC Plan 2022 — 8 sem., 362 cr. totales, S1=43 cr., S1-S4=208 cr. Técnico/a en Procesos y Análisis Químico; créditos individuales y previas de referencia)
  "laal_2022": [
    { sem: 1, materias: [
      { id: "SOL_LAAL", n: "Seguridad y Operaciones en el Laboratorio", c: 5, a: "General" },
      { id: "CALC1_LAAL", n: "Cálculo I", c: 9, a: "Ciencias Básicas" },
      { id: "QGI_LAAL", n: "Química General e Inorgánica", c: 10, a: "Ciencias Básicas" },
      { id: "FIS1_LAAL", n: "Física I", c: 8, a: "Ciencias Básicas" },
      { id: "ICB_LAAL", n: "Introducción a las Ciencias Biológicas", c: 7, a: "Ciencias Básicas" },
      { id: "ING1_LAAL", n: "Inglés I", c: 4, a: "Idiomas" }
    ]},
    { sem: 2, materias: [
      { id: "QA1_LAAL", n: "Química Analítica I", c: 10, a: "Troncal Académica", reqCurso: ["QGI_LAAL", "SOL_LAAL"] },
      { id: "QO1_LAAL", n: "Química Orgánica I", c: 10, a: "Troncal Académica", reqCurso: ["QGI_LAAL"] },
      { id: "CALC2_LAAL", n: "Cálculo II", c: 9, a: "Ciencias Básicas", reqCurso: ["CALC1_LAAL"] },
      { id: "FIS2_LAAL", n: "Física II", c: 8, a: "Ciencias Básicas", reqCurso: ["FIS1_LAAL", "CALC1_LAAL"] },
      { id: "EST_LAAL", n: "Estadística Aplicada", c: 8, a: "Soporte", reqCurso: ["CALC1_LAAL"] },
      { id: "PE1_LAAL", n: "Programas Especiales I", c: 4, a: "Otro" },
      { id: "ING2_LAAL", n: "Inglés II", c: 4, a: "Idiomas", reqExamen: ["ING1_LAAL"] }
    ]},
    { sem: 3, materias: [
      { id: "QA2_LAAL", n: "Química Analítica II", c: 10, a: "Troncal Académica", reqCurso: ["QA1_LAAL"] },
      { id: "FQG_LAAL", n: "Fisicoquímica General", c: 9, a: "Troncal Académica", reqCurso: ["QGI_LAAL", "CALC2_LAAL", "FIS2_LAAL"] },
      { id: "QO2_LAAL", n: "Química Orgánica II", c: 10, a: "Troncal Académica", reqCurso: ["QO1_LAAL"] },
      { id: "MIC1_LAAL", n: "Microbiología I", c: 9, a: "Troncal Académica", reqCurso: ["ICB_LAAL"] },
      { id: "PIN1_LAAL", n: "Procesos Industriales I", c: 8, a: "Troncal Profesional", reqCurso: ["FIS1_LAAL", "QGI_LAAL"] },
      { id: "SILL_LAAL", n: "Seguridad Industrial y Legislación Laboral", c: 6, a: "General", reqCurso: ["SOL_LAAL"] },
      { id: "ING3_LAAL", n: "Inglés III", c: 4, a: "Idiomas", reqExamen: ["ING2_LAAL"] }
    ]},
    { sem: 4, materias: [
      { id: "FQI_LAAL", n: "Fisicoquímica Industrial", c: 8, a: "Troncal Académica", reqCurso: ["FQG_LAAL"] },
      { id: "CCLP_LAAL", n: "Control de Calidad de Laboratorio y Procesos", c: 8, a: "Troncal Profesional", reqCurso: ["QA1_LAAL", "EST_LAAL"] },
      { id: "MIC2_LAAL", n: "Microbiología II", c: 8, a: "Troncal Académica", reqCurso: ["MIC1_LAAL"] },
      { id: "PIN2_LAAL", n: "Procesos Industriales II", c: 8, a: "Troncal Profesional", reqCurso: ["PIN1_LAAL"] },
      { id: "CLEM_LAAL", n: "Clínica Empresarial", c: 16, a: "Competencias", reqExamen: ["SEM_2"], reqCurso: ["QA2_LAAL", "MIC1_LAAL"] },
      { id: "PE2_LAAL", n: "Programas Especiales II", c: 4, a: "Otro", reqExamen: ["PE1_LAAL"] },
      { id: "ING4_LAAL", n: "Inglés IV", c: 4, a: "Idiomas", reqExamen: ["ING3_LAAL"] }
    ]},
    { sem: 5, materias: [
      { id: "AQA_LAAL", n: "Análisis Químico de los Alimentos", c: 8, a: "Troncal Profesional", reqCurso: ["QA2_LAAL", "QO2_LAAL"] },
      { id: "PFA_LAAL", n: "Propiedades Físicas de los Alimentos", c: 6, a: "Troncal Académica", reqCurso: ["FQI_LAAL"] },
      { id: "AIN_LAAL", n: "Análisis Instrumental", c: 8, a: "Troncal Profesional", reqCurso: ["QA2_LAAL", "FQG_LAAL"] },
      { id: "BIOEST_LAAL", n: "Bioestadística", c: 6, a: "Soporte", reqCurso: ["EST_LAAL"] },
      { id: "NUT1_LAAL", n: "Nutrición I", c: 6, a: "Soporte", reqCurso: ["QO2_LAAL"] },
      { id: "IA1_LAAL", n: "Investigación Aplicada I", c: 7, a: "Competencias", reqCurso: ["CLEM_LAAL", "EST_LAAL"] }
    ]},
    { sem: 6, materias: [
      { id: "AMA_LAAL", n: "Análisis Microbiológico de los Alimentos", c: 8, a: "Troncal Profesional", reqCurso: ["MIC2_LAAL"] },
      { id: "TCO1_LAAL", n: "Tecnologías de la Conservación I", c: 7, a: "Troncal Profesional", reqCurso: ["PFA_LAAL", "MIC2_LAAL"] },
      { id: "OPU1_LAAL", n: "Operaciones Unitarias I", c: 7, a: "Troncal Profesional", reqCurso: ["PIN2_LAAL", "FQI_LAAL"] },
      { id: "NUT2_LAAL", n: "Nutrición II", c: 5, a: "Soporte", reqCurso: ["NUT1_LAAL"] },
      { id: "BTA_LAAL", n: "Biotecnología en los Alimentos", c: 6, a: "Troncal Académica", reqCurso: ["MIC2_LAAL", "QO2_LAAL"] },
      { id: "IA2_LAAL", n: "Investigación Aplicada II", c: 7, a: "Competencias", reqExamen: ["IA1_LAAL"] }
    ]},
    { sem: 7, materias: [
      { id: "TCO2_LAAL", n: "Tecnologías de la Conservación II", c: 7, a: "Troncal Profesional", reqCurso: ["TCO1_LAAL"] },
      { id: "OPU2_LAAL", n: "Operaciones Unitarias II", c: 7, a: "Troncal Profesional", reqCurso: ["OPU1_LAAL"] },
      { id: "EVS_LAAL", n: "Evaluación Sensorial", c: 6, a: "Troncal Profesional", reqCurso: ["BIOEST_LAAL", "AQA_LAAL"] },
      { id: "LANC_LAAL", n: "Legislación Alimentaria y Normativas Certificables", c: 5, a: "General", reqCurso: ["CCLP_LAAL"] },
      { id: "IA3_LAAL", n: "Investigación Aplicada III", c: 7, a: "Competencias", reqExamen: ["IA2_LAAL"] },
      { id: "OPT1_LAAL", n: "Optativa 1", c: 5, a: "Optativa" }
    ]},
    { sem: 8, materias: [
      { id: "TIA_LAAL", n: "Toxicología e Inocuidad Alimentaria", c: 6, a: "Troncal Profesional", reqCurso: ["AQA_LAAL", "AMA_LAAL"] },
      { id: "BPM_LAAL", n: "Inocuidad, BPM y HACCP", c: 6, a: "Troncal Profesional", reqCurso: ["LANC_LAAL", "AMA_LAAL"] },
      { id: "IMP_LAAL", n: "Impacto Ambiental de la Industria / Aguas Residuales", c: 5, a: "Soporte", reqCurso: ["OPU2_LAAL"] },
      { id: "IA4_LAAL", n: "Investigación Aplicada IV (Proyecto Final)", c: 14, a: "Competencias", reqExamen: ["IA3_LAAL", "SEM_6"] },
      { id: "OPT2_LAAL", n: "Optativa 2", c: 5, a: "Optativa" }
    ]}
  ],

  // === Planes de estudios pendientes (solo referencia de nombre, completar por semestre al incorporar) ===
  // "ica_XXXX": [], // Ingeniería en Control y Automática (Departamento de Mecatrónica, Logística y Biomédica)
  // "tmec_XXXX": [], // Tecnólogo en Mecatrónica Industrial (Departamento de Mecatrónica, Logística y Biomédica)
  // "tindm_XXXX": [], // Tecnólogo Industrial Mecánico (Departamento de Mecatrónica, Logística y Biomédica)
  // "idia_XXXX": [], // Licenciatura en Ingeniería de Datos e Inteligencia Artificial (Departamento de Tecnologías de la Información)
  // "tinf_XXXX": [], // Tecnólogo en Informática (Departamento de Tecnologías de la Información)
  // "tads_XXXX": [], // Tecnólogo en Análisis y Desarrollo de Sistemas (Departamento de Tecnologías de la Información)
  // "lctl_XXXX": [], // Licenciatura en Ciencia y Tecnología de Lácteos (Departamento de Alimentos)
  // "tquim_XXXX": [], // Tecnólogo Químico (Departamento de Alimentos)
  // "tmspl_XXXX": [], // Tecnólogo en Manejo de Sistemas de Producción Lechera (Departamento de Alimentos)
  // "tcga_XXXX": [], // Tecnólogo en Ciencias Gastronómicas y de Alimentación (Departamento de Alimentos)
  // "iaam_XXXX": [], // Ingeniería Agroambiental (Departamento de Sostenibilidad Ambiental)
  // "iads_XXXX": [], // Ingeniería en Agua y Desarrollo Sostenible (Departamento de Sostenibilidad Ambiental)
  // "ier_XXXX": [], // Ingeniería en Energías Renovables (Departamento de Sostenibilidad Ambiental)
  // "tca_XXXX": [], // Tecnólogo en Control Ambiental (Departamento de Sostenibilidad Ambiental)
  // "tgeo_XXXX": [], // Tecnicatura en Geoprocesamiento (Departamento de Sostenibilidad Ambiental)
};

export const configuracionSCP: Record<string, SCPConfig> = {
  "1": { campos: ["Ev1", "Ev2", "EC"], pesos: [0.25, 0.35, 0.40] },
  "2": { campos: ["Ev1", "Ev2", "EC"], pesos: [0.30, 0.30, 0.40] },
  "3": { campos: ["Ev1", "Ev2", "Lab", "EC"], pesos: [0.25, 0.35, 0.20, 0.20] },
  "4": { campos: ["Participación", "Trabajo"], pesos: [0.70, 0.30] },
  "5": { campos: ["Ev1", "Ev2", "Ev3"], pesos: [0.30, 0.50, 0.20] },
  "6": { campos: ["Actividades", "Participación"], pesos: [0.60, 0.40] },
  "7": { campos: ["Ev1", "Ev2"], pesos: [0.50, 0.50] },
  "8": { campos: ["Ev1", "Ev2"], pesos: [0.40, 0.60] },
  "9": { campos: ["Teórico-Práctico", "EC"], pesos: [0.70, 0.30] },
  "10": { campos: ["Participación", "Trabajo"], pesos: [0.70, 0.30] },
  "11": { campos: ["Lab", "EC", "Proyecto", "Ev1", "Ev2", "Ev3", "Ev4"], pesos: [0.3, 0.1, 0.2, 0.1, 0.1, 0.1, 0.1] },
  "12": { campos: ["Lab", "EC", "Proyecto"], pesos: [0.30, 0.30, 0.40] }
};
