import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, ExternalLink, Mail, X } from 'lucide-react';
import { copyTextToClipboard } from '../lib/storage';

interface ContactModalProps {
  contactEmail: string;
  onClose: () => void;
}

export default function ContactModal({ contactEmail, onClose }: ContactModalProps) {
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = () => {
    copyTextToClipboard(contactEmail, () => {
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2500);
    });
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
        className="modal-contenido max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-3 pb-3 border-b border-[var(--border)]">
          <h2>
            <Mail size={19} className="text-[var(--utec-cyan)] shrink-0" />
            <span>Colaborar o sumar tu carrera</span>
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-[4px] hover:bg-[var(--surface-alt)] text-[var(--text-muted)] cursor-pointer"
            aria-label="Cerrar"
          >
            <X size={16} />
          </button>
        </div>

        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
          ¿Querés que tu carrera aparezca en la malla o aportar planes de estudio y mejoras? Escribime por correo
          indicando el nombre de la carrera y adjuntando el PDF del plan de estudios vigente.
        </p>

        <div className="p-3 rounded-[6px] border border-[var(--border-strong)] bg-[var(--surface-alt)] flex items-center justify-between gap-2 mb-4">
          <span className="text-xs sm:text-sm font-bold text-[var(--text)] select-all truncate">
            {contactEmail}
          </span>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="btn-utec-secondary inline-flex items-center gap-1.5 !text-xs !py-1.5 !px-2.5 shrink-0"
          >
            {emailCopied ? (
              <>
                <Check size={13} className="text-[var(--success)]" />
                <span className="text-[var(--success)]">Copiado</span>
              </>
            ) : (
              <>
                <Copy size={13} className="text-[var(--utec-cyan)]" />
                <span>Copiar</span>
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
              contactEmail
            )}&su=${encodeURIComponent('Colaboración - Malla Curricular UTEC')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-utec-primary inline-flex items-center justify-center gap-1.5 !text-xs !py-2.5 text-center no-underline"
          >
            <span>Abrir en Gmail</span>
            <ExternalLink size={13} />
          </a>
          <a
            href={`mailto:${contactEmail}?subject=${encodeURIComponent('Colaboración - Malla Curricular UTEC')}`}
            target="_top"
            className="btn-utec-secondary inline-flex items-center justify-center gap-1.5 !text-xs !py-2.5 text-center no-underline"
          >
            <Mail size={13} className="text-[var(--utec-cyan)]" />
            <span>App de correo</span>
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
