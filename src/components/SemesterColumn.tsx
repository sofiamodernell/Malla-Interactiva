import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ChevronLeft, ChevronRight, Save, StickyNote, X } from 'lucide-react';
import { CustomOptativa, Materia, MateriaEstado, Semestre } from '../types';
import { BottleneckItem, isSubjectBlockedToCursar } from '../utils';
import MateriaCard from './MateriaCard';

interface SemesterColumnProps {
  key?: string;
  semestre: Semestre;
  index: number;
  totalSemesters: number;
  plan: Semestre[];
  todasLasMaterias: Materia[];
  estadoMaterias: Map<string, MateriaEstado>;
  isMateriaCompletada: (m: Materia) => boolean;
  nota?: string;
  isEditingNota: boolean;
  tempNota: string;
  onTempNotaChange: (val: string) => void;
  onStartEditNota: () => void;
  onSaveNota: () => void;
  onCancelEditNota: () => void;
  onScrollToSemester: (idx: number) => void;
  onAprobarSemestre: (sem: Semestre) => void;
  activeFocusMateria: Materia | null;
  highlightedReqs: Set<string>;
  highlightedPosts: Set<string>;
  customOptativas: Record<string, CustomOptativa>;
  subjectHasConnections: Map<string, boolean>;
  bottleneckById: Map<string, BottleneckItem>;
  onOpenPrioritizer: (focusId: string) => void;
  onEditOptativa: (m: Materia) => void;
  onInspectConnections: (m: Materia) => void;
  onHoverMateria: (m: Materia | null) => void;
  onClickMateria: (m: Materia) => void;
}

