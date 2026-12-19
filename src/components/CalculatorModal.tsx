import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, Calculator, CheckCircle2, X, XCircle } from 'lucide-react';
import { configuracionSCP } from '../data';

interface CalculatorModalProps {
  onClose: () => void;
}

export default function CalculatorModal({ onClose }: CalculatorModalProps) {
  const [scp, setScp] = useState('1');
  const config = configuracionSCP[scp];
  const [notas, setNotas] = useState<Record<number, string>>({});

  const handleNotaChange = (idx: number, val: string) => {
    setNotas((prev) => ({ ...prev, [idx]: val }));
  };

  const calculation = useMemo(() => {
    let notaAcum = 0;
    let pesoAcum = 0;
    let pesoFaltante = 0;
    const faltantes: { name: string; peso: number }[] = [];

    config.campos.forEach((name, i) => {
      const val = parseFloat(notas[i] || '');
      const peso = config.pesos[i];
      if (!isNaN(val) && val >= 1 && val <= 5) {
        notaAcum += val * peso;
        pesoAcum += peso;
      } else {
        pesoFaltante += peso;
        faltantes.push({ name, peso });
      }
    });

    return { notaAcum, pesoAcum, pesoFaltante, faltantes };
  }, [notas, config]);

  const esSinExamen = ['11', '12'].includes(scp);

  const getSituacion = (nf: number) => {
    if (nf >= 4.0) return { label: 'Exonera', type: 'success' as const };
    if (nf >= 3.0) return { label: 'Examen reglamentado', type: 'warning' as const };
    if (nf >= 2.0) return { label: 'Tutoría + Examen', type: 'warning' as const };
    return { label: 'Recursar o Examen único', type: 'danger' as const };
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
        className="modal-contenido max-w-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5 pb-4 border-b border-[var(--border)]">
          <h2>
            <Calculator size={20} className="text-[var(--utec-cyan)]" />
            <span>Calculadora de notas SCP</span>
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-[4px] hover:bg-[var(--surface-alt)] text-[var(--text-muted)] cursor-pointer"
            aria-label="Cerrar"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mb-5">
          <label className="text-xs font-bold mb-1.5 block text-[var(--text-muted)]">
            Sistema de calificación (SCP)
          </label>
          <select
            className="w-full px-3 py-2.5 border border-[var(--border-strong)] bg-[var(--surface-alt)] rounded-[5px] text-sm font-medium text-[var(--text)] outline-none focus:border-[var(--utec-cyan)]"
            value={scp}
            onChange={(e) => {
              setScp(e.target.value);
              setNotas({});
            }}
          >
            {Object.keys(configuracionSCP).map((id) => (
              <option key={id} value={id}>
                SCP {id}: {configuracionSCP[id].campos.join(' + ')}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
          {config.campos.map((name, i) => (
            <div key={i} className="flex flex-col">
              <label className="text-xs font-semibold mb-1 text-[var(--text-secondary)]">
                {name} ({Math.round(config.pesos[i] * 100)}%)
              </label>
              <input
                type="number"
                step="0.01"
                min="1"
                max="5"
                className="px-3 py-2 border border-[var(--border-strong)] bg-[var(--surface-alt)] rounded-[5px] text-sm text-[var(--text)] tabular-nums outline-none focus:border-[var(--utec-cyan)]"
                placeholder="1.00 - 5.00"
                value={notas[i] || ''}
                onChange={(e) => handleNotaChange(i, e.target.value)}
              />
            </div>
          ))}
        </div>

        <div className="pt-5 border-t border-[var(--border)]">
          {calculation.faltantes.length === 0 ? (
            <ResultDisplay
              nf={calculation.notaAcum}
              sit={getSituacion(calculation.notaAcum)}
              isNoExamen={esSinExamen}
            />
          ) : calculation.faltantes.length === 1 ? (
            <PredictionDisplay
              fId={calculation.faltantes[0].name}
              fPeso={calculation.faltantes[0].peso}
              notaAcum={calculation.notaAcum}
              isNoExamen={esSinExamen}
            />
          ) : (
            <div className="text-center text-[var(--text-muted)] py-4 text-sm space-y-1">
              <p className="m-0">Ingresá más calificaciones para proyectar tu nota final.</p>
              <p className="text-xs font-semibold tabular-nums m-0">
                Potencial máximo: {(calculation.notaAcum + 5 * calculation.pesoFaltante).toFixed(2)}
              </p>
            </div>
          )}
        </div>

        <button className="btn-utec-primary w-full mt-6" onClick={onClose}>
          Cerrar calculadora
        </button>
      </motion.div>
    </motion.div>
  );
}

function ResultDisplay({
  nf,
  sit,
  isNoExamen,
}: {
  nf: number;
  sit: { label: string; type: 'success' | 'warning' | 'danger' };
  isNoExamen: boolean;
}) {
  const normNf = parseFloat(nf.toFixed(2));
  const Icon =
    sit.type === 'success' ? CheckCircle2 : sit.type === 'warning' ? AlertCircle : XCircle;

  return (
    <div className={`result-box text-center ${sit.type}`}>
      <div className="inline-flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider mb-2">
        <Icon size={15} />
        <span>{sit.label}</span>
      </div>
      <div className="text-5xl font-black mb-1 tabular-nums">{normNf.toFixed(2)}</div>
      <div className="text-xs opacity-80">Calificación final del curso</div>
      {!isNoExamen && normNf >= 3 && normNf < 4 && (
        <div className="text-xs mt-3 max-w-xs mx-auto opacity-90">
          Se requiere un mínimo de 3.00 en el examen para la aprobación final.
        </div>
      )}
    </div>
  );
}

function PredictionDisplay({
  fId,
  fPeso,
  notaAcum,
  isNoExamen,
}: {
  fId: string;
  fPeso: number;
  notaAcum: number;
  isNoExamen: boolean;
}) {
  const calc = (target: number) => {
    const res = (target - notaAcum) / fPeso;
    return res > 5 ? 'No alcanza' : Math.max(1, res).toFixed(2);
  };

  return (
    <div className="text-xs">
      <p className="font-bold mb-3 text-[var(--text-secondary)]">
        Nota necesaria en <span className="text-[var(--utec-cyan)]">{fId}</span>:
      </p>
      <div className="space-y-2 tabular-nums">
        <div className="flex justify-between items-center p-3 border border-[var(--success-border)] bg-[var(--success-bg)] rounded-[5px] text-[var(--success)]">
          <span className="font-semibold">Exoneración (4.00)</span>
          <span className="font-black text-sm">{calc(4)}</span>
        </div>
        {!isNoExamen && (
          <>
            <div className="flex justify-between items-center p-3 border border-[var(--cursada-border)] bg-[var(--cursada-bg)] rounded-[5px] text-[var(--cursada)]">
              <span className="font-semibold">Examen reglamentado (3.00)</span>
              <span className="font-black text-sm">{calc(3)}</span>
            </div>
            <div className="flex justify-between items-center p-3 border border-[var(--req-color)]/40 bg-[var(--req-bg)] rounded-[5px] text-[var(--req-color)]">
              <span className="font-semibold">Tutoría (2.00)</span>
              <span className="font-black text-sm">{calc(2)}</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
