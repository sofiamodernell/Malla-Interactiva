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
 * Departamentos oficiales 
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
    plan: 'Plan pendiente',
    departmentId: 'mlb',
    department: DEPARTAMENTOS_UTEC.mlb.nombre,
    departmentColor: DEPARTAMENTOS_UTEC.mlb.color,
    firma: {
      textoRegular: 'Ingeniería en',
      textoBold: 'Logística',
      isologoColor: DEPARTAMENTOS_UTEC.mlb.color,
      varianteLogo: 'isotipo_circular_blanco',
    },
    disponible: false,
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
  laal: {
    id: 'laal',
    prefix: 'Licenciatura en',
    name: 'Análisis Alimentario',
    plan: 'Plan pendiente',
    departmentId: 'alimentos',
    department: DEPARTAMENTOS_UTEC.alimentos.nombre,
    departmentColor: DEPARTAMENTOS_UTEC.alimentos.color,
    firma: {
      textoRegular: 'Licenciatura en',
      textoBold: 'Análisis Alimentario',
      isologoColor: DEPARTAMENTOS_UTEC.alimentos.color,
      varianteLogo: 'isotipo_circular_blanco',
    },
    disponible: false,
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
  ljmc: {
    id: 'ljmc',
    prefix: 'Licenciatura en',
    name: 'Jazz y Música Creativa',
    plan: 'Plan pendiente',
    departmentId: 'innovacion',
    department: DEPARTAMENTOS_UTEC.innovacion.nombre,
    departmentColor: DEPARTAMENTOS_UTEC.innovacion.color,
    firma: {
      textoRegular: 'Licenciatura en',
      textoBold: 'Jazz y Música Creativa',
      isologoColor: DEPARTAMENTOS_UTEC.innovacion.color,
      varianteLogo: 'isotipo_circular_blanco',
    },
    disponible: false,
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
  "lti_2024": {
    titulo: "LTI_PLAN_2024",
    subtitulo: "LICENCIATURA_TECNOLOGÍAS_DE_LA_INFORMACIÓN // UTEC",
    logo: "lti_logo.png",
    departamento: "ti",
  },

  // === Carreras con plan de estudios pendiente (descomentar al cargar plan) ===
  // "ilog_XXXX": { titulo: "ILOG_PLAN_XXXX", subtitulo: "INGENIERÍA_EN_LOGÍSTICA // UTEC", departamento: "mlb" },
  // "ica_XXXX": { titulo: "ICA_PLAN_XXXX", subtitulo: "INGENIERÍA_EN_CONTROL_Y_AUTOMÁTICA // UTEC", departamento: "mlb" },
  // "tmec_XXXX": { titulo: "TMEC_PLAN_XXXX", subtitulo: "TECNÓLOGO_EN_MECATRÓNICA_INDUSTRIAL // UTEC", departamento: "mlb" },
  // "tindm_XXXX": { titulo: "TINDM_PLAN_XXXX", subtitulo: "TECNÓLOGO_INDUSTRIAL_MECÁNICO // UTEC", departamento: "mlb" },
  // "idia_XXXX": { titulo: "IDIA_PLAN_XXXX", subtitulo: "LICENCIATURA_EN_INGENIERÍA_DE_DATOS_E_IA // UTEC", departamento: "ti" },
  // "tinf_XXXX": { titulo: "TINF_PLAN_XXXX", subtitulo: "TECNÓLOGO_EN_INFORMÁTICA // UTEC", departamento: "ti" },
  // "tads_XXXX": { titulo: "TADS_PLAN_XXXX", subtitulo: "TECNÓLOGO_EN_ANÁLISIS_Y_DESARROLLO_DE_SISTEMAS // UTEC", departamento: "ti" },
  // "laal_XXXX": { titulo: "LAAL_PLAN_XXXX", subtitulo: "LICENCIATURA_EN_ANÁLISIS_ALIMENTARIO // UTEC", departamento: "alimentos" },
  // "lctl_XXXX": { titulo: "LCTL_PLAN_XXXX", subtitulo: "LICENCIATURA_EN_CIENCIA_Y_TECNOLOGÍA_DE_LÁCTEOS // UTEC", departamento: "alimentos" },
  // "tquim_XXXX": { titulo: "TQUIM_PLAN_XXXX", subtitulo: "TECNÓLOGO_QUÍMICO // UTEC", departamento: "alimentos" },
  // "tmspl_XXXX": { titulo: "TMSPL_PLAN_XXXX", subtitulo: "TECNÓLOGO_EN_MANEJO_DE_SISTEMAS_DE_PRODUCCIÓN_LECHERA // UTEC", departamento: "alimentos" },
  // "tcga_XXXX": { titulo: "TCGA_PLAN_XXXX", subtitulo: "TECNÓLOGO_EN_CIENCIAS_GASTRONÓMICAS_Y_DE_ALIMENTACIÓN // UTEC", departamento: "alimentos" },
  // "iaam_XXXX": { titulo: "IAAM_PLAN_XXXX", subtitulo: "INGENIERÍA_AGROAMBIENTAL // UTEC", departamento: "ambiental" },
  // "iads_XXXX": { titulo: "IADS_PLAN_XXXX", subtitulo: "INGENIERÍA_EN_AGUA_Y_DESARROLLO_SOSTENIBLE // UTEC", departamento: "ambiental" },
  // "ier_XXXX": { titulo: "IER_PLAN_XXXX", subtitulo: "INGENIERÍA_EN_ENERGÍAS_RENOVABLES // UTEC", departamento: "ambiental" },
  // "tca_XXXX": { titulo: "TCA_PLAN_XXXX", subtitulo: "TECNÓLOGO_EN_CONTROL_AMBIENTAL // UTEC", departamento: "ambiental" },
  // "tgeo_XXXX": { titulo: "TGEO_PLAN_XXXX", subtitulo: "TECNICATURA_EN_GEOPROCESAMIENTO // UTEC", departamento: "ambiental" },
  // "ljmc_XXXX": { titulo: "LJMC_PLAN_XXXX", subtitulo: "LICENCIATURA_EN_JAZZ_Y_MÚSICA_CREATIVA // UTEC", departamento: "innovacion" },
};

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
      { id: "MNPI", n: "Métodos Númericos para Ingeniería", c: 7, a: "Soporte", reqCurso: ["MAT4"], reqExamen:["SEM_6"]},
      { id: "PRDS", n: "Procesamiento de Señales", c: 7, a: "Telemática", reqExamen:["SEM_6"]},
      { id: "MDSA", n: "Mantenimiento de Sistemas Automaizados", c: 6, a: "Mecánica", reqCurso: ["SEMB"], reqExamen:["SEM_6"]},
      { id: "SCAP", n: "Sistemas de Control Aplicados ", c: 7, a: "Mecatrónica", reqCurso: ["EPOT"], reqExamen:["SEM_6"]},
      { id: "TDM2", n: "Tecnologías de Materiales 2", c: 6, a: "Mecánica", reqExamen: ["SEM_6"] },
      { id: "ING8", n: "Inglés 8", c: 4, a: "Idiomas", reqExamen:["ING7"] },
      { id: "PE8", n: "Programas Especiales 8", c: 2, a: "Otro", reqExamen:["PE7"] }
    ]},
    { sem: 9, materias: [
      { id: "DMEC", n: "Diseño Mecatónico", c: 7, a: "Mecatrónica", reqCurso: ["SCAP","MDSA"], reqExamen: ["SEM_7"] },
      { id: "RBIN", n: "Robótica Industrial ", c: 7, a: "Mecatrónica", reqCurso: ["SCAP"] , reqExamen:["SEM_7"]},
      { id: "MIAC", n: "Manufactura Asistida por Computador ", c: 5, a: "Soporte", reqExamen:["SEM_7"] },
      { id: "CPIN", n: "Costos para Ingeniería ", c: 5, a: "Soporte" , reqExamen:["SEM_7"]},
      { id: "OPT1", n: "Optativa 1", c: 6, a: "Optativa", reqExamen:["SEM_7"] },
      { id: "PFG1", n: "Proyecto Final de Grado 1", c: 8, a: "Competencias" , reqExamen:["SEM_8"]},
      { id: "ING9", n: "Inglés 9", c: 4, a: "Idiomas", reqExamen:["ING8"] },
      { id: "PE9", n: "Programas Especiales 9", c: 2, a: "Otro", reqExamen:["PE8"] }
    ]},
    { sem: 10, materias: [
      { id: "GCAL", n: "Gestion de Calidad", c: 5, a: "Soporte" , reqExamen:["SEM_8"]},
      { id: "GIAM", n: "Gestion de Impacto Ambiental ", c: 5, a: "Soporte" , reqExamen:["SEM_8"]},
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
      { id: "IMC_IBIO", n: "Instrumentación Médica Complemplementaria", c: 10, a: "General", reqCurso: ["ETEC_IBIO", "IHOS_IBIO", "EFIS_IBIO","IMED_IBIO"] },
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
      { id: "HSAM_IBIO", n: "Higiene y Seguidad en Ambientes Hospitarios", c: 5, a: "Soporte", reqCurso:["FIP_IBIO","LEGS_IBIO"] },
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

  // === Planes de estudios pendientes (solo referencia de nombre, completar por semestre al incorporar) ===
  // "ilog_XXXX": [], // Ingeniería en Logística (Departamento de Mecatrónica, Logística y Biomédica)
  // "ica_XXXX": [], // Ingeniería en Control y Automática (Departamento de Mecatrónica, Logística y Biomédica)
  // "tmec_XXXX": [], // Tecnólogo en Mecatrónica Industrial (Departamento de Mecatrónica, Logística y Biomédica)
  // "tindm_XXXX": [], // Tecnólogo Industrial Mecánico (Departamento de Mecatrónica, Logística y Biomédica)
  // "idia_XXXX": [], // Licenciatura en Ingeniería de Datos e Inteligencia Artificial (Departamento de Tecnologías de la Información)
  // "tinf_XXXX": [], // Tecnólogo en Informática (Departamento de Tecnologías de la Información)
  // "tads_XXXX": [], // Tecnólogo en Análisis y Desarrollo de Sistemas (Departamento de Tecnologías de la Información)
  // "laal_XXXX": [], // Licenciatura en Análisis Alimentario (Departamento de Alimentos)
  // "lctl_XXXX": [], // Licenciatura en Ciencia y Tecnología de Lácteos (Departamento de Alimentos)
  // "tquim_XXXX": [], // Tecnólogo Químico (Departamento de Alimentos)
  // "tmspl_XXXX": [], // Tecnólogo en Manejo de Sistemas de Producción Lechera (Departamento de Alimentos)
  // "tcga_XXXX": [], // Tecnólogo en Ciencias Gastronómicas y de Alimentación (Departamento de Alimentos)
  // "iaam_XXXX": [], // Ingeniería Agroambiental (Departamento de Sostenibilidad Ambiental)
  // "iads_XXXX": [], // Ingeniería en Agua y Desarrollo Sostenible (Departamento de Sostenibilidad Ambiental)
  // "ier_XXXX": [], // Ingeniería en Energías Renovables (Departamento de Sostenibilidad Ambiental)
  // "tca_XXXX": [], // Tecnólogo en Control Ambiental (Departamento de Sostenibilidad Ambiental)
  // "tgeo_XXXX": [], // Tecnicatura en Geoprocesamiento (Departamento de Sostenibilidad Ambiental)
  // "ljmc_XXXX": [], // Licenciatura en Jazz y Música Creativa (Departamento de Innovación y Emprendimientos)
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
