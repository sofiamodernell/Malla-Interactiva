import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BarChart3, ChevronDown, ChevronRight, Maximize2, Minimize2, X } from 'lucide-react';
import { Materia, MateriaEstado, Semestre } from '../types';

const AREA_COLORS: Record<string, string> = {
  'Ciencias Básicas': '#00A9E0',
  Básicas: '#00A9E0',
  Integración: '#00A9E0',
  Informática: '#184897',
  'Troncal Académica': '#184897',
  'Electricidad/Electrónica': '#F6CA21',
  Electrónica: '#F6CA21',
  Mecánica: '#DE7A27',
  Mecatrónica: '#DF2B31',
  Competencias: '#86BB4C',
  'Troncal Profesional': '#86BB4C',
  'Troncal de Formación Profesional': '#9333EA',
  Telemática: '#0077A8',
  Soporte: '#0E9F8E',
  Idiomas: '#4A78C2',
  Optativa: '#B53D5E',
  General: '#64748B',
  Otro: '#111827',
};

function getAreaColor(area: string): string {
  return AREA_COLORS[area] || '#64748B';
}

function normalizeAreaName(rawArea: string): string {
  const trimmed = (rawArea || '').trim();
  if (!trimmed) return 'General';
  if (trimmed === 'Otros') return 'Otro';
  return trimmed;
}

export interface AreaStatItem {
  area: string;
  shortArea: string;
  color: string;
  aprobados: number;
  cursados: number;
  pendientes: number;
  total: number;
  pctAprobado: number;
  materiasAprobadas: number;
  materiasCursadas: number;
  totalMaterias: number;
  materias: {
    materia: Materia;
    sem: number;
    estado: MateriaEstado;
    completada: boolean;
  }[];
}

interface SemesterStatItem {
  semLabel: string;
  sem: number;
  aprobados: number;
  cursados: number;
  pendientes: number;
  total: number;
  acumuladoAprobados: number;
  acumuladoTotal: number;
  pctAcumulado: number;
}

interface FloatingStatsPanelProps {
  careerTitle: string;
  careerPlan: string;
  plan: Semestre[];
  todasLasMaterias: Materia[];
  estadoMaterias: Map<string, MateriaEstado>;
  isMateriaCompletada: (m: Materia) => boolean;
  totalCreditos: number;
  maxCreditos: number;
  cursadasCount: number;
  cursadasCredits: number;
  onClose: () => void;
}

interface CustomTooltipPayloadEntry {
  payload?: AreaStatItem | SemesterStatItem | { name: string; value: number; color: string };
}

function AreaTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: ReadonlyArray<CustomTooltipPayloadEntry>;
}) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0]?.payload as AreaStatItem | undefined;
  if (!item || !item.area) return null;

  return (
    <div className="bg-[var(--surface)] border border-[var(--border-strong)] rounded-[6px] px-3 py-2 shadow-md text-xs space-y-1 min-w-[185px]">
      <div className="flex items-center gap-1.5 font-bold text-[var(--text)] border-b border-[var(--border)] pb-1">
        <span
          className="w-2.5 h-2.5 rounded-[2px] shrink-0"
          style={{ backgroundColor: item.color }}
          aria-hidden="true"
        />
        <span className="truncate">{item.area}</span>
      </div>
      <div className="flex justify-between gap-4 tabular-nums">
        <span className="text-[var(--text-muted)]">Aprobados:</span>
        <span className="font-bold text-[var(--text)]">
          {item.aprobados} / {item.total} cr. ({item.pctAprobado.toFixed(0)}%)
        </span>
      </div>
      {item.cursados > 0 && (
        <div className="flex justify-between gap-4 tabular-nums">
          <span className="text-[var(--cursada)]">Cursadas:</span>
          <span className="font-semibold text-[var(--cursada)]">{item.cursados} cr.</span>
        </div>
      )}
      <div className="flex justify-between gap-4 tabular-nums">
        <span className="text-[var(--text-muted)]">Pendientes:</span>
        <span className="font-semibold text-[var(--text-secondary)]">{item.pendientes} cr.</span>
      </div>
      <div className="flex justify-between gap-4 tabular-nums pt-0.5 border-t border-[var(--border)] text-[11px] text-[var(--text-muted)]">
        <span>Materias aprobadas</span>
        <span className="font-semibold text-[var(--text)]">
          {item.materiasAprobadas}/{item.totalMaterias}
        </span>
      </div>
    </div>
  );
}

function SemesterTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: ReadonlyArray<CustomTooltipPayloadEntry>;
}) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0]?.payload as SemesterStatItem | undefined;
  if (!item || item.sem === undefined) return null;

  return (
    <div className="bg-[var(--surface)] border border-[var(--border-strong)] rounded-[6px] px-3 py-2 shadow-md text-xs space-y-1 min-w-[175px]">
      <div className="font-bold text-[var(--text)] border-b border-[var(--border)] pb-1">
        Semestre {item.sem}
      </div>
      <div className="flex justify-between gap-4 tabular-nums">
        <span className="text-[var(--success)]">Aprobados:</span>
        <span className="font-bold text-[var(--text)]">
          {item.aprobados} / {item.total} cr.
        </span>
      </div>
      {item.cursados > 0 && (
        <div className="flex justify-between gap-4 tabular-nums">
          <span className="text-[var(--cursada)]">Cursadas:</span>
          <span className="font-semibold text-[var(--cursada)]">{item.cursados} cr.</span>
        </div>
      )}
      <div className="flex justify-between gap-4 tabular-nums">
        <span className="text-[var(--text-muted)]">Pendientes:</span>
        <span className="font-semibold text-[var(--text-secondary)]">{item.pendientes} cr.</span>
      </div>
      <div className="flex justify-between gap-4 tabular-nums pt-0.5 border-t border-[var(--border)] text-[11px] text-[var(--text-muted)]">
        <span>Acumulado carrera</span>
        <span className="font-bold text-[var(--utec-cyan)]">
          {item.acumuladoAprobados} cr. ({item.pctAcumulado.toFixed(1)}%)
        </span>
      </div>
    </div>
  );
}

function DonutTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: ReadonlyArray<CustomTooltipPayloadEntry>;
}) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0]?.payload as { name: string; value: number; color: string } | undefined;
  if (!item || !item.name) return null;

  return (
    <div className="bg-[var(--surface)] border border-[var(--border-strong)] rounded-[6px] px-2.5 py-1.5 shadow-md text-xs flex items-center gap-2 tabular-nums">
      <span
        className="w-2 h-2 rounded-[2px] shrink-0"
        style={{ backgroundColor: item.color }}
        aria-hidden="true"
      />
      <span className="font-semibold text-[var(--text)]">{item.name}:</span>
      <span className="font-bold text-[var(--text)]">{item.value} cr.</span>
    </div>
  );
}