export default function SemesterColumn({
  semestre,
  index,
  totalSemesters,
  plan,
  todasLasMaterias,
  estadoMaterias,
  isMateriaCompletada,
  nota,
  isEditingNota,
  tempNota,
  onTempNotaChange,
  onStartEditNota,
  onSaveNota,
  onCancelEditNota,
  onScrollToSemester,
  onAprobarSemestre,
  activeFocusMateria,
  highlightedReqs,
  highlightedPosts,
  customOptativas,
  subjectHasConnections,
  bottleneckById,
  onOpenPrioritizer,
  onEditOptativa,
  onInspectConnections,
  onHoverMateria,
  onClickMateria,
}: SemesterColumnProps) {
  const allApproved = semestre.materias.every((m) => (estadoMaterias.get(m.id) || 0) === 2);
  const approvedCount = semestre.materias.filter((m) => (estadoMaterias.get(m.id) || 0) === 2).length;
  const approvedCredits = semestre.materias.reduce((acc, m) => acc + (isMateriaCompletada(m) ? m.c : 0), 0);
  const totalSemCredits = semestre.materias.reduce((acc, m) => acc + m.c, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.03, 0.25) }}
      className="semestre"
    >
      <div className="semestre-header">
        <div className="flex justify-between items-center w-full mb-2">
          <div className="flex items-center gap-2">
            <div className="flex items-center border border-[var(--border)] bg-[var(--surface-alt)] rounded-[4px] p-0.5">
              <button
                className={`p-0.5 rounded-[3px] transition-colors ${
                  index > 0
                    ? 'text-[var(--text-secondary)] hover:text-[var(--utec-cyan)] cursor-pointer'
                    : 'text-[var(--border-strong)] cursor-not-allowed'
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  e.currentTarget.blur();
                  if (index > 0) onScrollToSemester(index - 1);
                }}
                disabled={index === 0}
                title="Semestre anterior"
                aria-label="Semestre anterior"
              >
                <ChevronLeft size={15} />
              </button>
              <button
                className={`p-0.5 rounded-[3px] transition-colors ${
                  index < totalSemesters - 1
                    ? 'text-[var(--text-secondary)] hover:text-[var(--utec-cyan)] cursor-pointer'
                    : 'text-[var(--border-strong)] cursor-not-allowed'
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  e.currentTarget.blur();
                  if (index < totalSemesters - 1) onScrollToSemester(index + 1);
                }}
                disabled={index === totalSemesters - 1}
                title="Siguiente semestre"
                aria-label="Siguiente semestre"
              >
                <ChevronRight size={15} />
              </button>
            </div>
            <h3>Semestre {semestre.sem}</h3>
          </div>

          <button
            className="p-1.5 rounded-[4px] hover:bg-[var(--utec-cyan-soft)] transition-colors text-[var(--text-muted)] hover:text-[var(--utec-cyan)] cursor-pointer"
            onClick={onStartEditNota}
            title="Notas del semestre"
            aria-label={`Notas del semestre ${semestre.sem}`}
          >
            <StickyNote size={15} className={nota ? 'text-[var(--utec-cyan)]' : ''} />
          </button>
        </div>

        {nota && !isEditingNota && (
          <motion.div
            layout
            className="mb-2.5 p-2.5 border border-[var(--border)] bg-[var(--surface-alt)] rounded-[5px] text-xs text-[var(--text-secondary)] cursor-pointer hover:border-[var(--utec-cyan)] transition-colors"
            onClick={onStartEditNota}
          >
            <p className="line-clamp-4 leading-relaxed m-0">{nota}</p>
          </motion.div>
        )}

        <AnimatePresence>
          {isEditingNota && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mb-2.5 space-y-2 overflow-hidden"
            >
              <textarea
                className="w-full p-2.5 border border-[var(--utec-cyan)] bg-[var(--surface-alt)] rounded-[5px] text-xs text-[var(--text)] outline-none resize-y min-h-[72px]"
                value={tempNota}
                autoFocus
                onChange={(e) => onTempNotaChange(e.target.value)}
                placeholder="Escribí una nota para este semestre..."
              />
              <div className="flex gap-2 justify-end">
                <button
                  className="btn-utec-primary inline-flex items-center gap-1 !text-[11px] !px-2.5 !py-1"
                  onClick={onSaveNota}
                >
                  <Save size={12} /> Guardar
                </button>
                <button
                  className="btn-utec-secondary inline-flex items-center gap-1 !text-[11px] !px-2.5 !py-1"
                  onClick={onCancelEditNota}
                >
                  <X size={12} /> Cancelar
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center justify-between text-xs text-[var(--text-muted)] tabular-nums pt-1 border-t border-[var(--border)]">
          <span>
            Materias: <strong className="text-[var(--text)]">{approvedCount}/{semestre.materias.length}</strong>
          </span>
          <span>
            Créditos: <strong className="text-[var(--utec-cyan)]">{approvedCredits}/{totalSemCredits}</strong>
          </span>
        </div>
      </div>

      <button
        className={`btn-semestre ${allApproved ? 'completado' : ''}`}
        onClick={() => onAprobarSemestre(semestre)}
      >
        <Check size={14} />
        <span>{allApproved ? 'Semestre aprobado' : 'Aprobar semestre'}</span>
      </button>

      <div className="space-y-2.5">
        {semestre.materias.map((m: Materia) => {
          const status = estadoMaterias.get(m.id) || 0;
          const isBlocked = isSubjectBlockedToCursar(m, estadoMaterias, plan, todasLasMaterias);

          return (
            <MateriaCard
              key={`${semestre.sem}-${m.id}`}
              materia={m}
              estado={status}
              isBlocked={isBlocked}
              isCompletada={isMateriaCompletada(m)}
              isHighlighted={activeFocusMateria?.id === m.id}
              isReq={highlightedReqs.has(m.id)}
              isPost={highlightedPosts.has(m.id)}
              isCustomized={Boolean(customOptativas[m.id])}
              hasConnections={Boolean(subjectHasConnections.get(m.id))}
              bottleneck={bottleneckById.get(m.id)}
              onOpenPrioritizer={() => onOpenPrioritizer(m.id)}
              onEditOptativa={m.a === 'Optativa' ? () => onEditOptativa(m) : undefined}
              onInspectConnections={() => onInspectConnections(m)}
              onMouseEnter={() => onHoverMateria(m)}
              onMouseLeave={() => onHoverMateria(null)}
              onClick={() => onClickMateria(m)}
            />
          );
        })}
      </div>
    </motion.div>
  );
}
