import React from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, X } from 'lucide-react';
import { MateriaEstado, UnmarkConfirmState } from '../types';

interface UnmarkConfirmModalProps {
  unmarkConfirm: UnmarkConfirmState;
  estadoMaterias: Map<string, MateriaEstado>;
  semBySubjectId: Map<string, number>;
  onConfirm: (idsToClear: string[]) => void;
  onClose: () => void;
}

export default function UnmarkConfirmModal({
  unmarkConfirm,
  estadoMaterias,
  semBySubjectId,
  onConfirm,
  onClose,
}: UnmarkConfirmModalProps) {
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
        className="modal-contenido max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 mb-3 pb-3 border-b border-[var(--border)]">
          <div className="flex items-center gap-2.5">
            <AlertTriangle size={18} className="text-[#DE7A27] shrink-0" />
            <h2 className="!text-base">¿Desmarcar {unmarkConfirm.label}?</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-[4px] hover:bg-[var(--surface-alt)] text-[var(--text-muted)] cursor-pointer"
            aria-label="Cerrar"
          >
            <X size={16} />
          </button>
        </div>

        <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-3">
          Es previa de{' '}
          {unmarkConfirm.affected.length === 1
            ? 'una materia que ya marcaste'
            : `${unmarkConfirm.affected.length} materias que ya marcaste`}
          . Si la dejás pendiente, también se desmarcarán:
        </p>

        <ul className="space-y-1.5 max-h-48 overflow-y-auto custom-scrollbar pr-1 mb-4">
          {unmarkConfirm.affected.map((dep) => {
            const st = estadoMaterias.get(dep.id) || 0;
            return (
              <li
                key={dep.id}
                className="px-3 py-2 rounded-[5px] border border-[var(--req-color)]/30 bg-[var(--req-bg)] flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <span className="text-xs font-bold text-[var(--text)] block truncate">{dep.n}</span>
                  <span className="text-[11px] text-[var(--text-muted)] block">
                    {semBySubjectId.get(dep.id) ? `Semestre ${semBySubjectId.get(dep.id)}` : ''}
                  </span>
                </div>
                <span className="text-[11px] font-bold text-[var(--req-color)] shrink-0">
                  {st === 2 ? 'Aprobada' : 'Cursada'}
                </span>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-[var(--border)]">
          <button type="button" className="btn-utec-secondary !text-xs" onClick={onClose}>
            Cancelar
          </button>
          <button
            type="button"
            onClick={() =>
              onConfirm([...unmarkConfirm.targetIds, ...unmarkConfirm.affected.map((d) => d.id)])
            }
            className="px-3.5 py-2 rounded-[5px] text-xs font-bold text-white bg-[#DF2B31] hover:brightness-95 transition cursor-pointer"
          >
            Desmarcar todas
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
