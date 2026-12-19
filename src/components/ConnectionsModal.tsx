import React from 'react';
import { motion } from 'motion/react';
import { GitBranch, X } from 'lucide-react';
import { Materia, SubjectConnectionItem } from '../types';

interface ConnectionsModalProps {
  subject: Materia;
  sem?: number;
  reqs: SubjectConnectionItem[];
  posts: SubjectConnectionItem[];
  onHighlightInGrid: (subject: Materia) => void;
  onClose: () => void;
}

export default function ConnectionsModal({
  subject,
  sem,
  reqs,
  posts,
  onHighlightInGrid,
  onClose,
}: ConnectionsModalProps) {
  const renderStatusLabel = (item: SubjectConnectionItem) => {
    if (item.rawStatus === 2) return { text: 'Aprobada', cls: 'text-[var(--success)]' };
    if (item.rawStatus === 1) return { text: 'Cursada', cls: 'text-[var(--cursada)]' };
    return { text: 'Pendiente', cls: 'text-[var(--text-muted)]' };
  };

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
        className="modal-contenido max-w-lg max-h-[88dvh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 mb-3 pb-3 border-b border-[var(--border)] shrink-0">
          <div className="min-w-0">
            <h2 className="!text-base">
              <GitBranch size={18} className="text-[var(--utec-cyan)] shrink-0" />
              <span className="truncate">{subject.n}</span>
            </h2>
            <p className="text-xs text-[var(--text-muted)] m-0 mt-0.5">
              {sem ? `Semestre ${sem} · ` : ''}
              {subject.c} créditos
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-[4px] hover:bg-[var(--surface-alt)] text-[var(--text-muted)] cursor-pointer shrink-0"
            aria-label="Cerrar"
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar pr-1 space-y-4">
          <div className="space-y-1.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--req-color)] m-0">
              Previas que requiere ({reqs.length})
            </h3>
            {reqs.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)] m-0 py-1.5">
                No requiere previas para cursar.
              </p>
            ) : (
              <ul className="space-y-1.5">
                {reqs.map((r) => {
                  const st = renderStatusLabel(r);
                  return (
                    <li
                      key={r.subject.id}
                      className="px-3 py-2 rounded-[5px] border border-[var(--req-color)]/25 bg-[var(--req-bg)] flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <span className="text-xs font-bold text-[var(--text)] block truncate">
                          {r.subject.n}
                        </span>
                        <span className="text-[11px] text-[var(--text-muted)] block">
                          {r.sem ? `Semestre ${r.sem} · ` : ''}
                          {r.type === 'examen' ? 'Requiere examen' : 'Requiere curso'}
                        </span>
                      </div>
                      <span className={`text-[11px] font-bold shrink-0 ${st.cls}`}>{st.text}</span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="space-y-1.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--utec-cyan)] m-0">
              Materias que habilita ({posts.length})
            </h3>
            {posts.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)] m-0 py-1.5">
                No es previa directa de materias posteriores.
              </p>
            ) : (
              <ul className="space-y-1.5">
                {posts.map((p) => {
                  const st = renderStatusLabel(p);
                  return (
                    <li
                      key={p.subject.id}
                      className="px-3 py-2 rounded-[5px] border border-[var(--utec-cyan)]/30 bg-[var(--post-bg)] flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <span className="text-xs font-bold text-[var(--text)] block truncate">
                          {p.subject.n}
                        </span>
                        <span className="text-[11px] text-[var(--text-muted)] block">
                          {p.sem ? `Semestre ${p.sem} · ` : ''}
                          {p.type === 'examen' ? 'Pide examen aprobado' : 'Pide curso ganado'}
                        </span>
                      </div>
                      <span className={`text-[11px] font-bold shrink-0 ${st.cls}`}>{st.text}</span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 mt-4 pt-3 border-t border-[var(--border)] shrink-0">
          <button
            type="button"
            onClick={() => onHighlightInGrid(subject)}
            className="btn-utec-secondary inline-flex items-center gap-1.5 !text-xs"
          >
            <GitBranch size={13} className="text-[var(--utec-cyan)]" />
            <span>Resaltar en la malla</span>
          </button>
          <button type="button" className="btn-utec-primary ml-auto" onClick={onClose}>
            Cerrar
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
