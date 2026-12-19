import React from 'react';
import { motion } from 'motion/react';
import { Pencil, RotateCcw, Save, X } from 'lucide-react';
import { OptativaEditState } from '../types';

interface OptativaEditModalProps {
  optativaEditando: OptativaEditState;
  setOptativaEditando: React.Dispatch<React.SetStateAction<OptativaEditState | null>>;
  isCustomized: boolean;
  onSave: (e: React.FormEvent) => void;
  onRestore: () => void;
  onClose: () => void;
}

export default function OptativaEditModal({
  optativaEditando,
  setOptativaEditando,
  isCustomized,
  onSave,
  onRestore,
  onClose,
}: OptativaEditModalProps) {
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
            <Pencil size={17} className="text-[var(--utec-cyan)] shrink-0" />
            <span>Personalizar optativa</span>
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-[4px] hover:bg-[var(--surface-alt)] text-[var(--text-muted)] cursor-pointer"
            aria-label="Cerrar"
          >
            <X size={16} />
          </button>
        </div>

        <p className="text-xs text-[var(--text-muted)] mb-4">
          Espacio base: <strong className="text-[var(--text)]">{optativaEditando.base.n}</strong> (
          <span className="tabular-nums">{optativaEditando.base.c} créditos</span> ·{' '}
          <span className="font-mono">{optativaEditando.base.id}</span>). Podés reemplazarlo por la electiva
          real que cursaste y ajustar sus créditos para tu cálculo y reporte PDF.
        </p>

        <form onSubmit={onSave} className="space-y-3.5">
          <div>
            <label
              htmlFor="optativa-nombre-input"
              className="text-xs font-bold text-[var(--text-secondary)] block mb-1"
            >
              Nombre de la asignatura
            </label>
            <input
              id="optativa-nombre-input"
              type="text"
              maxLength={100}
              autoFocus
              value={optativaEditando.nombre}
              onChange={(e) =>
                setOptativaEditando((prev) => (prev ? { ...prev, nombre: e.target.value, error: null } : null))
              }
              placeholder={`Ej. ${optativaEditando.base.n}`}
              className="w-full px-3 py-2 border border-[var(--border-strong)] bg-[var(--surface-alt)] rounded-[5px] text-sm text-[var(--text)] outline-none focus:border-[var(--utec-cyan)]"
            />
          </div>

          <div>
            <label
              htmlFor="optativa-creditos-input"
              className="text-xs font-bold text-[var(--text-secondary)] block mb-1"
            >
              Créditos
            </label>
            <input
              id="optativa-creditos-input"
              type="number"
              min={0}
              max={40}
              step={1}
              value={optativaEditando.creditos}
              onChange={(e) =>
                setOptativaEditando((prev) => (prev ? { ...prev, creditos: e.target.value, error: null } : null))
              }
              className="w-full px-3 py-2 border border-[var(--border-strong)] bg-[var(--surface-alt)] rounded-[5px] text-sm text-[var(--text)] tabular-nums outline-none focus:border-[var(--utec-cyan)]"
            />
          </div>

          {optativaEditando.error && (
            <p className="text-xs font-semibold text-[var(--req-color)] m-0">{optativaEditando.error}</p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            {isCustomized ? (
              <button
                type="button"
                onClick={onRestore}
                className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-[5px] border border-[var(--border)] text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--req-color)] hover:border-[var(--req-color)]/40 hover:bg-[var(--req-bg)] transition-colors cursor-pointer"
              >
                <RotateCcw size={13} />
                <span>Restaurar original</span>
              </button>
            ) : (
              <span />
            )}

            <div className="flex items-center gap-2 ml-auto">
              <button type="button" className="btn-utec-secondary" onClick={onClose}>
                Cancelar
              </button>
              <button type="submit" className="btn-utec-primary inline-flex items-center gap-1.5">
                <Save size={13} />
                <span>Guardar</span>
              </button>
            </div>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
