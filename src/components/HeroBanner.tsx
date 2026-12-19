import React from 'react';
import { CareerMeta, CARRERAS_UTEC, nombresCarreras } from '../data';

interface HeroBannerProps {
  baseUrl: string;
  careerMeta: CareerMeta;
  carreraActual: string;
  onCareerChange: (nextCareer: string) => void;
  onTitleClick: () => void;
  onOpenContact: () => void;
  semesterCount: number;
  subjectCount: number;
  maxCreditos: number;
  liveUsers: number;
  totalVisits: number | null;
}

export default function HeroBanner({
  baseUrl,
  careerMeta,
  carreraActual,
  onCareerChange,
  onTitleClick,
  onOpenContact,
  semesterCount,
  subjectCount,
  maxCreditos,
  liveUsers,
  totalVisits,
}: HeroBannerProps) {
  return (
    <section
      className="utec-hero-banner px-4 sm:px-7 py-4 sm:py-8"
      style={{
        backgroundImage: `url('${baseUrl}assets/aistudio/trama-hero-mosaico_ee0195c5.svg'), url('./assets/aistudio/trama-hero-mosaico_ee0195c5.svg')`,
      }}
    >
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6">
        {/* Left Typographic Lockup matching UTEC Portal reference */}
        <div className="space-y-1.5 sm:space-y-2 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-[11px] sm:text-sm font-light uppercase tracking-widest text-[var(--text-muted)]">
            <span
              className="inline-block w-2 h-2 rounded-[2px] shrink-0"
              style={{ backgroundColor: careerMeta.departmentColor }}
              aria-hidden="true"
            />
            <span>{careerMeta.department}</span>
          </div>

          <h1
            onClick={onTitleClick}
            className="text-[1.75rem] sm:text-[2.75rem] lg:text-5xl font-black tracking-tight text-[var(--text)] leading-[1.08] select-none cursor-default"
            style={{ textWrap: 'balance' }}
          >
            Malla Curricular{' '}
            <span className="text-[var(--utec-cyan)]">Interactiva</span>
          </h1>

          <p className="flex items-center gap-2.5 sm:gap-3 text-sm sm:text-lg text-[var(--text-secondary)]">
            <svg
              viewBox="0 0 100 100"
              className="w-7 h-7 sm:w-8 sm:h-8 shrink-0"
              aria-hidden="true"
            >
              <circle cx="50" cy="50" r="48" fill={careerMeta.departmentColor} />
              <g stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" fill="none">
                {/* 6 radial spokes */}
                <line x1="50" y1="43.8" x2="50" y2="26.2" />
                <line x1="55.37" y1="46.9" x2="70.61" y2="38.1" />
                <line x1="55.37" y1="53.1" x2="70.61" y2="61.9" />
                <line x1="50" y1="56.2" x2="50" y2="73.8" />
                <line x1="44.63" y1="53.1" x2="29.39" y2="61.9" />
                <line x1="44.63" y1="46.9" x2="29.39" y2="38.1" />
                {/* 6 outer edges */}
                <line x1="55.54" y1="23.2" x2="70.44" y2="31.8" />
                <line x1="75.98" y1="41.4" x2="75.98" y2="58.6" />
                <line x1="70.44" y1="68.2" x2="55.54" y2="76.8" />
                <line x1="44.46" y1="76.8" x2="29.56" y2="68.2" />
                <line x1="24.02" y1="58.6" x2="24.02" y2="41.4" />
                <line x1="29.56" y1="31.8" x2="44.46" y2="23.2" />
              </g>
            </svg>
            <span className="leading-snug">
              <span className="font-normal">{careerMeta.prefix} </span>
              <strong className="font-bold text-[var(--text)]">{careerMeta.name}</strong>
              <span className="mx-1.5 sm:mx-2 text-[var(--border-strong)]" aria-hidden="true">·</span>
              <span className="text-xs sm:text-sm text-[var(--text-muted)]">{careerMeta.plan}</span>
            </span>
          </p>

          {/* Quiet unboxed metadata */}
          <div className="flex flex-wrap items-center gap-x-2.5 sm:gap-x-3 gap-y-1 pt-0.5 text-[11px] sm:text-xs text-[var(--text-muted)] tabular-nums">
            <span>{semesterCount} semestres</span>
            <span aria-hidden="true">·</span>
            <span>{subjectCount} asignaturas</span>
            <span aria-hidden="true">·</span>
            <span>{maxCreditos} créditos totales</span>
            <span aria-hidden="true">·</span>
            <span>{liveUsers} en línea</span>
            {totalVisits !== null && (
              <>
                <span aria-hidden="true">·</span>
                <span>{totalVisits.toLocaleString('es-UY')} visitas</span>
              </>
            )}
          </div>
        </div>

        {/* Right Zone: Career Selector */}
        <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3 sm:gap-4 w-full lg:w-auto">
          <div className="flex flex-col gap-1.5 w-full sm:w-auto">
            <label
              htmlFor="career-select"
              className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]"
            >
              Plan de estudios
            </label>
            <select
              id="career-select"
              value={carreraActual}
              onChange={(e) => onCareerChange(e.target.value)}
              className="bg-[var(--surface)] text-[var(--text)] border border-[var(--border-strong)] rounded-[5px] px-3 py-2 text-xs sm:text-sm font-bold outline-none focus:border-[var(--utec-cyan)] cursor-pointer shadow-xs w-full sm:w-auto sm:min-w-[260px]"
            >
              {Object.keys(nombresCarreras).map((key) => {
                const meta = CARRERAS_UTEC[key];
                return (
                  <option key={key} value={key}>
                    {meta ? `${meta.prefix} ${meta.name} (${meta.plan})` : nombresCarreras[key].titulo}
                  </option>
                );
              })}
            </select>
            <p className="text-[11px] text-[var(--text-muted)] m-0">
              ¿Tu carrera no aparece o querés colaborar?{' '}
              <button
                type="button"
                onClick={onOpenContact}
                className="font-semibold text-[var(--utec-cyan)] hover:underline cursor-pointer bg-transparent border-0 p-0 inline"
              >
                Contactame por correo
              </button>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
