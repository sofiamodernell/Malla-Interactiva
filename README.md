# Malla Curricular Interactiva · UTEC

Aplicación web interactiva para planificar y hacer seguimiento del avance académico en carreras de la **Universidad Tecnológica del Uruguay (UTEC)**.

Permite marcar el estado de cada asignatura (*pendiente*, *cursada* o *aprobada*), validar previas de curso y examen en tiempo real, consultar materias desbloqueadas, calcular notas por Sistema de Calificación por Parciales (SCP), guardar notas por semestre, compartir progreso por enlace y exportar reportes en PDF.

> **Demo en línea:** [sofiamodernell.github.io/Malla-Interactiva](https://sofiamodernell.github.io/Malla-Interactiva/)

---

## Carreras y departamentos incluidos

La plataforma adopta la paleta, tipografía e identidad visual oficial del **Manual de Marca UTEC v2.1**, incluyendo los 5 departamentos académicos con sus colores e isotipos institucionales:

| Departamento | Color oficial | Carreras con plan cargado | Carreras con firma lista (plan pendiente) |
| :--- | :--- | :--- | :--- |
| **Mecatrónica, Logística y Biomédica** | `#DF2B31` | Ingeniería Mecatrónica (`imec_2023`), Ingeniería Biomédica (`ibio_2021`) | Ingeniería en Logística, Ingeniería en Control y Automática, Tecnólogo en Mecatrónica Industrial, Tecnólogo Industrial Mecánico |
| **Tecnologías de la Información** | `#184897` | Licenciatura en Tecnologías de la Información (`lti_2024`) | Ingeniería en Ciencia de Datos e IA, Licenciatura en Análisis Alimentario / Ciencia de Datos |
| **Alimentos** | `#DE7A27` | — | Ingeniería Agroambiental / Alimentos, Tecnólogo en Manejo de Sistemas de Producción Lechera, Licenciatura en Ciencia y Tecnología de Lácteos |
| **Innovación y Emprendimientos** | `#F6CA21` | — | Licenciatura en Ingeniería de Medios, Tecnólogo en Jazz y Música Creativa |
| **Sostenibilidad Ambiental** | `#86BB4C` | — | Ingeniería en Agua y Desarrollo Sostenible, Ingeniería en Energías Renovables, Tecnólogo en Riesgos Ambientales |

---

## Funcionalidades principales

- **Seguimiento por estado y previas:** Tres estados por clic (*Pendiente → Cursada → Aprobada*), validación automática de `reqCurso` y `reqExamen`, y soporte para asignaturas anuales (`anualId`) que suman créditos únicamente al aprobar todas sus partes.
- **Aprobación rápida y notas por semestre:** Botón para aprobar semestres completos (verificando previas externas) y bloc de notas editable por semestre persistido en `localStorage`.
- **Resaltado de correlativas:** Al pasar el cursor sobre una materia se destacan visualmente sus previas requeridas y las asignaturas posteriores que desbloquea.
- **Materias disponibles y guía interactiva:** Buscador de asignaturas ya habilitadas para cursar y guía interactiva de 5 pasos con tamaño fijo adaptado a escritorio y móvil.
- **Calculadora de notas SCP:** Soporta 12 esquemas de evaluación UTEC y calcula automáticamente la nota mínima necesaria en la última instancia evaluativa (exoneración, examen reglamentado o tutoría).
- **Exportación y respaldo:** Enlace portable codificado en Base64 y descarga de reporte PDF generado localmente con `jsPDF` y `jspdf-autotable`.
- **Diseño responsivo desktop + mobile:** Barra superior institucional con menú horizontal en pantallas `>= 768px` y menú desplegable en dispositivos móviles, selector rápido de semestres en mobile y botón **Reiniciar** ubicado junto a la barra inferior de progreso con confirmación previa.
- **Métricas en tiempo real (Firebase):** Contador global de visitas y sesiones concurrentes mediante Firestore, con sesión generada por CSPRNG (`crypto.randomUUID`).

---

## Stack tecnológico

- **Frontend:** React 19, TypeScript, Vite 6
- **Estilos y UI:** Tailwind CSS 4, Motion, Lucide React, Canvas Confetti
- **Documentos PDF:** `jsPDF` + `jspdf-autotable`
- **Backend / Métricas:** Firebase Firestore y Firebase Auth (Google Sign-In administrativo)

---

## Estructura del proyecto

```text
Malla-Interactiva/
├── .github/workflows/deploy.yml   # Build y publicación automática en GitHub Pages
├── public/
│   ├── .nojekyll
│   ├── assets/aistudio/
│   │   ├── Logo-UTEC_RGB_17daf5c6.png
│   │   └── trama-hero-mosaico_ee0195c5.svg
│   └── fonts/                     # Tipografías institucionales UTECtxt y UTECBrand
├── src/
│   ├── App.tsx                    # Interfaz principal, mallas, modales y lógica de estado
│   ├── data.ts                    # Departamentos, firmas de carreras, planes de estudio y SCP
│   ├── firebase.ts                # Inicialización de Firestore/Auth y manejo estructurado de errores
│   ├── index.css                  # Variables UTEC, estilos globales y diseño responsivo
│   ├── main.tsx                   # Punto de entrada y registro de fuentes @font-face
│   ├── types.ts                   # Tipos TypeScript (Materia, Semestre, SCPConfig, MateriaEstado)
│   └── utils.ts                   # Resolución de previas por materia, anualId o semestre
├── firebase-applet-config.json    # Configuración cliente de Firebase 
├── firebase-blueprint.json        # Esquema declarativo de colecciones Firestore
├── firestore.rules                # Reglas de seguridad endurecidas de Firestore
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Instalación y desarrollo local

Requisitos: **Node.js 20+** y **npm**.

```bash
git clone https://github.com/sofiamodernell/Malla-Interactiva.git
cd Malla-Interactiva
npm install
npm run dev
```

La aplicación queda disponible en `http://localhost:3000/Malla-Interactiva/`.

### Scripts disponibles

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Inicia el servidor de desarrollo Vite en el puerto `3000` |
| `npm run build` | Genera el paquete de producción en `dist/` |
| `npm run preview` | Sirve localmente la build generada en `dist/` |
| `npm run lint` | Ejecuta validación estricta de tipos con `tsc --noEmit` |
| `npm run clean` | Elimina la carpeta `dist/` |

---

## Configuración de Firebase y despliegue

La aplicación utiliza Firestore exclusivamente para `/stats/counters` (contador de visitas), `/presence/{sessionId}` (sesiones activas) y `/admins/{userId}` (acceso administrativo opcional). El progreso académico y las notas del estudiante se almacenan únicamente en el navegador (`localStorage`).

Para usar tu propio proyecto Firebase en un fork:
1. Creá un proyecto en [Firebase Console](https://console.firebase.google.com/) con **Cloud Firestore** y **Authentication (Google)**.
2. Cargá las variables `VITE_FIREBASE_*` (indicadas en `.env.example`) como **GitHub Repository Secrets** o reemplazá `firebase-applet-config.json`.
3. Publicá `firestore.rules` en tu proyecto (ajustando el correo administrador dentro de `isAdmin()`).
4. Al hacer `push` a `main`, `.github/workflows/deploy.yml` compila y publica automáticamente en GitHub Pages (`base: '/Malla-Interactiva/'` en `vite.config.ts`).

---

## Colaboración y contacto

¿Querés que aparezca otra carrera de UTEC o aportar planes de estudio y mejoras?  
Escribí a **sofia.modernell@estudiantes.utec.edu.uy**

---

## Aviso legal y créditos

Herramienta **independiente y no oficial** creada con fines orientativos y de planificación estudiantil. Verificá siempre tu escolaridad y previas vigentes en el Portal Académico oficial de UTEC.

- **Autora:** Sofía Modernell (Ingeniería Mecatrónica, UTEC)
- **Inspiración:** [Mallas Curriculares LabComp](https://mallas.labcomp.cl/) (UTFSM)
