import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import {  Mail,  X,  Copy,  Check,  ExternalLink,  Code2,  Plus,  Trash2,  Download,  FileCheck2,  Sparkles } from 'lucide-react';
import { DEPARTAMENTOS_UTEC, DepartamentoUTEC, CareerMeta } from '../data';
import type { Materia, Semestre } from '../types';

export interface ContactCollaborationModalProps {
  contactEmail: string;
  initialTab?: 'email' | 'builder';
  initialCareer?: CareerMeta | null;
  onClose: () => void;
}

interface DraftSubject {
  sem: number;
  id: string;
  n: string;
  c: number;
  a: string;
  reqCurso: string;
  reqExamen: string;
}

const AREAS_SUGERIDAS = [
  'General',
  'Ciencias Básicas',
  'Informática',
  'Electricidad/Electrónica',
  'Mecánica',
  'Control y Automatización',
  'Biomédica',
  'Proyecto y Gestión',
  'Alimentos',
  'Sostenibilidad Ambiental',
  'Música y Creatividad',
];

function copyTextSafe(text: string, onSuccess: () => void) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(onSuccess)
      .catch(() => {
        const el = document.createElement('textarea');
        el.value = text;
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        onSuccess();
      });
  } else {
    const el = document.createElement('textarea');
    el.value = text;
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    onSuccess();
  }
}

