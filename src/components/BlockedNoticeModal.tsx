import React from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, Lock, X } from 'lucide-react';
import { BlockedNoticeState, Materia } from '../types';

interface BlockedNoticeModalProps {
  notice: BlockedNoticeState;
  onClose: () => void;
  onUnmarkSubject: (subject: Materia) => void;
  onApproveExonerated: (subject: Materia) => void;
}

export default function BlockedNoticeModal({
  notice,
  onClose,
  onUnmarkSubject,
  onApproveExonerated,
}: BlockedNoticeModalProps) {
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
            {notice.approveExoneratedSubject ? (
              <AlertTriangle size={18} className="text-[#DE7A27] shrink-0" />
            ) : (
              <Lock size={18} className="text-[var(--req-color)] shrink-0" />
            )}
            <h2 className="!text-base">{notice.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-[4px] hover:bg-[var(--surface-alt)] text-[var(--text-muted)] cursor-pointer"
            aria-label="Cerrar"
          >
            <X size={16} />
          </button>
        </div>

        <p className="text-xs text-[var(--text-muted)] mb-3">
          {notice.subtitle || 'Para cursar o aprobar esta asignatura necesitás completar:'}
        </p>

        {notice.missingDetails && notice.missingDetails.length > 0 ? (
          <ul className="space-y-1.5 max-h-56 overflow-y-auto custom-scrollbar pr-1">
            {notice.missingDetails.map((d) => (
              <li
                key={d.subject.id}
                className="px-3 py-2 bg-[var(--req-bg)] border border-[var(--req-color)]/25 rounded-[5px] flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <span className="text-xs font-bold text-[var(--text)] block truncate">
                    {d.subject.n}
                  </span>
                  <span className="text-[11px] text-[var(--text-muted)] block">
                    {d.sem ? `Semestre ${d.sem} · ` : ''}
                    {d.type === 'examen' ? 'Requiere examen aprobado' : 'Requiere curso ganado'}
                  </span>
                </div>
                <span className="text-[10px] font-semibold text-[var(--text-secondary)] shrink-0">
                  {d.rawStatus === 1 ? 'Cursada' : 'Pendiente'}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="space-y-2 max-h-56 overflow-y-auto custom-scrollbar pr-1">
            {notice.items.map((item, idx) => (
              <li
                key={idx}
                className="p-2.5 bg-[var(--req-bg)] border border-[var(--req-color)]/30 rounded-[5px] text-xs text-[var(--text)] leading-relaxed"
              >
                {item}
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap items-center justify-end gap-2 mt-5">
          {notice.unmarkSubject && (
            <button
              type="button"
              className="btn-utec-secondary !text-xs"
              onClick={() => onUnmarkSubject(notice.unmarkSubject!)}
            >
              Dejar pendiente
            </button>
          )}
          {notice.approveExoneratedSubject ? (
            <>
              <button type="button" className="btn-utec-secondary !text-xs" onClick={onClose}>
                Seguir en examen
              </button>
              <button
                type="button"
                className="btn-utec-primary !text-xs flex-1"
                onClick={() => onApproveExonerated(notice.approveExoneratedSubject!)}
              >
                Aprobada (exonerada)
              </button>
            </>
          ) : (
            <button type="button" className="btn-utec-primary flex-1" onClick={onClose}>
              Entendido
            </button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
