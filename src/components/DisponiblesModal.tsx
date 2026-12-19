import React from 'react';
import { motion } from 'motion/react';
import { Search, X } from 'lucide-react';
import { Materia } from '../types';

interface DisponiblesModalProps {
  materiasDisponibles: Materia[];
  onClose: () => void;
}

export default function DisponiblesModal({ materiasDisponibles, onClose }: DisponiblesModalProps) {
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
        className="modal-contenido max-w-2xl h-[520px] sm:h-[560px] max-h-[88dvh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-3 pb-3 border-b border-[var(--border)] shrink-0">
          <h2>
            <Search size={19} className="text-[var(--utec-cyan)] shrink-0" />
            <span>Materias disponibles</span>
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-[4px] hover:bg-[var(--surface-alt)] text-[var(--text-muted)] cursor-pointer"
            aria-label="Cerrar"
          >
            <X size={18} />
          </button>
        </div>
        <p className="mb-3 text-xs text-[var(--text-muted)] shrink-0">
          Asignaturas desbloqueadas que cumplen con todas las previas requeridas según tu avance actual (
          <strong className="text-[var(--text)] tabular-nums">{materiasDisponibles.length}</strong> disponibles).
        </p>

        <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar pr-1">
          {materiasDisponibles.length === 0 ? (
            <div className="p-8 border border-dashed border-[var(--border-strong)] rounded-[6px] text-center text-sm text-[var(--text-muted)]">
              No se detectaron nuevas materias disponibles por el momento.
            </div>
          ) : (
            <ul className="space-y-2">
              {materiasDisponibles.map((m) => (
                <li
                  key={m.id}
                  data-area={m.a}
                  className="materia-area-stripe p-3 border border-[var(--border)] bg-[var(--surface-alt)] rounded-[6px] flex justify-between items-start sm:items-center gap-2.5 sm:gap-3 hover:border-[var(--utec-cyan)] transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] font-bold text-[var(--text-muted)] block">
                      {m.id} · {m.a || 'General'}
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-[var(--text)] block leading-snug break-words">
                      {m.n}
                    </span>
                  </div>
                  <span className="text-[11px] sm:text-xs font-semibold text-[var(--text-muted)] tabular-nums shrink-0 pt-0.5 sm:pt-0">
                    {m.c} cr.
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <button className="btn-utec-primary w-full mt-4 shrink-0" onClick={onClose}>
          Cerrar
        </button>
      </motion.div>
    </motion.div>
  );
}