export default function FloatingStatsPanel({
  careerTitle,
  careerPlan,
  plan,
  todasLasMaterias,
  estadoMaterias,
  isMateriaCompletada,
  totalCreditos,
  maxCreditos,
  cursadasCount,
  cursadasCredits,
  onClose,
}: FloatingStatsPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [sortBy, setSortBy] = useState<'total' | 'pct'>('total');
  const [semChartMode, setSemChartMode] = useState<'barras' | 'acumulado'>('barras');
  const [expandedArea, setExpandedArea] = useState<string | null>(null);

  const reduceMotion = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );

  const semBySubjectId = useMemo(() => {
    const map = new Map<string, number>();
    plan.forEach((s) => s.materias.forEach((m) => map.set(m.id, s.sem)));
    return map;
  }, [plan]);

  const areaStats = useMemo<AreaStatItem[]>(() => {
    const groups = new Map<
      string,
      {
        aprobados: number;
        cursados: number;
        total: number;
        materiasAprobadas: number;
        materiasCursadas: number;
        totalMaterias: number;
        materias: AreaStatItem['materias'];
      }
    >();

    todasLasMaterias.forEach((m) => {
      const area = normalizeAreaName(m.a);
      if (!groups.has(area)) {
        groups.set(area, {
          aprobados: 0,
          cursados: 0,
          total: 0,
          materiasAprobadas: 0,
          materiasCursadas: 0,
          totalMaterias: 0,
          materias: [],
        });
      }
      const g = groups.get(area)!;
      const st = estadoMaterias.get(m.id) || 0;
      const completada = isMateriaCompletada(m);

      g.total += m.c;
      g.totalMaterias += 1;

      if (completada) {
        g.aprobados += m.c;
        g.materiasAprobadas += 1;
      } else if (st === 1 || st === 2) {
        g.cursados += m.c;
        g.materiasCursadas += 1;
      }

      g.materias.push({
        materia: m,
        sem: semBySubjectId.get(m.id) || 1,
        estado: st,
        completada,
      });
    });

    const list: AreaStatItem[] = Array.from(groups.entries()).map(([area, g]) => {
      const pendientes = Math.max(0, g.total - g.aprobados - g.cursados);
      const pctAprobado = g.total > 0 ? (g.aprobados / g.total) * 100 : 0;
      const shortArea =
        area === 'Electricidad/Electrónica'
          ? 'Elec./Electrónica'
          : area === 'Troncal Académica'
          ? 'Troncal Acad.'
          : area === 'Troncal Profesional'
          ? 'Troncal Prof.'
          : area === 'Troncal de Formación Profesional'
          ? 'Troncal Form. Prof.'
          : area;

      return {
        area,
        shortArea,
        color: getAreaColor(area),
        aprobados: g.aprobados,
        cursados: g.cursados,
        pendientes,
        total: g.total,
        pctAprobado,
        materiasAprobadas: g.materiasAprobadas,
        materiasCursadas: g.materiasCursadas,
        totalMaterias: g.totalMaterias,
        materias: g.materias.sort((a, b) => a.sem - b.sem || a.materia.n.localeCompare(b.materia.n)),
      };
    });

    return list.sort((a, b) => {
      if (sortBy === 'pct') {
        return b.pctAprobado - a.pctAprobado || b.aprobados - a.aprobados || b.total - a.total;
      }
      return b.total - a.total || b.aprobados - a.aprobados;
    });
  }, [todasLasMaterias, estadoMaterias, isMateriaCompletada, semBySubjectId, sortBy]);

  const semesterStats = useMemo<SemesterStatItem[]>(() => {
    let runningApproved = 0;
    let runningTotal = 0;

    return plan.map((s) => {
      let aprobados = 0;
      let cursados = 0;
      let total = 0;

      s.materias.forEach((m) => {
        const st = estadoMaterias.get(m.id) || 0;
        const completada = isMateriaCompletada(m);
        total += m.c;
        if (completada) {
          aprobados += m.c;
        } else if (st === 1 || st === 2) {
          cursados += m.c;
        }
      });

      runningApproved += aprobados;
      runningTotal += total;

      return {
        semLabel: `S${s.sem}`,
        sem: s.sem,
        aprobados,
        cursados,
        pendientes: Math.max(0, total - aprobados - cursados),
        total,
        acumuladoAprobados: runningApproved,
        acumuladoTotal: runningTotal,
        pctAcumulado: maxCreditos > 0 ? (runningApproved / maxCreditos) * 100 : 0,
      };
    });
  }, [plan, estadoMaterias, isMateriaCompletada, maxCreditos]);

  const pendientesCreditos = Math.max(0, maxCreditos - totalCreditos - cursadasCredits);
  const porcentajeAprobado = maxCreditos > 0 ? (totalCreditos / maxCreditos) * 100 : 0;

  const donutData = useMemo(() => {
    const raw = [
      { name: 'Aprobados', value: totalCreditos, color: '#00A9E0' },
      { name: 'Cursadas', value: cursadasCredits, color: '#EAB308' },
      { name: 'Pendientes', value: pendientesCreditos, color: '#E2E8F0' },
    ];
    return raw.filter((d) => d.value > 0);
  }, [totalCreditos, cursadasCredits, pendientesCreditos]);

  const approvedSubjectsCount = useMemo(
    () => todasLasMaterias.filter((m) => isMateriaCompletada(m)).length,
    [todasLasMaterias, isMateriaCompletada]
  );

  const areaChartHeight = Math.max(220, areaStats.length * 30 + 24);

  return (
    <>
      {/* Subtle tap-to-close backdrop on mobile only; desktop remains unobstructed so user can edit courses live */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.16 }}
        className="fixed inset-0 z-[155] bg-slate-900/35 backdrop-blur-[2px] md:hidden"
        onClick={onClose}
        aria-hidden="true"
      />

      <motion.aside
        role="dialog"
        aria-label="Panel flotante de estadísticas académicas"
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed z-[160] bg-[var(--surface)] border border-[var(--border-strong)] rounded-[8px] shadow-[var(--shadow-modal)] flex flex-col overflow-hidden inset-x-3 bottom-[98px] max-h-[74dvh] md:inset-x-auto md:right-5 md:bottom-[68px] md:max-h-[calc(100dvh-100px)] transition-[width] duration-200 ${
          isExpanded ? 'md:w-[680px]' : 'md:w-[460px] lg:w-[500px]'
        }`}
      >
        {/* Header */}
        <div className="px-4 py-3 border-b border-[var(--border)] bg-[var(--surface)] flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <BarChart3 size={17} className="text-[var(--utec-cyan)] shrink-0" />
              <h2 className="text-sm sm:text-base font-black text-[var(--text)] m-0 truncate">
                Estadísticas de avance
              </h2>
            </div>
            <p className="text-[11px] text-[var(--text-muted)] m-0 mt-0.5 truncate">
              {careerTitle}
              {careerPlan ? ` · ${careerPlan}` : ''}
            </p>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              className="hidden md:inline-flex p-1.5 rounded-[4px] hover:bg-[var(--surface-alt)] text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-pointer"
              title={isExpanded ? 'Vista compacta' : 'Ampliar panel'}
              aria-label={isExpanded ? 'Vista compacta' : 'Ampliar panel'}
            >
              {isExpanded ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-[4px] hover:bg-[var(--surface-alt)] text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-pointer"
              title="Cerrar estadísticas"
              aria-label="Cerrar panel de estadísticas"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar px-4 py-3.5 space-y-5">
          {/* Overview Row: Donut Chart + Core Counters */}
          <div className="grid grid-cols-[108px_1fr] sm:grid-cols-[120px_1fr] items-center gap-4 pb-4 border-b border-[var(--border)]">
            <div className="relative w-[108px] h-[108px] sm:w-[120px] sm:h-[120px] shrink-0">
              <ResponsiveContainer width="100%" height="100%" minWidth={0} initialDimension={{ width: 120, height: 120 }}>
                <PieChart>
                  <Pie
                    data={donutData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius="64%"
                    outerRadius="92%"
                    paddingAngle={donutData.length > 1 ? 2 : 0}
                    stroke="none"
                    startAngle={90}
                    endAngle={-270}
                    isAnimationActive={!reduceMotion}
                  >
                    {donutData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<DonutTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none tabular-nums">
                <span className="text-base sm:text-lg font-black text-[var(--text)] leading-none">
                  {porcentajeAprobado.toFixed(0)}%
                </span>
                <span className="text-[10px] font-medium text-[var(--text-muted)] mt-0.5">avance</span>
              </div>
            </div>

            <div className="min-w-0 space-y-2 text-xs tabular-nums">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] font-medium">
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-[#00A9E0] shrink-0" aria-hidden="true" />
                  Aprobados
                </span>
                <span className="font-bold text-[var(--text)]">
                  {totalCreditos} / {maxCreditos} cr.
                </span>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] font-medium">
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-[#EAB308] shrink-0" aria-hidden="true" />
                  Cursadas ({cursadasCount})
                </span>
                <span className="font-bold text-[var(--cursada)]">{cursadasCredits} cr.</span>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] font-medium">
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-[#E2E8F0] shrink-0" aria-hidden="true" />
                  Restantes
                </span>
                <span className="font-semibold text-[var(--text-muted)]">{pendientesCreditos} cr.</span>
              </div>

              <div className="pt-1.5 border-t border-[var(--border)] flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                <span>Asignaturas completas</span>
                <span className="font-bold text-[var(--text)]">
                  {approvedSubjectsCount} / {todasLasMaterias.length}
                </span>
              </div>
            </div>
          </div>

          {totalCreditos === 0 && cursadasCount === 0 && (
            <p className="text-xs text-[var(--text-muted)] bg-[var(--surface-alt)] border border-[var(--border)] rounded-[6px] px-3 py-2 m-0">
              Todavía no marcaste materias. Hacé clic sobre las asignaturas de la malla para ver cómo evolucionan estas
              gráficas en tiempo real.
            </p>
          )}

          {/* Chart 1: Credits by Thematic Area */}
          <section className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text)] m-0">
                Créditos por área temática
              </h3>
              <div className="flex items-center gap-3 text-[11px] text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-[2px] bg-[var(--utec-cyan)]" aria-hidden="true" />
                  Aprob. (color área)
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-[2px] bg-[#EAB308]" aria-hidden="true" />
                  Cursada
                </span>
              </div>
            </div>

            <div className="w-full" style={{ height: areaChartHeight }}>
              <ResponsiveContainer width="100%" height="100%" minWidth={0} initialDimension={{ width: 320, height: areaChartHeight }}>
                <BarChart
                  data={areaStats}
                  layout="vertical"
                  margin={{ top: 4, right: 10, left: 4, bottom: 0 }}
                  barSize={14}
                >
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
                  <XAxis
                    type="number"
                    tick={{ fontSize: 10, fill: '#5F6B7A' }}
                    axisLine={{ stroke: '#E2E8F0' }}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="shortArea"
                    width={112}
                    tick={{ fontSize: 11, fill: '#374151', fontWeight: 600 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<AreaTooltip />} cursor={{ fill: 'rgba(0, 169, 224, 0.06)' }} />
                  <Bar
                    dataKey="aprobados"
                    stackId="area"
                    name="Aprobados"
                    isAnimationActive={!reduceMotion}
                  >
                    {areaStats.map((entry) => (
                      <Cell key={entry.area} fill={entry.color} />
                    ))}
                  </Bar>
                  <Bar
                    dataKey="cursados"
                    stackId="area"
                    name="Cursadas"
                    fill="#EAB308"
                    isAnimationActive={!reduceMotion}
                  />
                  <Bar
                    dataKey="pendientes"
                    stackId="area"
                    name="Pendientes"
                    fill="#E2E8F0"
                    radius={[0, 3, 3, 0]}
                    isAnimationActive={!reduceMotion}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Chart 2: Semester Progress / Cumulative Curve */}
          <section className="space-y-2.5 pt-4 border-t border-[var(--border)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text)] m-0">
                Avance por semestre
              </h3>

              <div className="inline-flex items-center p-0.5 rounded-[5px] bg-[var(--surface-alt)] border border-[var(--border)]">
                <button
                  type="button"
                  onClick={() => setSemChartMode('barras')}
                  className={`px-2 py-1 text-[11px] font-semibold rounded-[4px] transition-colors cursor-pointer ${
                    semChartMode === 'barras'
                      ? 'bg-[var(--surface)] text-[var(--utec-cyan)] shadow-xs'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  Por semestre
                </button>
                <button
                  type="button"
                  onClick={() => setSemChartMode('acumulado')}
                  className={`px-2 py-1 text-[11px] font-semibold rounded-[4px] transition-colors cursor-pointer ${
                    semChartMode === 'acumulado'
                      ? 'bg-[var(--surface)] text-[var(--utec-cyan)] shadow-xs'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  Acumulado
                </button>
              </div>
            </div>

            <div className="w-full h-[180px]">
              <ResponsiveContainer width="100%" height="100%" minWidth={0} initialDimension={{ width: 320, height: 180 }}>
                {semChartMode === 'barras' ? (
                  <BarChart data={semesterStats} margin={{ top: 6, right: 8, left: -18, bottom: 0 }} barSize={18}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis
                      dataKey="semLabel"
                      tick={{ fontSize: 10, fill: '#5F6B7A', fontWeight: 600 }}
                      axisLine={{ stroke: '#E2E8F0' }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 10, fill: '#5F6B7A' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip content={<SemesterTooltip />} cursor={{ fill: 'rgba(0, 169, 224, 0.06)' }} />
                    <Bar
                      dataKey="aprobados"
                      stackId="sem"
                      name="Aprobados"
                      fill="#86BB4C"
                      isAnimationActive={!reduceMotion}
                    />
                    <Bar
                      dataKey="cursados"
                      stackId="sem"
                      name="Cursadas"
                      fill="#EAB308"
                      isAnimationActive={!reduceMotion}
                    />
                    <Bar
                      dataKey="pendientes"
                      stackId="sem"
                      name="Pendientes"
                      fill="#E2E8F0"
                      radius={[3, 3, 0, 0]}
                      isAnimationActive={!reduceMotion}
                    />
                  </BarChart>
                ) : (
                  <AreaChart data={semesterStats} margin={{ top: 6, right: 8, left: -14, bottom: 0 }}>
                    <defs>
                      <linearGradient id="utecCyanGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00A9E0" stopOpacity={0.32} />
                        <stop offset="95%" stopColor="#00A9E0" stopOpacity={0.03} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis
                      dataKey="semLabel"
                      tick={{ fontSize: 10, fill: '#5F6B7A', fontWeight: 600 }}
                      axisLine={{ stroke: '#E2E8F0' }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 10, fill: '#5F6B7A' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip content={<SemesterTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="acumuladoTotal"
                      name="Meta del plan"
                      stroke="#CBD5E1"
                      strokeDasharray="4 4"
                      strokeWidth={1.5}
                      fill="transparent"
                      isAnimationActive={!reduceMotion}
                    />
                    <Area
                      type="monotone"
                      dataKey="acumuladoAprobados"
                      name="Créditos aprobados"
                      stroke="#00A9E0"
                      strokeWidth={2.2}
                      fill="url(#utecCyanGradient)"
                      isAnimationActive={!reduceMotion}
                    />
                  </AreaChart>
                )}
              </ResponsiveContainer>
            </div>
          </section>

          {/* Detailed Breakdown by Thematic Area */}
          <section className="space-y-2.5 pt-4 border-t border-[var(--border)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text)] m-0">
                Desglose por área ({areaStats.length})
              </h3>
              <div className="inline-flex items-center p-0.5 rounded-[5px] bg-[var(--surface-alt)] border border-[var(--border)]">
                <button
                  type="button"
                  onClick={() => setSortBy('total')}
                  className={`px-2 py-0.5 text-[11px] font-semibold rounded-[4px] transition-colors cursor-pointer ${
                    sortBy === 'total'
                      ? 'bg-[var(--surface)] text-[var(--utec-cyan)] shadow-xs'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  Por créditos
                </button>
                <button
                  type="button"
                  onClick={() => setSortBy('pct')}
                  className={`px-2 py-0.5 text-[11px] font-semibold rounded-[4px] transition-colors cursor-pointer ${
                    sortBy === 'pct'
                      ? 'bg-[var(--surface)] text-[var(--utec-cyan)] shadow-xs'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  Por %
                </button>
              </div>
            </div>

            <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
              {areaStats.map((item) => {
                const isOpen = expandedArea === item.area;
                const pctApprovedWidth = item.total > 0 ? (item.aprobados / item.total) * 100 : 0;
                const pctCursadaWidth = item.total > 0 ? (item.cursados / item.total) * 100 : 0;

                return (
                  <div key={item.area} className="py-2.5">
                    <button
                      type="button"
                      onClick={() => setExpandedArea((prev) => (prev === item.area ? null : item.area))}
                      className="w-full text-left flex flex-col gap-1.5 cursor-pointer group"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2 min-w-0">
                          {isOpen ? (
                            <ChevronDown size={13} className="text-[var(--utec-cyan)] shrink-0" />
                          ) : (
                            <ChevronRight
                              size={13}
                              className="text-[var(--text-muted)] group-hover:text-[var(--utec-cyan)] shrink-0"
                            />
                          )}
                          <span
                            className="w-2.5 h-2.5 rounded-[2px] shrink-0"
                            style={{ backgroundColor: item.color }}
                            aria-hidden="true"
                          />
                          <span className="font-bold text-[var(--text)] truncate">{item.area}</span>
                          <span className="text-[11px] text-[var(--text-muted)] tabular-nums shrink-0">
                            · {item.materiasAprobadas}/{item.totalMaterias} mat.
                          </span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 tabular-nums">
                          <span className="font-bold text-[var(--text)]">
                            {item.aprobados}/{item.total} cr.
                          </span>
                          <span className="text-[11px] font-bold text-[var(--text-muted)] w-9 text-right">
                            {item.pctAprobado.toFixed(0)}%
                          </span>
                        </div>
                      </div>

                      <div className="h-1.5 w-full rounded-[3px] bg-[var(--surface-alt)] overflow-hidden flex">
                        {pctApprovedWidth > 0 && (
                          <div
                            className="h-full transition-[width] duration-300"
                            style={{ width: `${pctApprovedWidth}%`, backgroundColor: item.color }}
                          />
                        )}
                        {pctCursadaWidth > 0 && (
                          <div
                            className="h-full transition-[width] duration-300 bg-[#EAB308]"
                            style={{ width: `${pctCursadaWidth}%` }}
                          />
                        )}
                      </div>
                    </button>

                    {isOpen && (
                      <ul className="mt-2 ml-5 space-y-1 text-[11px] border-t border-[var(--border)] pt-2">
                        {item.materias.map(({ materia, sem, estado, completada }) => (
                          <li
                            key={materia.id}
                            className="flex items-center justify-between gap-2 py-0.5 text-[var(--text-secondary)]"
                          >
                            <span className="truncate">
                              <span className="text-[var(--text-muted)] tabular-nums mr-1.5">S{sem}</span>
                              {materia.n}
                            </span>
                            <span className="flex items-center gap-2 shrink-0 tabular-nums">
                              <span className="text-[var(--text-muted)]">{materia.c} cr.</span>
                              <span
                                className={`font-bold ${
                                  completada
                                    ? 'text-[var(--success)]'
                                    : estado === 2 || estado === 1
                                    ? 'text-[var(--cursada)]'
                                    : 'text-[var(--text-muted)]'
                                }`}
                              >
                                {completada
                                  ? 'Aprobada'
                                  : estado === 2
                                  ? 'Parcial'
                                  : estado === 1
                                  ? 'Cursada'
                                  : 'Pendiente'}
                              </span>
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </motion.aside>
    </>
  );
}
