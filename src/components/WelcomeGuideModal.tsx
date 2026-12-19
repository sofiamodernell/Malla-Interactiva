import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Layers,
  Lock,
  Search,
  X,
} from 'lucide-react';

interface WelcomeGuideModalProps {
  initialStep?: number;
  onClose: () => void;
}

const TOTAL_STEPS = 6;

export default function WelcomeGuideModal({ initialStep = 1, onClose }: WelcomeGuideModalProps) {
  const [welcomeStep, setWelcomeStep] = useState(initialStep);
  const [mockMateriaEstado, setMockMateriaEstado] = useState<number>(0);
  const [mockFocusId, setMockFocusId] = useState<string | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modal-fondo select-none"
    >
      <motion.div
        initial={{ scale: 0.96, y: 12 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.96, y: 12 }}
        className="modal-contenido max-w-2xl h-[510px] sm:h-[490px] max-h-[88dvh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex justify-between items-center mb-3 sm:mb-4 pb-3 border-b border-[var(--border)] shrink-0">
          <div className="flex items-center gap-2">
            <BookOpen size={17} className="text-[var(--utec-cyan)] shrink-0" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[var(--utec-cyan)] tabular-nums">
              Guía de uso · Paso {welcomeStep} de {TOTAL_STEPS}
            </span>
          </div>
          <button
            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text)] px-2 py-1 rounded-[4px] hover:bg-[var(--surface-alt)] transition-colors cursor-pointer"
            onClick={onClose}
          >
            Omitir <X size={14} />
          </button>
        </div>

        {/* Scrollable Fixed-Height Step Body so window size never jumps */}
        <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar pr-1">
          {welcomeStep === 1 && (
            <div className="space-y-3.5 sm:space-y-4">
              <h2>Bienvenido a la Malla Curricular Interactiva</h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                Esta plataforma te permite planificar y hacer seguimiento de tu avance académico en carreras de la{' '}
                <strong className="text-[var(--text)]">Universidad Tecnológica del Uruguay (UTEC)</strong>.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 text-xs">
                <div className="p-3 bg-[var(--surface-alt)] border border-[var(--border)] rounded-[6px]">
                  <strong className="block text-[var(--text)] mb-1">Seguimiento de previas</strong>
                  <span className="text-[var(--text-muted)]">
                    Valida automáticamente requisitos cursada a cursada y examen a examen en tiempo real.
                  </span>
                </div>
                <div className="p-3 bg-[var(--surface-alt)] border border-[var(--border)] rounded-[6px]">
                  <strong className="block text-[var(--text)] mb-1">Priorizador de exámenes</strong>
                  <span className="text-[var(--text-muted)]">
                    Ordena tus materias cursadas según disponibilidad y cuántas asignaturas destraban.
                  </span>
                </div>
                <div className="p-3 bg-[var(--surface-alt)] border border-[var(--border)] rounded-[6px]">
                  <strong className="block text-[var(--text)] mb-1">Estadísticas y SCP</strong>
                  <span className="text-[var(--text-muted)]">
                    Visualizá tu avance por área temática y calculá la nota necesaria para exonerar.
                  </span>
                </div>
                <div className="p-3 bg-[var(--surface-alt)] border border-[var(--border)] rounded-[6px]">
                  <strong className="block text-[var(--text)] mb-1">Exportación y planes</strong>
                  <span className="text-[var(--text-muted)]">
                    Guardá tu progreso por carrera, descargá reportes PDF o compartí mediante enlace.
                  </span>
                </div>
              </div>
            </div>
          )}

          {welcomeStep === 2 && (
            <div className="space-y-3.5 sm:space-y-4">
              <h2>Cómo registrar el estado de una materia</h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                Cada clic sobre una materia habilitada avanza su estado. Las previas de curso habilitan cursar y
                exonerar sin examen; si vas a examen, aplica la regla{' '}
                <strong className="text-[var(--text)]">examen a examen</strong>. Probá haciendo clic en la tarjeta:
              </p>

              <div className="py-4 px-3 sm:px-4 flex flex-col items-center justify-center bg-[var(--surface-alt)] border border-[var(--border)] rounded-[6px] gap-3">
                <div
                  data-area="Ciencias Básicas"
                  className={`materia !w-full !max-w-[260px] !min-h-[92px] ${
                    mockMateriaEstado === 1 ? 'cursada' : ''
                  } ${mockMateriaEstado === 2 ? 'aprobada' : ''}`}
                  onClick={() => setMockMateriaEstado((prev) => (prev + 1) % 3)}
                >
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-[var(--text-muted)] font-medium">Ciencias Básicas</span>
                    {mockMateriaEstado === 1 && (
                      <span className="inline-flex items-center gap-1 font-bold text-[var(--cursada)]">
                        <Clock size={12} /> Cursada
                      </span>
                    )}
                    {mockMateriaEstado === 2 && (
                      <span className="inline-flex items-center gap-1 font-bold text-[var(--success)]">
                        <CheckCircle2 size={12} /> Aprobada
                      </span>
                    )}
                  </div>
                  <span className="materia-name">Física 1</span>
                  <div className="materia-info">
                    <span>7 créditos</span>
                    <span className="text-[11px] font-medium">Clic para cambiar</span>
                  </div>
                </div>

                <div className="w-full max-w-md p-2.5 bg-[var(--surface)] border border-[var(--border)] rounded-[5px] text-xs text-center">
                  {mockMateriaEstado === 0 && (
                    <p className="text-[var(--text-secondary)] m-0">
                      <strong className="text-[var(--text)]">Pendiente:</strong> asignatura disponible para cursar.
                    </p>
                  )}
                  {mockMateriaEstado === 1 && (
                    <p className="text-[var(--cursada)] m-0 font-medium">
                      <strong>Cursada:</strong> curso aprobado, examen pendiente.
                    </p>
                  )}
                  {mockMateriaEstado === 2 && (
                    <p className="text-[var(--success)] m-0 font-medium">
                      <strong>Aprobada:</strong> asignatura completa. Suma +7 créditos al total.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {welcomeStep === 3 && (
            <div className="space-y-3.5 sm:space-y-4">
              <h2>Visualización de previas y correlativas</h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                Al pasar el cursor en escritorio o tocar el botón <strong className="text-[var(--text)]">Previas</strong> en celular,
                la malla resalta qué asignaturas necesitás antes y cuáles se habilitan después:
              </p>

              <div className="p-3 sm:p-4 bg-[var(--surface-alt)] border border-[var(--border)] rounded-[6px] space-y-3">
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 justify-between items-center">
                  <div
                    className={`p-2.5 sm:p-3 border rounded-[6px] text-xs text-center w-full sm:w-40 transition-all ${
                      mockFocusId === 'mat2'
                        ? 'border-[var(--req-color)] bg-[var(--req-bg)] text-[var(--req-color)] font-bold'
                        : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]'
                    }`}
                  >
                    <span className="text-[10px] uppercase tracking-wider block opacity-75">Previa</span>
                    <strong className="block text-xs sm:text-sm mt-0.5">Matemática 1</strong>
                  </div>

                  <ArrowRight size={15} className="text-[var(--text-muted)] rotate-90 sm:rotate-0 shrink-0" />

                  <div
                    className={`p-2.5 sm:p-3 border rounded-[6px] text-xs text-center w-full sm:w-44 transition-all cursor-pointer ${
                      mockFocusId === 'mat2'
                        ? 'border-[var(--utec-cyan)] bg-[var(--utec-cyan-soft)] text-[var(--text)] shadow-sm font-bold'
                        : 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)]'
                    }`}
                    onMouseEnter={() => setMockFocusId('mat2')}
                    onMouseLeave={() => setMockFocusId(null)}
                    onClick={() => setMockFocusId((prev) => (prev === 'mat2' ? null : 'mat2'))}
                  >
                    <span className="text-[10px] uppercase tracking-wider block text-[var(--utec-cyan)] font-bold">
                      Pasá o tocá aquí
                    </span>
                    <strong className="block text-xs sm:text-sm mt-0.5">Matemática 2</strong>
                  </div>

                  <ArrowRight size={15} className="text-[var(--text-muted)] rotate-90 sm:rotate-0 shrink-0" />

                  <div
                    className={`p-2.5 sm:p-3 border rounded-[6px] text-xs text-center w-full sm:w-40 transition-all ${
                      mockFocusId === 'mat2'
                        ? 'border-[var(--utec-cyan)] bg-[var(--post-bg)] text-[var(--utec-cyan)] font-bold'
                        : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]'
                    }`}
                  >
                    <span className="text-[10px] uppercase tracking-wider block opacity-75">Habilita</span>
                    <strong className="block text-xs sm:text-sm mt-0.5">Matemática 3</strong>
                  </div>
                </div>

                <div className="text-xs text-[var(--text-secondary)] space-y-1 pt-2 border-t border-[var(--border)]">
                  <p className="m-0">
                    <strong className="text-[var(--req-color)]">Rojo (Previa):</strong> asignatura requerida para
                    poder cursar o rendir la materia enfocada.
                  </p>
                  <p className="m-0">
                    <strong className="text-[var(--utec-cyan)]">Cian (Habilita):</strong> asignatura que depende
                    de la materia enfocada.
                  </p>
                </div>
              </div>
            </div>
          )}

          {welcomeStep === 4 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Layers size={18} className="text-[var(--utec-cyan)] shrink-0" />
                <h2 className="!m-0">Cómo funciona el Priorizador de exámenes</h2>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed m-0">
                Cuando acumulás varias materias <strong className="text-[var(--cursada)]">Cursadas</strong> (examen
                pendiente), el botón <strong>Priorizador</strong> te ayuda a decidir qué examen rendir primero:
              </p>

              <div className="p-3 bg-[var(--surface-alt)] border border-[var(--border)] rounded-[6px] space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-[var(--border)]">
                  <div>
                    <strong className="text-[var(--text)]">#1 Programación 3</strong>
                    <span className="text-[11px] text-[var(--text-muted)] block">Semestre 4 · Lista para rendir</span>
                  </div>
                  <span className="font-black text-[var(--utec-cyan)] shrink-0">Destraba 1</span>
                </div>
                <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-[var(--border)]">
                  <div>
                    <strong className="text-[var(--text)]">#2 Física 2</strong>
                    <span className="text-[11px] text-[var(--text-muted)] block">Semestre 4 · Lista para rendir</span>
                  </div>
                  <span className="font-bold text-[var(--text-muted)] shrink-0">Semestre anterior</span>
                </div>
                <div className="flex items-center justify-between gap-2 opacity-80">
                  <div>
                    <strong className="text-[var(--text)]">#3 Telemática Industrial</strong>
                    <span className="inline-flex items-center gap-1 text-[11px] text-[var(--req-color)] font-semibold">
                      <Lock size={10} /> Bloqueada por: Programación 3
                    </span>
                  </div>
                  <span className="font-bold text-[var(--req-color)] shrink-0">En espera</span>
                </div>
              </div>

              <ul className="text-xs text-[var(--text-secondary)] space-y-1 m-0 pl-4 list-disc">
                <li>Pone primero los exámenes que ya podés rendir hoy (regla <strong>examen a examen</strong>).</li>
                <li>Prioriza semestres anteriores y materias que destraban más asignaturas.</li>
                <li>Podés tocar cualquiera para ver qué habilita o marcarla aprobada desde ahí mismo.</li>
              </ul>
            </div>
          )}

          {welcomeStep === 5 && (
            <div className="space-y-3">
              <h2>Otras herramientas útiles</h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                También contás con estas utilidades en la barra superior e inferior:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="p-3 bg-[var(--surface-alt)] border border-[var(--border)] rounded-[6px] space-y-1">
                  <div className="flex items-center gap-2">
                    <Search size={16} className="text-[var(--utec-cyan)] shrink-0" />
                    <h3 className="text-xs sm:text-sm font-bold text-[var(--text)] m-0">Disponibles</h3>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed m-0">
                    Listá todas las materias habilitadas para cursar según tu progreso actual.
                  </p>
                </div>
                <div className="p-3 bg-[var(--surface-alt)] border border-[var(--border)] rounded-[6px] space-y-1">
                  <div className="flex items-center gap-2">
                    <BarChart3 size={16} className="text-[var(--utec-cyan)] shrink-0" />
                    <h3 className="text-xs sm:text-sm font-bold text-[var(--text)] m-0">Estadísticas</h3>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed m-0">
                    Consultá gráficos de avance semestral y créditos aprobados por área temática.
                  </p>
                </div>
                <div className="p-3 bg-[var(--surface-alt)] border border-[var(--border)] rounded-[6px] space-y-1">
                  <div className="flex items-center gap-2">
                    <Calculator size={16} className="text-[var(--utec-cyan)] shrink-0" />
                    <h3 className="text-xs sm:text-sm font-bold text-[var(--text)] m-0">Calculadora SCP</h3>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed m-0">
                    Calculá qué calificación necesitás en parciales o entregas para exonerar el curso.
                  </p>
                </div>
                <div className="p-3 bg-[var(--surface-alt)] border border-[var(--border)] rounded-[6px] space-y-1">
                  <div className="flex items-center gap-2">
                    <FileText size={16} className="text-[var(--utec-cyan)] shrink-0" />
                    <h3 className="text-xs sm:text-sm font-bold text-[var(--text)] m-0">Compartir y PDF</h3>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed m-0">
                    Descargá tu reporte por semestre o copiá un enlace directo con tu avance guardado.
                  </p>
                </div>
              </div>
            </div>
          )}

          {welcomeStep === 6 && (
            <div className="space-y-3.5 sm:space-y-4">
              <h2>Todo listo para comenzar</h2>
              <div className="p-3.5 sm:p-4 border border-[var(--cursada-border)] bg-[var(--cursada-bg)] rounded-[6px] text-xs space-y-2 text-[var(--text)]">
                <p className="font-bold uppercase tracking-wider text-[var(--cursada)] m-0">
                  Uso informativo no oficial
                </p>
                <p className="leading-relaxed m-0">
                  Esta plataforma está diseñada únicamente para planificación personal y referencia visual. Ante
                  cualquier duda o discrepancia, consultá el Plan de Estudios y tu escolaridad en el Portal
                  Académico oficial de UTEC.
                </p>
              </div>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed m-0">
                Podés volver a abrir esta guía cuando lo necesites desde <strong>Guía de uso</strong> en la barra
                superior. También podés desplazarte entre semestres usando las flechas izquierda y derecha del
                teclado.
              </p>
            </div>
          )}
        </div>

        {/* Step Footer Navigation */}
        <div className="flex justify-between items-center mt-4 pt-3.5 border-t border-[var(--border)] shrink-0">
          <button
            className={`btn-utec-secondary inline-flex items-center gap-1 sm:gap-1.5 !text-xs !px-3 !py-1.5 sm:!px-4 sm:!py-2 ${
              welcomeStep === 1 ? 'opacity-40 cursor-not-allowed' : ''
            }`}
            disabled={welcomeStep === 1}
            onClick={() => setWelcomeStep((prev) => prev - 1)}
          >
            <ChevronLeft size={14} /> Anterior
          </button>

          <div className="flex gap-1.5 sm:gap-2">
            {[1, 2, 3, 4, 5, 6].map((step) => (
              <button
                key={step}
                onClick={() => setWelcomeStep(step)}
                className={`w-2.5 h-2.5 rounded-[2px] transition-all cursor-pointer ${
                  welcomeStep === step
                    ? 'bg-[var(--utec-cyan)] scale-125'
                    : 'bg-[var(--border-strong)] hover:bg-[var(--text-muted)]'
                }`}
                aria-label={`Ir al paso ${step}`}
              />
            ))}
          </div>

          <button
            className="btn-utec-primary inline-flex items-center gap-1 sm:gap-1.5 !text-xs !px-3 !py-1.5 sm:!px-4 sm:!py-2"
            onClick={() => {
              if (welcomeStep === TOTAL_STEPS) {
                onClose();
              } else {
                setWelcomeStep((prev) => prev + 1);
              }
            }}
          >
            {welcomeStep === TOTAL_STEPS ? (
              <>
                Comenzar <Check size={14} />
              </>
            ) : (
              <>
                Siguiente <ChevronRight size={14} />
              </>
            )}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
