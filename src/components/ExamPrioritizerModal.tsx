import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Layers,
  Lock,
  X,
} from 'lucide-react';
import { BottleneckItem } from '../utils';
import { Materia } from '../types';

interface ExamPrioritizerModalProps {
  bottlenecks: BottleneckItem[];
  initialFocusId?: string | null;
  onApproveExam: (m: Materia) => void;
  onLocateInGrid: (m: Materia, sem: number) => void;
  onClose: () => void;
}

export default function ExamPrioritizerModal({
  bottlenecks,
  initialFocusId,
  onApproveExam,
  onLocateInGrid,
  onClose,
}: ExamPrioritizerModalProps) {
  const cursadasItems = useMemo(
    () => bottlenecks.filter((b) => b.status === 'cursada'),
    [bottlenecks]
  );

  const [expandedId, setExpandedId] = useState<string | null>(() =>
    initialFocusId && cursadasItems.some((b) => b.materia.id === initialFocusId)
      ? initialFocusId
      : null
  );

  useEffect(() => {
    if (initialFocusId && cursadasItems.some((b) => b.materia.id === initialFocusId)) {
      setExpandedId(initialFocusId);
    }
  }, [initialFocusId, cursadasItems]);

  const readyCount = useMemo(
    () => cursadasItems.filter((b) => b.canTakeExamNow).length,
    [cursadasItems]
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modal-fondo"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.96, y: 12 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.96, y: 12 }}
        className="modal-contenido max-w-xl h-[540px] sm:h-[580px] max-h-[88dvh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3 pb-3 border-b border-[var(--border)] shrink-0">
          <div className="min-w-0">
            <h2>
              <Layers size={19} className="text-[var(--utec-cyan)] shrink-0" />
              <span>Priorizador de exámenes</span>
            </h2>
            <p className="text-xs text-[var(--text-muted)] m-0 mt-1">
              Qué materia cursada te conviene rendir primero según disponibilidad y previas que destraba.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-[4px] hover:bg-[var(--surface-alt)] text-[var(--text-muted)] cursor-pointer shrink-0"
            aria-label="Cerrar"
          >
            <X size={18} />
          </button>
        </div>

        {/* Summary Metric */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 shrink-0 text-xs">
          <span className="inline-flex items-center gap-1.5 font-bold text-[var(--cursada)] tabular-nums">
            <Clock size={13} />
            <span>
              {cursadasItems.length}{' '}
              {cursadasItems.length === 1 ? 'materia cursada' : 'materias cursadas'}
            </span>
          </span>

          <span className="text-[11px] text-[var(--text-muted)] tabular-nums">
            {readyCount} de {cursadasItems.length} con examen habilitado ahora
          </span>
        </div>

        {/* Ranked List */}
        <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar pr-1">
          {cursadasItems.length === 0 ? (
            <div className="p-8 border border-dashed border-[var(--border-strong)] rounded-[6px] text-center space-y-2">
              <p className="text-sm font-semibold text-[var(--text)] m-0">
                No tenés materias Cursadas con examen pendiente.
              </p>
              <p className="text-xs text-[var(--text-muted)] m-0 leading-relaxed">
                Marcá asignaturas como Cursada en la malla para ver en qué orden te conviene rendir sus exámenes.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
              {cursadasItems.map((item, idx) => {
                const isExpanded = expandedId === item.materia.id;
                const isExamLocked = !item.canTakeExamNow;
                const extraCascade = Math.max(0, item.cascadeCount - item.immediateCount);

                return (
                  <div key={item.materia.id} className={`py-2.5 ${isExamLocked ? 'opacity-80' : ''}`}>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId((prev) => (prev === item.materia.id ? null : item.materia.id))
                      }
                      aria-expanded={isExpanded}
                      className="w-full text-left flex items-start justify-between gap-3 cursor-pointer group"
                    >
                      <div className="flex items-start gap-2 min-w-0">
                        <span className="text-xs font-black text-[var(--text-muted)] tabular-nums w-6 shrink-0 pt-0.5">
                          #{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            {isExpanded ? (
                              <ChevronDown size={14} className="text-[var(--utec-cyan)] shrink-0" />
                            ) : (
                              <ChevronRight
                                size={14}
                                className="text-[var(--text-muted)] group-hover:text-[var(--utec-cyan)] shrink-0"
                              />
                            )}
                            <span className="text-xs sm:text-sm font-bold text-[var(--text)] truncate">
                              {item.materia.n}
                            </span>
                          </div>

                          <div className="text-[11px] text-[var(--text-muted)] pl-5 mt-0.5 tabular-nums">
                            Semestre {item.sem} · {item.materia.c} cr.
                          </div>

                          {isExamLocked && (
                            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--req-color)] pl-5 mt-1">
                              <Lock size={11} className="shrink-0" />
                              <span className="truncate">
                                Bloqueada por: {item.blockedExamBy.map((b) => b.materia.n).join(', ')}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="text-right shrink-0 tabular-nums pt-0.5">
                        {isExamLocked ? (
                          <span className="text-xs font-bold text-[var(--req-color)]">En espera</span>
                        ) : item.immediateCount > 0 ? (
                          <div className="text-xs font-black text-[var(--utec-cyan)]">
                            Destraba {item.immediateCount}
                          </div>
                        ) : item.cascadeCount > 0 ? (
                          <div className="text-xs font-bold text-[var(--text)]">
                            Destraba {item.cascadeCount}
                          </div>
                        ) : (
                          <span className="text-xs font-medium text-[var(--text-muted)]">Sin dependientes</span>
                        )}
                      </div>
                    </button>

                    {/* Expanded Detail */}
                    {isExpanded && (
                      <div className="mt-2.5 ml-6 sm:ml-8 pt-2.5 border-t border-[var(--border)] space-y-2.5">
                        {isExamLocked && (
                          <div className="px-3 py-2 rounded-[5px] border border-[var(--req-color)]/30 bg-[var(--req-bg)] text-xs text-[var(--text)]">
                            Por regla examen a examen, necesitás aprobar primero:{' '}
                            <strong className="text-[var(--req-color)]">
                              {item.blockedExamBy.map((b) => b.materia.n).join(', ')}
                            </strong>
                            .
                          </div>
                        )}

                        {item.immediateSubjects.length > 0 ? (
                          <div className="space-y-1">
                            <h3 className="text-[11px] font-bold uppercase tracking-wider text-[var(--utec-cyan)] m-0">
                              Habilita al aprobar ({item.immediateSubjects.length})
                            </h3>
                            <ul className="space-y-1">
                              {item.immediateSubjects.map((dep) => (
                                <li
                                  key={`${dep.materia.id}-${dep.targetKind}`}
                                  className="px-2.5 py-1.5 rounded-[5px] border border-[var(--utec-cyan)]/30 bg-[var(--post-bg)] flex items-center justify-between gap-2 text-xs"
                                >
                                  <span className="font-semibold text-[var(--text)] truncate">
                                    <span className="text-[var(--text-muted)] tabular-nums mr-1.5">
                                      S{dep.sem}
                                    </span>
                                    {dep.materia.n}
                                  </span>
                                  <span className="text-[11px] font-semibold text-[var(--utec-cyan)] shrink-0 tabular-nums">
                                    {dep.targetKind === 'examen'
                                      ? 'Habilita examen'
                                      : dep.viaSemesterRule
                                      ? 'Cierra semestre'
                                      : 'Habilita cursar'}
                                  </span>
                                </li>
                              ))}
                            </ul>
                            {extraCascade > 0 && (
                              <p className="text-[11px] text-[var(--text-muted)] m-0 pt-0.5">
                                Además impacta en +{extraCascade}{' '}
                                {extraCascade === 1 ? 'materia posterior' : 'materias posteriores'} en cadena.
                              </p>
                            )}
                          </div>
                        ) : item.directSubjects.length > 0 ? (
                          <div className="space-y-1">
                            <h3 className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)] m-0">
                              Es previa de ({item.directSubjects.length})
                            </h3>
                            <ul className="space-y-1">
                              {item.directSubjects.map((dep) => (
                                <li
                                  key={`${dep.materia.id}-${dep.targetKind}`}
                                  className="px-2.5 py-1.5 rounded-[5px] border border-[var(--border)] bg-[var(--surface-alt)] flex items-center justify-between gap-2 text-xs"
                                >
                                  <span className="font-semibold text-[var(--text)] truncate">
                                    <span className="text-[var(--text-muted)] tabular-nums mr-1.5">
                                      S{dep.sem}
                                    </span>
                                    {dep.materia.n}
                                  </span>
                                  <span className="text-[11px] text-[var(--text-muted)] shrink-0 tabular-nums">
                                    {dep.targetKind === 'examen'
                                      ? 'Para examen'
                                      : dep.viaSemesterRule
                                      ? `Requiere S${item.sem} completo`
                                      : 'Pide aprobar'}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : (
                          <p className="text-xs text-[var(--text-muted)] m-0">
                            No es previa de otras materias pendientes.
                          </p>
                        )}

                        <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => onLocateInGrid(item.materia, item.sem)}
                            className="btn-utec-secondary inline-flex items-center gap-1.5 !text-xs !py-1.5 !px-3"
                          >
                            <ArrowUpRight size={13} className="text-[var(--utec-cyan)]" />
                            <span>Ver en la malla</span>
                          </button>

                          {item.status === 'cursada' && item.canTakeExamNow && (
                            <button
                              type="button"
                              onClick={() => onApproveExam(item.materia)}
                              className="btn-utec-primary inline-flex items-center gap-1.5 !text-xs !py-1.5 !px-3"
                            >
                              <CheckCircle2 size={13} />
                              <span>Marcar aprobada</span>
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <button type="button" className="btn-utec-primary w-full mt-4 shrink-0" onClick={onClose}>
          Cerrar
        </button>
      </motion.div>
    </motion.div>
  );
}
