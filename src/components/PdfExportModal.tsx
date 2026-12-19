import React from 'react';
import { motion } from 'motion/react';
import { FileText, X } from 'lucide-react';

interface PdfExportModalProps {
  pdfNombre: string;
  setPdfNombre: (val: string) => void;
  onExport: (nombre: string) => void;
  onClose: () => void;
}

export default function PdfExportModal({ pdfNombre, setPdfNombre, onExport, onClose }: PdfExportModalProps) {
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
            <FileText size={18} className="text-[var(--utec-cyan)]" />
            <span>Exportar reporte en PDF</span>
          </h2>
          <button
            onClick={onClose}
            className="p-1 rounded-[4px] hover:bg-[var(--surface-alt)] text-[var(--text-muted)] cursor-pointer"
            aria-label="Cerrar"
          >
            <X size={16} />
          </button>
        </div>
        <p className="text-xs text-[var(--text-muted)] mb-3">
          Ingresá tu nombre completo si deseás incluirlo en el encabezado del reporte (opcional).
        </p>
        <input
          type="text"
          value={pdfNombre}
          onChange={(e) => setPdfNombre(e.target.value)}
          placeholder="Ej. Sofía Modernell"
          autoFocus
          onKeyDown={(e) => {
            if (e.key === 'Enter') onExport(pdfNombre);
          }}
          className="w-full px-3 py-2.5 border border-[var(--border-strong)] bg-[var(--surface-alt)] rounded-[5px] text-sm text-[var(--text)] outline-none focus:border-[var(--utec-cyan)] mb-5"
        />
        <div className="flex gap-3 justify-end">
          <button className="btn-utec-secondary" onClick={onClose}>
            Cancelar
          </button>
          <button className="btn-utec-primary" onClick={() => onExport(pdfNombre)}>
            Descargar PDF
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
