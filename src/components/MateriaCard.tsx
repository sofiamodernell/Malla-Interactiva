import React from 'react';
import { CheckCircle2, Clock, GitBranch, Lock, Pencil } from 'lucide-react';
import { Materia } from '../types';
import { BottleneckItem } from '../utils';

interface MateriaCardProps {
  key?: string | number;
  materia: Materia;
  estado: number;
  isBlocked: boolean;
  isCompletada: boolean;
  isHighlighted: boolean;
  isReq: boolean;
  isPost: boolean;
  isCustomized?: boolean;
  hasConnections?: boolean;
  bottleneck?: BottleneckItem;
  onOpenPrioritizer?: () => void;
  onEditOptativa?: () => void;
  onInspectConnections?: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onClick: () => void;
}

export default function MateriaCard({
  materia,
  estado,
  isBlocked,
  isCompletada,
  isHighlighted,
  isReq,
  isPost,
  isCustomized,
  hasConnections,
  bottleneck,
  onOpenPrioritizer,
  onEditOptativa,
  onInspectConnections,
  onMouseEnter,
  onMouseLeave,
  onClick,
}: MateriaCardProps) {
  const isExamBlocked = Boolean(estado === 1 && bottleneck && !bottleneck.canTakeExamNow);
  const showBottleneckCue = Boolean(
    estado === 1 && bottleneck && (isExamBlocked || bottleneck.cascadeCount > 0)
  );
  const classNames = [
    'materia',
    estado === 1 ? 'cursada' : '',
    estado === 2 ? 'aprobada' : '',
    estado === 2 && !isCompletada ? 'pendiente-anual' : '',
    isBlocked ? 'bloqueada' : '',
    isHighlighted ? 'highlight-self' : '',
    isReq ? 'highlight-req' : '',
    isPost ? 'highlight-post' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      id={materia.id}
      role="button"
      tabIndex={0}
      className={classNames}
      data-area={materia.a}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') onMouseEnter();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') onMouseLeave();
      }}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <div className="flex justify-between items-center gap-2 text-[11px]">
        <span className="text-[var(--text-muted)] font-medium truncate">
          {materia.a || 'General'}
        </span>

        <div className="flex items-center gap-1.5 shrink-0">
          {isReq && (
            <span className="font-bold text-[var(--req-color)]">Previa</span>
          )}
          {isPost && (
            <span className="font-bold text-[var(--utec-cyan)]">Habilita</span>
          )}
          {!isReq && !isPost && estado === 2 && isCompletada && (
            <span className="inline-flex items-center gap-1 font-bold text-[var(--success)]">
              <CheckCircle2 size={12} /> Aprobada
            </span>
          )}
          {!isReq && !isPost && estado === 2 && !isCompletada && (
            <span className="inline-flex items-center gap-1 font-bold text-[var(--cursada)]">
              <Clock size={12} /> Parcial
            </span>
          )}
          {!isReq && !isPost && estado === 1 && (
            <span className="inline-flex items-center gap-1 font-bold text-[var(--cursada)]">
              <Clock size={12} /> Cursada
            </span>
          )}
          {!isReq && !isPost && estado === 0 && isBlocked && (
            <span className="inline-flex items-center gap-1 font-medium text-[var(--text-muted)]">
              <Lock size={11} /> Bloqueada
            </span>
          )}
        </div>
      </div>

      <span className="materia-name">{materia.n}</span>

      <div className="materia-info">
        <span>{materia.c} créditos</span>
        <div className="flex items-center gap-1.5">
          {materia.anualId && <span className="font-semibold">Anual</span>}
          {showBottleneckCue && bottleneck && onOpenPrioritizer && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenPrioritizer();
              }}
              onKeyDown={(e) => e.stopPropagation()}
              title={
                isExamBlocked
                  ? `Examen bloqueado: requiere aprobar ${bottleneck.blockedExamBy.map((b) => b.materia.n).join(', ')}`
                  : bottleneck.immediateCount > 0
                  ? `Aprobarla habilita ${bottleneck.immediateCount} materia(s) de inmediato (${bottleneck.cascadeCount} en cadena)`
                  : `Impacta en ${bottleneck.cascadeCount} materia(s) posteriores en cadena`
              }
              className={`text-[10px] font-bold whitespace-nowrap bg-transparent border-0 p-0 cursor-pointer hover:underline ${
                isExamBlocked
                  ? 'text-[var(--req-color)]'
                  : bottleneck.immediateCount > 0
                  ? 'text-[var(--utec-cyan)]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              {isExamBlocked
                ? 'Ex. bloqueado'
                : bottleneck.immediateCount > 0
                ? `Destraba ${bottleneck.immediateCount}`
                : `Cadena ${bottleneck.cascadeCount}`}
            </button>
          )}
          {hasConnections && onInspectConnections && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onInspectConnections();
              }}
              onKeyDown={(e) => e.stopPropagation()}
              title="Ver previas y materias que habilita"
              aria-label={`Ver previas y correlativas de ${materia.n}`}
              className="inline-flex md:hidden items-center gap-1 px-1.5 py-0.5 rounded-[4px] border border-[var(--border)] bg-[var(--surface-alt)] text-[10px] font-semibold text-[var(--text-secondary)] hover:border-[var(--utec-cyan)] hover:text-[var(--utec-cyan)] transition-colors cursor-pointer"
            >
              <GitBranch size={10} />
              <span>Previas</span>
            </button>
          )}
          {onEditOptativa && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onEditOptativa();
              }}
              onKeyDown={(e) => e.stopPropagation()}
              title="Personalizar nombre y créditos de esta optativa"
              aria-label={`Personalizar ${materia.n}`}
              className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-[4px] border text-[10px] font-bold transition-colors cursor-pointer ${
                isCustomized
                  ? 'border-[var(--utec-cyan)]/40 bg-[var(--utec-cyan-soft)] text-[var(--utec-cyan)]'
                  : 'border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-secondary)] hover:border-[var(--utec-cyan)] hover:text-[var(--utec-cyan)]'
              }`}
            >
              <Pencil size={10} />
              <span>{isCustomized ? 'Editada' : 'Editar'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
