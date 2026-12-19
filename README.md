<div align="center">

# Malla Curricular Interactiva · UTEC

**Planificador académico interactivo, priorizador de exámenes y simulador de escolaridad para carreras de la Universidad Tecnológica del Uruguay (UTEC).**

[![Demo en vivo](https://img.shields.io/badge/Demo-GitHub%20Pages-00A9E0?style=for-the-badge&logo=githubpages&logoColor=white)](https://sofiamodernell.github.io/Malla-Interactiva/)
[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

[Ver demo en línea](https://sofiamodernell.github.io/Malla-Interactiva/) · [Funcionalidades](#-funcionalidades-principales) · [Carreras incluidas](#-carreras-y-departamentos-incluidos) · [Instalación local](#-instalación-y-desarrollo-local) · [Subir a GitHub](#-checklist-antes-de-subir-a-github)

</div>

---

## Sobre el proyecto

**Malla Curricular Interactiva · UTEC** permite visualizar tu plan de estudios semestre a semestre, registrar asignaturas como *Pendiente*, *Cursada* o *Aprobada*, validar previas en tiempo real (incluyendo la regla de **examen a examen** y exoneración) y decidir qué exámenes rendir primero para destrabar el resto de la carrera.

Todo el progreso académico, las optativas personalizadas y las notas por semestre se guardan localmente en el navegador (`localStorage`), sin requerir registro obligatorio.

---

## Carreras y departamentos incluidos

La interfaz sigue la paleta, tipografía e identidad visual oficial del **Manual de Marca UTEC v2.1**, con los 5 departamentos académicos:

| Departamento | Color | Planes cargados y disponibles | Carreras con firma lista (plan pendiente) |
| :--- | :---: | :--- | :--- |
| **Mecatrónica, Logística y Biomédica** | `#DF2B31` | • Ingeniería en Mecatrónica (`imec_2023`, Plan 2023)<br>• Ingeniería Biomédica (`ibio_2021`, Plan 2021)<br>• Ingeniería en Logística (`ilog`, 434 cr. ref.) | Ingeniería en Control y Automática, Tecnólogo en Mecatrónica Industrial, Tecnólogo Industrial Mecánico |
| **Tecnologías de la Información** | `#184897` | • Licenciatura en Tecnologías de la Información (`lti_2024`, Plan 2024) | Licenciatura en Ingeniería de Datos e IA, Tecnólogo en Informática, Tecnólogo en Análisis y Desarrollo de Sistemas |
| **Innovación y Emprendimientos** | `#F6CA21` | • Licenciatura en Jazz y Música Creativa (`Plan 2025`, Res. CDC N° 340/25):<br>&nbsp;&nbsp;— Performance Musical (`ljmc_2025_perf`, 360 cr.)<br>&nbsp;&nbsp;— Composición y Arreglos (`ljmc_2025_comp`, 360 cr.)<br>&nbsp;&nbsp;— Sonido y Producción Musical (`ljmc_2025_son`, 360 cr.) | — |
| **Alimentos** | `#DE7A27` | • Licenciatura en Análisis Alimentario (`laal_2022`, Plan 2022, 362 cr. ref.) | Licenciatura en Ciencia y Tecnología de Lácteos, Tecnólogo Químico, Tecnólogo en Manejo de Sistemas de Producción Lechera, Tecnólogo en Ciencias Gastronómicas y de Alimentación |
| **Sostenibilidad Ambiental** | `#86BB4C` | — | Ingeniería Agroambiental, Ingeniería en Agua y Desarrollo Sostenible, Ingeniería en Energías Renovables, Tecnólogo en Control Ambiental, Tecnicatura en Geoprocesamiento |

> **¿Querés sumar otra carrera?** Podés enviarnos el plan oficial o abrir un Pull Request agregando su definición en `src/data.ts`.

---

## Funcionalidades principales

### Seguimiento académico y previas
- **Ciclo de estados por clic:** *Pendiente → Cursada → Aprobada*, con cálculo automático de créditos, porcentaje de avance y confeti al completar el plan.
- **Validación estricta de previas:** Distingue requisitos de cursada (`reqCurso`), requisitos de examen/aprobación (`reqExamen`), bloques por semestre (`SEM_1`, `SEM1-5`) y unidades curriculares anuales (`anualId`).
- **Exoneración vs. Examen a examen:** Al intentar aprobar una materia con previas en *Cursada*, advierte qué examen falta rendir según la regla examen-a-examen, pero permite registrarla directamente si fue exonerada sin examen.
- **Protección al desmarcar:** Antes de quitar una aprobación que sostiene materias dependientes, muestra el impacto en cascada y preserva materias exoneradas válidas.
- **Resaltado e inspector de correlativas:** Al pasar el cursor (desktop) o abrir el inspector de conexiones (móvil/desktop) se destacan previas requeridas y asignaturas que desbloquea.

### Planificación y análisis
- **Priorizador de exámenes:** Analiza automáticamente las materias en *Cursada* que actúan como cuello de botella, separa cuáles están **listas para rendir** de las **bloqueadas por otra previa en examen**, ordena por prioridad real de avance (semestre e impacto directo/en cascada) y permite aprobarlas o ubicarlas en la malla.
- **Panel flotante de estadísticas:** Gráficos interactivos con Recharts (dona de créditos, desglose por área temática con acordeón de materias y avance por semestre o acumulado).
- **Materias disponibles:** Lista filtrable y buscable con todas las asignaturas ya habilitadas para cursar.
- **Calculadora SCP:** Calcula el puntaje acumulado y la nota mínima necesaria en la última instancia para aprobar, exonerar o pasar a tutoría según 12 esquemas de evaluación UTEC.

### Personalización, respaldo y UX
- **Optativas editables:** Renombrá cualquier espacio con área `Optativa` y ajustá sus créditos; los cambios se reflejan en métricas, enlaces compartidos y PDF.
- **Notas y aprobación por semestre:** Bloc de notas editable por columna y botón rápido para aprobar semestres completos validando previas externas.
- **Exportación y respaldo:** Generación de **reporte PDF** local (`jsPDF` + `jspdf-autotable`), **enlace portable** (`?data=...` en Base64 UTF-8) y **respaldo en archivo `.json`** (exportar/importar estados, notas y optativas).
- **Guía de uso de 6 pasos y diseño responsivo:** Navegación por columnas en escritorio (incluyendo flechas `←` / `→` y `Esc`) y selector rápido por semestre en móviles.
- **Métricas opcionales con Firebase:** Contador global de visitas y usuarios en línea mediante Firestore, más acceso administrativo opcional con Google Auth.

---

## Stack tecnológico

| Capa | Tecnologías |
| :--- | :--- |
| **Core** | React 19, TypeScript ~5.8, Vite 6 |
| **Estilos y UI** | Tailwind CSS 4, Motion, Lucide React, Canvas Confetti |
| **Visualización y PDF** | Recharts, jsPDF, jspdf-autotable |
| **Backend opcional** | Firebase (Cloud Firestore + Authentication) |

---

## Estructura del proyecto

```text
Malla-Interactiva/
├── .github/workflows/deploy.yml       # Build y despliegue automático en GitHub Pages
├── public/
│   ├── .nojekyll
│   ├── assets/aistudio/               # Logo UTEC, trama mosaico SVG y PDFs de referencia
│   └── fonts/                         # Tipografías institucionales UTECtxt
├── src/
│   ├── components/                    # Componentes modulares de UI y modales
│   │   ├── BlockedNoticeModal.tsx
│   │   ├── CalculatorModal.tsx
│   │   ├── ConnectionsModal.tsx
│   │   ├── ContactModal.tsx
│   │   ├── DisponiblesModal.tsx
│   │   ├── ExamPrioritizerModal.tsx
│   │   ├── FloatingStatsPanel.tsx
│   │   ├── FooterSection.tsx
│   │   ├── HeaderBar.tsx
│   │   ├── HeroBanner.tsx
│   │   ├── MateriaCard.tsx
│   │   ├── MobileNavBars.tsx
│   │   ├── OptativaEditModal.tsx
│   │   ├── PdfExportModal.tsx
│   │   ├── ResetConfirmModal.tsx
│   │   ├── SemesterColumn.tsx
│   │   ├── StatsBar.tsx
│   │   ├── UnmarkConfirmModal.tsx
│   │   └── WelcomeGuideModal.tsx
│   ├── hooks/
│   │   ├── useCurriculumProgress.ts   # Estado académico, previas, créditos, URL y optativas
│   │   └── usePresenceAndVisits.ts    # Presencia en tiempo real y contador de visitas
│   ├── lib/
│   │   ├── pdfExport.ts               # Generador de reporte PDF con jsPDF
│   │   └── storage.ts                 # Serialización segura de localStorage y ?data=
│   ├── App.tsx                        # Orquestación principal y atajos de teclado
│   ├── data.ts                        # Departamentos, carreras, mallas curriculares y SCP
│   ├── firebase.ts                    # Inicialización de Firestore y Auth
│   ├── index.css                      # Tokens UTEC, rayas de área y estilos responsivos
│   ├── types.ts                       # Definiciones TypeScript
│   └── utils.ts                       # Motor de previas y algoritmo del Priorizador de exámenes
├── .env.example                       # Plantilla de variables de entorno
├── firebase-blueprint.json            # Esquema de colecciones Firestore
├── firestore.rules                    # Reglas de seguridad de Firestore
├── package.json
└── vite.config.ts
```

---

## Instalación y desarrollo local

**Requisitos:** Node.js `20+` y `npm`.

```bash
git clone https://github.com/sofiamodernell/Malla-Interactiva.git
cd Malla-Interactiva
npm install
npm run dev
```

La aplicación se inicia en `http://localhost:3000/`.

### Scripts disponibles

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Inicia el servidor de desarrollo Vite en el puerto `3000` |
| `npm run build` | Compila el bundle de producción en `dist/` |
| `npm run preview` | Sirve localmente la build generada en `dist/` |
| `npm run lint` | Ejecuta verificación estricta de tipos con `tsc --noEmit` |
| `npm run clean` | Elimina la carpeta `dist/` |

---

## Despliegue en GitHub Pages y Firebase

La app funciona 100% en el navegador aunque no configures Firebase. Si querés habilitar el contador global de visitas y presencia en línea en tu fork:

1. Creá un proyecto en [Firebase Console](https://console.firebase.google.com/) con **Cloud Firestore** y **Authentication (Google)**.
2. Cargá las variables `VITE_FIREBASE_*` (detalladas en `.env.example`) como **Repository Secrets** en GitHub.
3. Publicá `firestore.rules` ajustando el correo administrador dentro de `isAdmin()`.
4. Al hacer `push` a `main`, el workflow `.github/workflows/deploy.yml` compila y publica automáticamente en GitHub Pages (`base: '/Malla-Interactiva/'` cuando `GITHUB_ACTIONS=true`).

---

## Aviso legal, colaboración y créditos

> **Herramienta independiente y no oficial** creada con fines orientativos y de planificación estudiantil. Verificá siempre tu escolaridad y previas vigentes en el Portal Académico oficial de UTEC.

- **Autora:** Sofía Modernell (Ingeniería en Mecatrónica, UTEC) — [sofia.modernell@estudiantes.utec.edu.uy](mailto:sofia.modernell@estudiantes.utec.edu.uy)
- **Inspiración:** [Mallas Curriculares LabComp](https://mallas.labcomp.cl/) (UTFSM)
