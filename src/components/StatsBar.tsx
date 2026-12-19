import React from 'react';
import { BarChart3, RotateCcw } from 'lucide-react';

interface StatsBarProps {
  porcentaje: number;
  totalCreditos: number;
  maxCreditos: number;
  cursadasCount: number;
  cursadasCredits: number;
  showStatsPanel: boolean;
  onOpenPrioritizer: () => void;
  onToggleStatsPanel: () => void;
  onOpenResetConfirm: () => void;
}

export default function StatsBar({
  porcentaje,
  totalCreditos,
  maxCreditos,
  cursadasCount,
  cursadasCredits,
  showStatsPanel,
  onOpenPrioritizer,
  onToggleStatsPanel,
  onOpenResetConfirm,
}: StatsBarProps) {
  return (
    <div className="stats-bar">
      <div className="flex items-center gap-2.5 sm:gap-3 flex-1 sm:max-w-md order-2 sm:order-1">
        <span className="text-[11px] sm:text-xs font-bold text-[var(--text-muted)] tabular-nums shrink-0">0%</span>
        <div
          className="progress-container"
          role="progressbar"
          aria-valuenow={Math.round(porcentaje)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="progress-bar" style={{ width: `${porcentaje}%` }} />
        </div>
        <span className="text-[11px] sm:text-xs font-bold text-[var(--text-muted)] tabular-nums shrink-0">100%</span>
      </div>

      <div className="flex flex-wrap items-center justify-between sm:justify-end gap-x-2.5 gap-y-1.5 text-xs sm:text-sm font-bold tabular-nums shrink-0 order-1 sm:order-2">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <span className="text-[var(--text-muted)] font-medium hidden lg:inline">Créditos aprobados:</span>
          <span className="text-[var(--text-muted)] font-medium lg:hidden">Créditos:</span>
          <span className="text-[var(--text)]">
            {totalCreditos} / {maxCreditos}
          </span>
          <span className="text-[var(--utec-cyan)] font-black">({porcentaje.toFixed(1)}%)</span>
        </div>

        <span className="hidden md:inline-block h-4 w-px bg-[var(--border-strong)]" aria-hidden="true" />

        <button
          type="button"
          onClick={onOpenPrioritizer}
          title="Ver priorizador de exámenes para tus materias cursadas"
          className={`hidden md:inline-flex items-center gap-1 text-xs font-semibold hover:underline cursor-pointer bg-transparent border-0 p-0 ${
            cursadasCount > 0 ? 'text-[var(--cursada)]' : 'text-[var(--text-muted)]'
          }`}
        >
          <span>Cursadas:</span>
          <strong className="tabular-nums">{cursadasCount}</strong>
        </button>

        <span className="hidden sm:inline-block h-4 w-px bg-[var(--border-strong)]" aria-hidden="true" />

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onToggleStatsPanel}
            aria-expanded={showStatsPanel}
            title="Ver estadísticas por área temática y gráficos de avance"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[5px] border text-[11px] sm:text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showStatsPanel
                ? 'border-[var(--utec-cyan)] bg-[var(--utec-cyan)] text-white'
                : 'border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)] hover:border-[var(--utec-cyan)] hover:text-[var(--utec-cyan)]'
            }`}
          >
            <BarChart3 size={13} className="shrink-0" />
            <span>Estadísticas</span>
          </button>

          <button
            type="button"
            onClick={onOpenResetConfirm}
            title="Reiniciar progreso de la carrera"
            aria-label="Reiniciar progreso de la carrera"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[5px] border border-[var(--border)] bg-[var(--surface-alt)] text-[11px] sm:text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--req-color)] hover:border-[var(--req-color)]/40 hover:bg-[var(--req-bg)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw size={13} className="shrink-0" />
            <span>Reiniciar</span>
          </button>
        </div>
      </div>

      <div className="flex md:hidden items-center justify-between text-[11px] font-semibold tabular-nums pt-1 border-t border-[var(--border)] order-3">
        <button
          type="button"
          onClick={onOpenPrioritizer}
          className={`bg-transparent border-0 p-0 text-left cursor-pointer hover:underline ${
            cursadasCount > 0 ? 'text-[var(--cursada)]' : 'text-[var(--text-muted)]'
          }`}
        >
          Cursadas (examen pendiente): <strong>{cursadasCount}</strong>
        </button>
        <span className="text-[var(--text-muted)]">{cursadasCredits} cr.</span>
      </div>
    </div>
  );
}