export function ContactCollaborationModal({
  contactEmail,
  initialTab = 'email',
  initialCareer = null,
  onClose,
}: ContactCollaborationModalProps) {
  const [activeTab, setActiveTab] = useState<'email' | 'builder'>(initialTab);
  const [emailCopied, setEmailCopied] = useState(false);
  const [jsonCopied, setJsonCopied] = useState(false);

  // Email tab state
  const [careerText, setCareerText] = useState(() =>
    initialCareer ? `${initialCareer.prefix} ${initialCareer.name}` : ''
  );
  const [planYearText, setPlanYearText] = useState(() =>
    initialCareer && initialCareer.plan !== 'Plan pendiente' ? initialCareer.plan : 'Plan 2024'
  );
  const [extraNotes, setExtraNotes] = useState('');

  // Builder tab state
  const [bPrefix, setBPrefix] = useState(initialCareer?.prefix || 'Ingeniería en');
  const [bName, setBName] = useState(initialCareer?.name || '');
  const [bPlan, setBPlan] = useState(
    initialCareer && initialCareer.plan !== 'Plan pendiente' ? initialCareer.plan : 'Plan 2024'
  );
  const [bDept, setBDept] = useState<DepartamentoUTEC['id']>(initialCareer?.departmentId || 'mlb');
  const [bId, setBId] = useState(initialCareer?.id || 'carrera_2024');

  const [subjects, setSubjects] = useState<DraftSubject[]>([]);
  const [subSem, setSubSem] = useState(1);
  const [subCode, setSubCode] = useState('');
  const [subName, setSubName] = useState('');
  const [subCredits, setSubCredits] = useState(6);
  const [subArea, setSubArea] = useState('General');
  const [subReqCurso, setSubReqCurso] = useState('');
  const [subReqExamen, setSubReqExamen] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    setActiveTab(initialTab);
    if (initialCareer) {
      setCareerText(`${initialCareer.prefix} ${initialCareer.name}`);
      setPlanYearText(initialCareer.plan !== 'Plan pendiente' ? initialCareer.plan : 'Plan 2024');
      setBPrefix(initialCareer.prefix);
      setBName(initialCareer.name);
      setBPlan(initialCareer.plan !== 'Plan pendiente' ? initialCareer.plan : 'Plan 2024');
      setBDept(initialCareer.departmentId);
      setBId(initialCareer.id);
    }
  }, [initialTab, initialCareer]);

  const handleAddSubject = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = subCode.trim().toUpperCase().replace(/\s+/g, '_');
    const cleanName = subName.trim();
    if (!cleanCode || !cleanName) {
      setFormError('Completá al menos el código y el nombre de la materia.');
      return;
    }
    if (subjects.some((s) => s.id === cleanCode)) {
      setFormError(`Ya existe una materia con código "${cleanCode}".`);
      return;
    }
    setFormError('');
    setSubjects((prev) => [
      ...prev,
      {
        sem: Math.max(1, Math.min(12, Number(subSem) || 1)),
        id: cleanCode,
        n: cleanName,
        c: Math.max(1, Number(subCredits) || 1),
        a: subArea.trim() || 'General',
        reqCurso: subReqCurso.trim(),
        reqExamen: subReqExamen.trim(),
      },
    ]);
    setSubCode('');
    setSubName('');
    setSubReqCurso('');
    setSubReqExamen('');
  };

  const handleLoadExample = () => {
    setFormError('');
    if (!bName.trim()) {
      setBPrefix('Ingeniería en');
      setBName('Logística');
      setBPlan('Plan 2022');
      setBDept('mlb');
      setBId('ilog_2022');
    }
    setSubjects([
      { sem: 1, id: 'MAT1', n: 'Matemática 1', c: 8, a: 'Ciencias Básicas', reqCurso: '', reqExamen: '' },
      { sem: 1, id: 'ILOG1', n: 'Introducción a la Logística', c: 6, a: 'General', reqCurso: '', reqExamen: '' },
      {
        sem: 2,
        id: 'EST1',
        n: 'Estadística Aplicada',
        c: 6,
        a: 'Ciencias Básicas',
        reqCurso: 'MAT1',
        reqExamen: '',
      },
    ]);
  };

  const generatedPayload = useMemo(() => {
    const semMap = new Map<number, Materia[]>();
    const parseList = (raw: string) =>
      raw
        .split(',')
        .map((x) => x.trim().toUpperCase())
        .filter(Boolean);

    subjects.forEach((s) => {
      if (!semMap.has(s.sem)) semMap.set(s.sem, []);
      const mat: Materia = {
        id: s.id,
        n: s.n,
        c: s.c,
        a: s.a,
      };
      const rc = parseList(s.reqCurso);
      const re = parseList(s.reqExamen);
      if (rc.length > 0) mat.reqCurso = rc;
      if (re.length > 0) mat.reqExamen = re;
      semMap.get(s.sem)!.push(mat);
    });

    const plan: Semestre[] = Array.from(semMap.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([sem, materias]) => ({ sem, materias }));

    const cleanId = (bId.trim() || 'nueva_carrera').toLowerCase().replace(/[^a-z0-9_]/g, '_');

    return {
      carreraId: cleanId,
      carrera: {
        prefix: bPrefix.trim() || 'Carrera',
        name: bName.trim() || 'Nombre de la carrera',
        plan: bPlan.trim() || 'Plan 2024',
        departamento: DEPARTAMENTOS_UTEC[bDept].nombre,
        departamentoId: bDept,
      },
      plan,
    };
  }, [bId, bPrefix, bName, bPlan, bDept, subjects]);

  const jsonString = useMemo(() => JSON.stringify(generatedPayload, null, 2), [generatedPayload]);

  const emailSubject = careerText.trim()
    ? `Aporte de plan de estudios: ${careerText.trim()} - Malla UTEC`
    : 'Colaboración / Sumar carrera - Malla Curricular UTEC';

  const emailBody = [
    'Hola Sofía,',
    '',
    `Quiero aportar información para sumar o actualizar la carrera: ${careerText.trim() || '[Indicar carrera]'} (${planYearText.trim() || 'Año del plan'}).`,
    '',
    'Adjunto / detallo:',
    '- PDF oficial del plan de estudios o enlace:',
    '- Créditos y previas (si aplica):',
    extraNotes.trim() ? `- Comentarios: ${extraNotes.trim()}` : '',
    '',
    '¡Gracias!',
  ]
    .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
    .join('\n');

  const handleDownloadJson = () => {
    const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${generatedPayload.carreraId}_malla_utec.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const gmailBuilderBody = useMemo(() => {
    const base = `Hola Sofía,\n\nArmé el borrador de la malla para ${generatedPayload.carrera.prefix} ${generatedPayload.carrera.name} (${generatedPayload.carrera.plan}).\n\n`;
    if (jsonString.length <= 1300) {
      return `${base}JSON generado:\n\n${jsonString}`;
    }
    return `${base}Descargué/copié el archivo JSON (${subjects.length} materias en ${generatedPayload.plan.length} semestres) y lo adjunto o pego a continuación:\n\n[Pegar o adjuntar ${generatedPayload.carreraId}_malla_utec.json]`;
  }, [generatedPayload, jsonString, subjects.length]);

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
        className="modal-contenido max-w-2xl max-h-[90dvh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between mb-3 pb-3 border-b border-[var(--border)] shrink-0">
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

        {/* Tabs */}
        <div className="grid grid-cols-2 gap-2 mb-4 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('email')}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-[5px] text-xs font-bold border transition-colors cursor-pointer ${
              activeTab === 'email'
                ? 'border-[var(--utec-cyan)] bg-[var(--utec-cyan-soft)] text-[var(--utec-cyan)]'
                : 'border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
            }`}
          >
            <Mail size={14} />
            <span>Enviar correo / PDF</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('builder')}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-[5px] text-xs font-bold border transition-colors cursor-pointer ${
              activeTab === 'builder'
                ? 'border-[var(--utec-cyan)] bg-[var(--utec-cyan-soft)] text-[var(--utec-cyan)]'
                : 'border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
            }`}
          >
            <Code2 size={14} />
            <span>Armar malla (JSON)</span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar pr-1 space-y-4">
          {activeTab === 'email' ? (
            <>
              {/* Short checklist guide */}
              <div className="p-3.5 rounded-[6px] border border-[var(--border)] bg-[var(--surface-alt)] space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[var(--text)]">
                  <FileCheck2 size={15} className="text-[var(--utec-cyan)] shrink-0" />
                  <span>¿Qué datos enviar para agregar tu carrera?</span>
                </div>
                <ul className="text-xs text-[var(--text-secondary)] space-y-1.5 pl-5 list-disc leading-relaxed m-0">
                  <li>
                    <strong className="text-[var(--text)]">Nombre completo y año del plan</strong> (ej.{' '}
                    <em>Ingeniería en Logística · Plan 2022</em>).
                  </li>
                  <li>
                    <strong className="text-[var(--text)]">PDF oficial o enlace web</strong> del plan de estudios
                    publicado por UTEC.
                  </li>
                  <li>
                    <strong className="text-[var(--text)]">Semestres, créditos y previas</strong> (aclarando si la
                    previa exige <em>curso aprobado</em> o <em>examen / aprobación total</em>).
                  </li>
                </ul>
              </div>

              {/* Optional prefill fields for Gmail compose */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-[var(--text-muted)] block">
                    Carrera (opcional)
                  </label>
                  <input
                    type="text"
                    value={careerText}
                    onChange={(e) => setCareerText(e.target.value)}
                    placeholder="Ej. Ingeniería en Logística"
                    className="w-full px-3 py-2 border border-[var(--border-strong)] bg-[var(--surface)] rounded-[5px] text-xs text-[var(--text)] outline-none focus:border-[var(--utec-cyan)]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-[var(--text-muted)] block">
                    Año / versión del plan
                  </label>
                  <input
                    type="text"
                    value={planYearText}
                    onChange={(e) => setPlanYearText(e.target.value)}
                    placeholder="Ej. Plan 2022"
                    className="w-full px-3 py-2 border border-[var(--border-strong)] bg-[var(--surface)] rounded-[5px] text-xs text-[var(--text)] outline-none focus:border-[var(--utec-cyan)]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-[var(--text-muted)] block">
                  Nota o enlace al plan (opcional)
                </label>
                <input
                  type="text"
                  value={extraNotes}
                  onChange={(e) => setExtraNotes(e.target.value)}
                  placeholder="Pegá un link al PDF de UTEC o dejá un comentario..."
                  className="w-full px-3 py-2 border border-[var(--border-strong)] bg-[var(--surface)] rounded-[5px] text-xs text-[var(--text)] outline-none focus:border-[var(--utec-cyan)]"
                />
              </div>

              {/* Email Copy Box */}
              <div className="p-3 rounded-[6px] border border-[var(--border-strong)] bg-[var(--surface-alt)] flex items-center justify-between gap-2">
                <span className="text-xs sm:text-sm font-bold text-[var(--text)] select-all truncate">
                  {contactEmail}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    copyTextSafe(contactEmail, () => {
                      setEmailCopied(true);
                      setTimeout(() => setEmailCopied(false), 2500);
                    })
                  }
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                    contactEmail
                  )}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-utec-primary inline-flex items-center justify-center gap-1.5 !text-xs !py-2.5 text-center no-underline"
                >
                  <span>Abrir en Gmail</span>
                  <ExternalLink size={13} />
                </a>
                <a
                  href={`mailto:${contactEmail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(
                    emailBody
                  )}`}
                  target="_top"
                  className="btn-utec-secondary inline-flex items-center justify-center gap-1.5 !text-xs !py-2.5 text-center no-underline"
                >
                  <Mail size={13} className="text-[var(--utec-cyan)]" />
                  <span>App de correo</span>
                </a>
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-[6px] border border-[var(--border)] bg-[var(--surface-alt)]">
                <p className="text-xs text-[var(--text-secondary)] m-0 leading-relaxed flex-1">
                  Armá las materias de tu carrera y descargá o copiá el JSON listo para incorporar a la base de datos.
                </p>
                <button
                  type="button"
                  onClick={handleLoadExample}
                  className="btn-utec-secondary inline-flex items-center gap-1.5 !text-[11px] !py-1.5 !px-2.5 shrink-0"
                >
                  <Sparkles size={12} className="text-[var(--utec-cyan)]" />
                  <span>Cargar ejemplo</span>
                </button>
              </div>

              {/* Career metadata */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div>
                  <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">Prefijo</label>
                  <input
                    type="text"
                    value={bPrefix}
                    onChange={(e) => setBPrefix(e.target.value)}
                    placeholder="Ingeniería en"
                    className="w-full px-2.5 py-1.5 border border-[var(--border-strong)] bg-[var(--surface)] rounded-[5px] text-xs text-[var(--text)] outline-none focus:border-[var(--utec-cyan)]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">
                    Nombre de la carrera
                  </label>
                  <input
                    type="text"
                    value={bName}
                    onChange={(e) => setBName(e.target.value)}
                    placeholder="Ej. Logística"
                    className="w-full px-2.5 py-1.5 border border-[var(--border-strong)] bg-[var(--surface)] rounded-[5px] text-xs text-[var(--text)] outline-none focus:border-[var(--utec-cyan)]"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">Plan</label>
                  <input
                    type="text"
                    value={bPlan}
                    onChange={(e) => setBPlan(e.target.value)}
                    placeholder="Plan 2024"
                    className="w-full px-2.5 py-1.5 border border-[var(--border-strong)] bg-[var(--surface)] rounded-[5px] text-xs text-[var(--text)] outline-none focus:border-[var(--utec-cyan)]"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">ID clave</label>
                  <input
                    type="text"
                    value={bId}
                    onChange={(e) => setBId(e.target.value)}
                    placeholder="ilog_2022"
                    className="w-full px-2.5 py-1.5 border border-[var(--border-strong)] bg-[var(--surface)] rounded-[5px] text-xs text-[var(--text)] outline-none focus:border-[var(--utec-cyan)]"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">Departamento</label>
                  <select
                    value={bDept}
                    onChange={(e) => setBDept(e.target.value as DepartamentoUTEC['id'])}
                    className="w-full px-2.5 py-1.5 border border-[var(--border-strong)] bg-[var(--surface)] rounded-[5px] text-xs text-[var(--text)] outline-none focus:border-[var(--utec-cyan)]"
                  >
                    {Object.values(DEPARTAMENTOS_UTEC).map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.nombreCorto}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Add subject mini-form */}
              <form
                onSubmit={handleAddSubject}
                className="p-3 rounded-[6px] border border-[var(--border-strong)] bg-[var(--surface-alt)] space-y-2.5"
              >
                <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text)]">
                  Agregar asignatura al borrador
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
                  <div>
                    <label className="text-[10px] font-bold text-[var(--text-muted)] block mb-0.5">Semestre</label>
                    <input
                      type="number"
                      min={1}
                      max={12}
                      value={subSem}
                      onChange={(e) => setSubSem(Number(e.target.value))}
                      className="w-full px-2 py-1.5 border border-[var(--border-strong)] bg-[var(--surface)] rounded-[4px] text-xs text-[var(--text)] outline-none focus:border-[var(--utec-cyan)]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-[var(--text-muted)] block mb-0.5">Código/ID</label>
                    <input
                      type="text"
                      value={subCode}
                      onChange={(e) => setSubCode(e.target.value)}
                      placeholder="MAT1"
                      className="w-full px-2 py-1.5 border border-[var(--border-strong)] bg-[var(--surface)] rounded-[4px] text-xs text-[var(--text)] uppercase outline-none focus:border-[var(--utec-cyan)]"
                    />
                  </div>
                  <div className="col-span-2 sm:col-span-3">
                    <label className="text-[10px] font-bold text-[var(--text-muted)] block mb-0.5">
                      Nombre de la materia
                    </label>
                    <input
                      type="text"
                      value={subName}
                      onChange={(e) => setSubName(e.target.value)}
                      placeholder="Ej. Matemática 1"
                      className="w-full px-2 py-1.5 border border-[var(--border-strong)] bg-[var(--surface)] rounded-[4px] text-xs text-[var(--text)] outline-none focus:border-[var(--utec-cyan)]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-[var(--text-muted)] block mb-0.5">Créditos</label>
                    <input
                      type="number"
                      min={1}
                      max={40}
                      value={subCredits}
                      onChange={(e) => setSubCredits(Number(e.target.value))}
                      className="w-full px-2 py-1.5 border border-[var(--border-strong)] bg-[var(--surface)] rounded-[4px] text-xs text-[var(--text)] outline-none focus:border-[var(--utec-cyan)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div>
                    <label className="text-[10px] font-bold text-[var(--text-muted)] block mb-0.5">Área</label>
                    <select
                      value={subArea}
                      onChange={(e) => setSubArea(e.target.value)}
                      className="w-full px-2 py-1.5 border border-[var(--border-strong)] bg-[var(--surface)] rounded-[4px] text-xs text-[var(--text)] outline-none focus:border-[var(--utec-cyan)]"
                    >
                      {AREAS_SUGERIDAS.map((area) => (
                        <option key={area} value={area}>
                          {area}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-[var(--text-muted)] block mb-0.5">
                      Previas curso (IDs, coma)
                    </label>
                    <input
                      type="text"
                      value={subReqCurso}
                      onChange={(e) => setSubReqCurso(e.target.value)}
                      placeholder="Ej. MAT1, PRG1"
                      className="w-full px-2 py-1.5 border border-[var(--border-strong)] bg-[var(--surface)] rounded-[4px] text-xs text-[var(--text)] uppercase outline-none focus:border-[var(--utec-cyan)]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-[var(--text-muted)] block mb-0.5">
                      Previas examen (IDs, coma)
                    </label>
                    <input
                      type="text"
                      value={subReqExamen}
                      onChange={(e) => setSubReqExamen(e.target.value)}
                      placeholder="Ej. MAT1"
                      className="w-full px-2 py-1.5 border border-[var(--border-strong)] bg-[var(--surface)] rounded-[4px] text-xs text-[var(--text)] uppercase outline-none focus:border-[var(--utec-cyan)]"
                    />
                  </div>
                </div>

                {formError && <p className="text-[11px] font-semibold text-[#DF2B31] m-0">{formError}</p>}

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="btn-utec-primary inline-flex items-center gap-1.5 !text-xs !py-1.5 !px-3"
                  >
                    <Plus size={13} />
                    <span>Agregar materia</span>
                  </button>
                </div>
              </form>

              {/* Added subjects preview */}
              {subjects.length > 0 && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-bold text-[var(--text-muted)]">
                    <span>Materias cargadas ({subjects.length})</span>
                    <button
                      type="button"
                      onClick={() => setSubjects([])}
                      className="text-[#DF2B31] hover:underline bg-transparent border-0 p-0 cursor-pointer text-[11px] font-semibold"
                    >
                      Vaciar lista
                    </button>
                  </div>
                  <div className="max-h-32 overflow-y-auto custom-scrollbar space-y-1 pr-1">
                    {subjects.map((s) => (
                      <div
                        key={s.id}
                        className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[4px] border border-[var(--border)] bg-[var(--surface)] text-xs"
                      >
                        <div className="min-w-0 truncate">
                          <span className="font-bold text-[var(--utec-cyan)] mr-1.5">S{s.sem}</span>
                          <span className="font-bold text-[var(--text)] mr-1.5">{s.id}</span>
                          <span className="text-[var(--text-secondary)]">{s.n}</span>
                          <span className="text-[var(--text-muted)] ml-1.5">({s.c} cr.)</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSubjects((prev) => prev.filter((item) => item.id !== s.id))}
                          className="p-1 text-[var(--text-muted)] hover:text-[#DF2B31] cursor-pointer shrink-0"
                          aria-label={`Quitar ${s.n}`}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Live JSON output */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    JSON generado (listo para revisar)
                  </span>
                </div>
                <pre className="p-3 rounded-[6px] border border-[var(--border-strong)] bg-[#0f172a] text-[#e2e8f0] text-[11px] leading-relaxed overflow-x-auto max-h-40 custom-scrollbar m-0">
                  {jsonString}
                </pre>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    copyTextSafe(jsonString, () => {
                      setJsonCopied(true);
                      setTimeout(() => setJsonCopied(false), 2500);
                    })
                  }
                  className="btn-utec-secondary inline-flex items-center justify-center gap-1.5 !text-xs !py-2"
                >
                  {jsonCopied ? (
                    <>
                      <Check size={13} className="text-[var(--success)]" />
                      <span className="text-[var(--success)]">JSON copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} className="text-[var(--utec-cyan)]" />
                      <span>Copiar JSON</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadJson}
                  className="btn-utec-secondary inline-flex items-center justify-center gap-1.5 !text-xs !py-2"
                >
                  <Download size={13} className="text-[var(--utec-cyan)]" />
                  <span>Descargar .json</span>
                </button>
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                    contactEmail
                  )}&su=${encodeURIComponent(
                    `Malla JSON: ${generatedPayload.carrera.prefix} ${generatedPayload.carrera.name}`
                  )}&body=${encodeURIComponent(gmailBuilderBody)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-utec-primary inline-flex items-center justify-center gap-1.5 !text-xs !py-2 text-center no-underline"
                >
                  <span>Enviar por Gmail</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
