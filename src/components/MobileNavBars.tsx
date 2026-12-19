import React from 'react';
import { ChevronLeft, ChevronRight, GitBranch, X } from 'lucide-react';
import { Materia, Semestre } from '../types';

interface MobileNavBarsProps {
  plan: Semestre[];
  mobileSemIndex: number;
  onScrollToSemester: (idx: number) => void;
  pinnedFocusMateria: Materia | null;
  onClearPinnedFocus: () => void;
}

export default function MobileNavBars({
  plan,
  mobileSemIndex,
  onScrollToSemester,
  pinnedFocusMateria,
  onClearPinnedFocus,
}: MobileNavBarsProps) {
  return (
    <>
      {/* Mobile Sticky Semester Quick-Jump Bar */}
      <div className="md:hidden sticky top-0 z-80 bg-[var(--surface)]/95 backdrop-blur-sm border-b border-[var(--border)] px-4 py-2 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onScrollToSemester(mobileSemIndex - 1)}
          disabled={mobileSemIndex <= 0}
          className={`p-1.5 rounded-[5px] border border-[var(--border)] bg-[var(--surface-alt)] transition-colors ${
            mobileSemIndex > 0
              ? 'text-[var(--text)] hover:border-[var(--utec-cyan)] hover:text-[var(--utec-cyan)] cursor-pointer'
              : 'text-[var(--border-strong)] opacity-50 cursor-not-allowed'
          }`}
          aria-label="Ir al semestre anterior"
        >
          <ChevronLeft size={16} />
        </button>

        <div className="flex-1 min-w-0">
          <select
            aria-label="Ir a semestre"
            value={mobileSemIndex}
            onChange={(e) => onScrollToSemester(Number(e.target.value))}
            className="w-full px-3 py-1.5 rounded-[5px] border border-[var(--border-strong)] bg-[var(--surface)] text-xs font-bold text-[var(--text)] outline-none focus:border-[var(--utec-cyan)]"
          >
            {plan.map((s, idx) => (
              <option key={s.sem} value={idx}>
                Semestre {s.sem} de {plan.length} · {s.materias.length} materias
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={() => onScrollToSemester(mobileSemIndex + 1)}
          disabled={mobileSemIndex >= plan.length - 1}
          className={`p-1.5 rounded-[5px] border border-[var(--border)] bg-[var(--surface-alt)] transition-colors ${
            mobileSemIndex < plan.length - 1
              ? 'text-[var(--text)] hover:border-[var(--utec-cyan)] hover:text-[var(--utec-cyan)] cursor-pointer'
              : 'text-[var(--border-strong)] opacity-50 cursor-not-allowed'
          }`}
          aria-label="Ir al siguiente semestre"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Pinned Previas/Correlativas Focus Banner (Mobile only) */}
      {pinnedFocusMateria && (
        <div className="md:hidden sticky top-[49px] left-0 w-full z-[85] bg-[var(--surface)]/95 backdrop-blur-sm border-b border-[var(--utec-cyan)]/40 px-4 py-2 flex flex-wrap items-center justify-between gap-2 shadow-xs">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs min-w-0">
            <span className="inline-flex items-center gap-1.5 font-bold text-[var(--text)]">
              <GitBranch size={14} className="text-[var(--utec-cyan)] shrink-0" />
              <span className="truncate">{pinnedFocusMateria.n}</span>
            </span>
            <span className="text-[11px] text-[var(--text-muted)] flex items-center gap-2">
              <span>
                <strong className="text-[var(--req-color)]">Rojo:</strong> previas
              </span>
              <span>·</span>
              <span>
                <strong className="text-[var(--utec-cyan)]">Cian:</strong> habilita
              </span>
            </span>
          </div>
          <button
            type="button"
            onClick={onClearPinnedFocus}
            className="btn-utec-secondary !py-1 !px-2.5 !text-[11px] inline-flex items-center gap-1 shrink-0"
          >
            <X size={12} />
            <span>Quitar resaltado</span>
          </button>
        </div>
      )}
    </>
  );
}
