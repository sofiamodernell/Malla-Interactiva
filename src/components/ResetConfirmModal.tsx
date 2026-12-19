import React from 'react';
import { motion } from 'motion/react';
import { RotateCcw, X } from 'lucide-react';

interface ResetConfirmModalProps {
  careerPrefix: string;
  careerName: string;
  onConfirm: () => void;
  onClose: () => void;
}

export default function ResetConfirmModal({
  careerPrefix,
  careerName,
  onConfirm,
  onClose,
}: ResetConfirmModalProps) {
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
        <div className="flex items-center justify-between mb-3 pb-3 border-b border-[var(--border)]">
          <h2 className="!text-base">
            <RotateCcw size={18} className="text-[var(--req-color)]" />
            <span>Reiniciar progreso</span>
          </h2>
          <button
            onClick={onClose}
            className="p-1 rounded-[4px] hover:bg-[var(--surface-alt)] text-[var(--text-muted)] cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">
          ¿Confirmás que querés borrar todas las materias marcadas, optativas personalizadas y notas guardadas para{' '}
          <strong className="text-[var(--text)]">
            {careerPrefix} {careerName}
          </strong>
          ? Esta acción no se puede deshacer.
        </p>
        <div className="flex gap-3 justify-end">
          <button className="btn-utec-secondary" onClick={onClose}>
            Cancelar
          </button>
          <button
            className="px-4 py-2 rounded-[5px] text-xs font-bold text-white bg-[#DF2B31] hover:brightness-95 transition cursor-pointer"
            onClick={onConfirm}
          >
            Sí, reiniciar
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
