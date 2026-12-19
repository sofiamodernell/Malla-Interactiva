import React, { useState, useEffect, useMemo, useRef } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'motion/react';
import { Info, Mail } from 'lucide-react';
import {
  BlockedNoticeState,
  Materia,
  MateriaEstado,
  OptativaEditState,
  Semestre,
  UnmarkConfirmState,
} from './types';
import {
  computeBrokenDependents,
  getExamApprovalBlockers,
  parseSemesterReq,
  resolveRequirementSubjects,
} from './utils';
import { copyTextToClipboard } from './lib/storage';
import { exportProgressPdf } from './lib/pdfExport';
import { CARRERAS_UTEC } from './data';
import { usePresenceAndVisits } from './hooks/usePresenceAndVisits';
import { useCurriculumProgress } from './hooks/useCurriculumProgress';
import HeaderBar from './components/HeaderBar';
import HeroBanner from './components/HeroBanner';
import MobileNavBars from './components/MobileNavBars';
import SemesterColumn from './components/SemesterColumn';
import FooterSection from './components/FooterSection';
import StatsBar from './components/StatsBar';
import WelcomeGuideModal from './components/WelcomeGuideModal';
import CalculatorModal from './components/CalculatorModal';
import DisponiblesModal from './components/DisponiblesModal';
import BlockedNoticeModal from './components/BlockedNoticeModal';
import ConnectionsModal from './components/ConnectionsModal';
import UnmarkConfirmModal from './components/UnmarkConfirmModal';
import OptativaEditModal from './components/OptativaEditModal';
import PdfExportModal from './components/PdfExportModal';
import ResetConfirmModal from './components/ResetConfirmModal';
import ContactModal from './components/ContactModal';
import FloatingStatsPanel from './components/FloatingStatsPanel';
import ExamPrioritizerModal from './components/ExamPrioritizerModal';

const CONTACT_EMAIL = 'sofia.modernell@estudiantes.utec.edu.uy';

export default function App() {
  const {
    carreraActual,
    estadoMaterias,
    setEstadoMaterias,
    notasSemestres,
    setNotasSemestres,
    customOptativas,
    setCustomOptativas,
    switchCareer,
    resetCurrentCareer,
    buildShareUrl,
    exportBackupJson,
    importBackupJson,
    baseMateriasById,
    plan,
    careerMeta,
    todasLasMaterias,
    semBySubjectId,
    isMateriaCompletada,
    maxCreditos,
    totalCreditos,
    porcentaje,
    isRequisitoCumplido,
    getMissingPrerequisiteDetails,
    getSubjectConnections,
    subjectHasConnections,
    cursadasSummary,
    materiasDisponibles,
    bottlenecks,
    bottleneckById,
    handleApproveFromPrioritizer,
  } = useCurriculumProgress();

  const { user, showLoginButton, totalVisits, liveUsers, handleTitleClick, handleLogin, handleLogout } =
    usePresenceAndVisits();

  // UI & Modal States
  const [materiaEnfocada, setMateriaEnfocada] = useState<Materia | null>(null);
  const [pinnedFocusMateria, setPinnedFocusMateria] = useState<Materia | null>(null);
  const [showWelcome, setShowWelcome] = useState(() => localStorage.getItem('bienvenida_vista') !== 'true');
  const [welcomeInitialStep, setWelcomeInitialStep] = useState(1);

  const [showCalculator, setShowCalculator] = useState(false);
  const [showDisponibles, setShowDisponibles] = useState(false);
  const [prioritizerConfig, setPrioritizerConfig] = useState<{ focusId?: string | null } | null>(null);
  const [showStatsPanel, setShowStatsPanel] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [mobileSemIndex, setMobileSemIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);

  const [blockedNotice, setBlockedNotice] = useState<BlockedNoticeState | null>(null);
  const [connectionsModalSubject, setConnectionsModalSubject] = useState<Materia | null>(null);
  const [unmarkConfirm, setUnmarkConfirm] = useState<UnmarkConfirmState | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showPdfModal, setShowPdfModal] = useState(false);
  const [pdfNombre, setPdfNombre] = useState('');
  const [optativaEditando, setOptativaEditando] = useState<OptativaEditState | null>(null);
  const [semestreEditandoNota, setSemestreEditandoNota] = useState<number | null>(null);
  const [tempNota, setTempNota] = useState('');
  const [feedbackBanner, setFeedbackBanner] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const mallaRef = useRef<HTMLDivElement>(null);
  const shareMenuRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const importInputRef = useRef<HTMLInputElement>(null);
  const baseUrl = import.meta.env.BASE_URL || '/';

  const scrollToSemester = (index: number) => {
    if (!mallaRef.current) return;
    const semNodes = mallaRef.current.querySelectorAll('.semestre');
    if (semNodes.length === 0) return;

    const clampedIndex = Math.max(0, Math.min(index, semNodes.length - 1));
    setMobileSemIndex(clampedIndex);
    const targetNode = semNodes[clampedIndex] as HTMLElement;
    if (!targetNode) return;

    const scrollContainer = mallaRef.current.closest('.main-content-scroll') || mallaRef.current.parentElement;
    if (!scrollContainer) return;

    if (window.innerWidth < 768) {
      const containerRect = scrollContainer.getBoundingClientRect();
      const targetRect = targetNode.getBoundingClientRect();
      const stickyOffset = 54;
      const targetTop = scrollContainer.scrollTop + (targetRect.top - containerRect.top) - stickyOffset;
      scrollContainer.scrollTo({
        top: Math.max(0, targetTop),
        left: 0,
        behavior: 'smooth',
      });
      return;
    }

    const wrapperStyle = window.getComputedStyle(mallaRef.current);
    const paddingLeft = parseFloat(wrapperStyle.paddingLeft) || 0;
    const targetLeft = targetNode.offsetLeft - paddingLeft;

    scrollContainer.scrollTo({
      left: Math.max(0, targetLeft),
      top: scrollContainer.scrollTop,
      behavior: 'smooth',
    });
  };

  const getCurrentSemesterIndex = (): number => {
    if (!mallaRef.current) return 0;
    const semNodes = Array.from(mallaRef.current.querySelectorAll('.semestre')) as HTMLElement[];
    if (semNodes.length === 0) return 0;

    const scrollContainer = mallaRef.current.closest('.main-content-scroll') || mallaRef.current.parentElement;
    if (!scrollContainer) return 0;

    const currentScrollLeft = scrollContainer.scrollLeft;
    const wrapperStyle = window.getComputedStyle(mallaRef.current);
    const paddingLeft = parseFloat(wrapperStyle.paddingLeft) || 0;

    let closestIndex = 0;
    let minDiff = Infinity;

    semNodes.forEach((node, i) => {
      const nodeLeft = node.offsetLeft - paddingLeft;
      const diff = Math.abs(nodeLeft - currentScrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closestIndex = i;
      }
    });
    return closestIndex;
  };

  // Close share menu & mobile menu on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (showShareMenu && shareMenuRef.current && !shareMenuRef.current.contains(e.target as Node)) {
        setShowShareMenu(false);
      }
      if (showMobileMenu && headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setShowMobileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [showShareMenu, showMobileMenu]);

  // Global keyboard shortcuts (Escape & Left/Right semester scroll)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowShareMenu(false);
        setShowMobileMenu(false);
        setBlockedNotice(null);
        setConnectionsModalSubject(null);
        setUnmarkConfirm(null);
        setPinnedFocusMateria(null);
        setShowResetConfirm(false);
        setShowPdfModal(false);
        setShowDisponibles(false);
        setPrioritizerConfig(null);
        setShowCalculator(false);
        setShowStatsPanel(false);
        setShowContactModal(false);
        setOptativaEditando(null);
        setSemestreEditandoNota(null);
        return;
      }

      if (
        showWelcome ||
        showCalculator ||
        showDisponibles ||
        prioritizerConfig !== null ||
        showStatsPanel ||
        showShareMenu ||
        showContactModal ||
        optativaEditando !== null ||
        blockedNotice ||
        connectionsModalSubject !== null ||
        unmarkConfirm !== null ||
        showResetConfirm ||
        showPdfModal ||
        semestreEditandoNota !== null
      ) {
        return;
      }

      const active = document.activeElement;
      if (
        active &&
        (active.tagName === 'INPUT' ||
          active.tagName === 'TEXTAREA' ||
          active.tagName === 'SELECT' ||
          (active as HTMLElement).isContentEditable)
      ) {
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        scrollToSemester(getCurrentSemesterIndex() - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        scrollToSemester(getCurrentSemesterIndex() + 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    showWelcome,
    showCalculator,
    showDisponibles,
    prioritizerConfig,
    showStatsPanel,
    showShareMenu,
    showContactModal,
    optativaEditando,
    blockedNotice,
    connectionsModalSubject,
    unmarkConfirm,
    showResetConfirm,
    showPdfModal,
    semestreEditandoNota,
  ]);

  const handleCareerChange = (nextCareer: string) => {
    setMateriaEnfocada(null);
    setPinnedFocusMateria(null);
    setSemestreEditandoNota(null);
    setOptativaEditando(null);
    setBlockedNotice(null);
    setConnectionsModalSubject(null);
    setPrioritizerConfig(null);
    setUnmarkConfirm(null);
    setMobileSemIndex(0);
    switchCareer(nextCareer);
  };

  const applyUnmarkWithDependents = (idsToClear: string[]) => {
    const newMap = new Map(estadoMaterias);
    idsToClear.forEach((id) => newMap.delete(id));
    setEstadoMaterias(newMap);
    setUnmarkConfirm(null);
  };

  const requestUnmarkSubject = (target: Materia) => {
    const affected = computeBrokenDependents(estadoMaterias, new Set([target.id]), plan, todasLasMaterias).sort(
      (a, b) => (semBySubjectId.get(a.id) || 0) - (semBySubjectId.get(b.id) || 0)
    );
    if (affected.length > 0) {
      setUnmarkConfirm({
        label: target.n,
        targetIds: [target.id],
        affected,
      });
    } else {
      const nextMap = new Map(estadoMaterias);
      nextMap.delete(target.id);
      setEstadoMaterias(nextMap);
    }
  };

  const handleMateriaClick = (m: Materia) => {
    const currentStatus = estadoMaterias.get(m.id) || 0;

    if (currentStatus === 0) {
      const missing = getMissingPrerequisiteDetails(m);
      if (missing.length > 0) {
        setBlockedNotice({
          title: `Previas pendientes para ${m.n}`,
          items: [],
          missingDetails: missing,
        });
        return;
      }
    }

    if (currentStatus === 1) {
      const missingForExoneration = getMissingPrerequisiteDetails(m);
      const examBlockers = getExamApprovalBlockers(
        m,
        estadoMaterias,
        plan,
        todasLasMaterias,
        semBySubjectId
      );
      if (examBlockers.length > 0) {
        const canExonerate = missingForExoneration.length === 0;
        setBlockedNotice({
          title: canExonerate ? `Aprobar ${m.n}` : `Examen bloqueado para ${m.n}`,
          subtitle: canExonerate
            ? `Tenés previas de curso con examen pendiente. Por regla examen a examen, no podés rendir el examen de ${m.n} hasta aprobar esos exámenes; si la exoneraste en el curso (sin examen), podés aprobarla igual.`
            : 'Bajo la regla examen a examen, para aprobar este examen necesitás tener aprobados los exámenes de:',
          items: [],
          missingDetails: examBlockers.map((b) => ({
            subject: b.materia,
            sem: b.sem,
            type: 'examen',
            rawStatus: b.rawStatus,
          })),
          unmarkSubject: m,
          approveExoneratedSubject: canExonerate ? m : undefined,
        });
        return;
      }
    }

    let nextStatus: MateriaEstado = 0;
    if (currentStatus === 0) nextStatus = 1;
    else if (currentStatus === 1) nextStatus = 2;
    else nextStatus = 0;

    if (nextStatus === 0) {
      requestUnmarkSubject(m);
      return;
    }

    const newMap = new Map(estadoMaterias);
    newMap.set(m.id, nextStatus);
    setEstadoMaterias(newMap);
  };

  const handleAprobarSemestre = (sem: Semestre) => {
    const isComplete = sem.materias.every((m) => (estadoMaterias.get(m.id) || 0) === 2);
    const newMap = new Map(estadoMaterias);

    if (isComplete) {
      const semIds = sem.materias.map((m) => m.id);
      const affected = computeBrokenDependents(estadoMaterias, new Set(semIds), plan, todasLasMaterias).sort(
        (a, b) => (semBySubjectId.get(a.id) || 0) - (semBySubjectId.get(b.id) || 0)
      );
      if (affected.length > 0) {
        setUnmarkConfirm({
          label: `Semestre ${sem.sem}`,
          targetIds: semIds,
          affected,
        });
        return;
      }
      semIds.forEach((id) => newMap.delete(id));
    } else {
      const materiaIdsEnSemestre = new Set(sem.materias.map((m) => m.id));
      const blockedMaterias = sem.materias.filter((m) => {
        const failEx = m.reqExamen?.some((id) => {
          const res = resolveRequirementSubjects(id, plan, todasLasMaterias);
          if (res.subjects.length > 0 && res.subjects.every((x) => materiaIdsEnSemestre.has(x.id))) {
            return false;
          }
          return !isRequisitoCumplido(id, 'examen');
        });
        const failCur = m.reqCurso?.some((id) => {
          const res = resolveRequirementSubjects(id, plan, todasLasMaterias);
          if (res.subjects.length > 0 && res.subjects.every((x) => materiaIdsEnSemestre.has(x.id))) {
            return false;
          }
          return !isRequisitoCumplido(id, 'curso');
        });

        return failEx || failCur;
      });

      if (blockedMaterias.length > 0) {
        setBlockedNotice({
          title: `No es posible aprobar el Semestre ${sem.sem} completo`,
          items: blockedMaterias.map((m) => `${m.n}: tiene previas pendientes de cursar o aprobar.`),
        });
        return;
      }

      sem.materias.forEach((m) => newMap.set(m.id, 2));
      confetti({
        particleCount: 120,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#00A9E0', '#86BB4C', '#F6CA21'],
      });
    }
    setEstadoMaterias(newMap);
  };

  const executeExportPDF = (nombreInput: string) => {
    setShowPdfModal(false);
    setPdfNombre('');
    exportProgressPdf({
      nombreInput,
      carreraActual,
      careerMeta,
      plan,
      estadoMaterias,
      totalCreditos,
      maxCreditos,
    });
  };

  const handleGenerateLink = () => {
    copyTextToClipboard(buildShareUrl(), () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const showFeedback = (type: 'success' | 'error', text: string) => {
    setFeedbackBanner({ type, text });
    window.setTimeout(() => {
      setFeedbackBanner((prev) => (prev?.text === text ? null : prev));
    }, 4000);
  };

  const handleExportJson = () => {
    exportBackupJson();
    showFeedback('success', 'Respaldo JSON descargado correctamente.');
  };

  const handleTriggerImportJson = () => {
    importInputRef.current?.click();
  };

  const handleImportFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const raw = typeof reader.result === 'string' ? reader.result : '';
        const res = importBackupJson(raw);
        const targetMeta = CARRERAS_UTEC[res.career];
        setMobileSemIndex(0);
        showFeedback(
          'success',
          `Respaldo importado (${targetMeta ? targetMeta.name : res.career} · ${res.subjectCount} materias).`
        );
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'No se pudo leer el archivo JSON.';
        showFeedback('error', msg);
      }
    };
    reader.onerror = () => showFeedback('error', 'No se pudo leer el archivo seleccionado.');
    reader.readAsText(file);
  };

  const openEditOptativa = (m: Materia) => {
    const base = baseMateriasById.get(m.id) || m;
    setOptativaEditando({
      base,
      nombre: m.n,
      creditos: String(m.c),
      error: null,
    });
  };

  const handleSaveOptativa = (e: React.FormEvent) => {
    e.preventDefault();
    if (!optativaEditando) return;
    const nombreClean = optativaEditando.nombre.trim();
    if (!nombreClean) {
      setOptativaEditando({ ...optativaEditando, error: 'Ingresá un nombre para la materia optativa.' });
      return;
    }
    const creditosNum = Number(optativaEditando.creditos);
    if (
      optativaEditando.creditos.trim() === '' ||
      !Number.isInteger(creditosNum) ||
      creditosNum < 0 ||
      creditosNum > 40
    ) {
      setOptativaEditando({ ...optativaEditando, error: 'Ingresá una cantidad entera de créditos entre 0 y 40.' });
      return;
    }

    const { base } = optativaEditando;
    setCustomOptativas((prev) => {
      const next = { ...prev };
      if (nombreClean === base.n && creditosNum === base.c) {
        delete next[base.id];
      } else {
        next[base.id] = { n: nombreClean, c: creditosNum };
      }
      return next;
    });
    setOptativaEditando(null);
  };

  const handleRestoreOptativa = () => {
    if (!optativaEditando) return;
    const targetId = optativaEditando.base.id;
    setCustomOptativas((prev) => {
      const next = { ...prev };
      delete next[targetId];
      return next;
    });
    setOptativaEditando(null);
  };

  const activeFocusMateria = pinnedFocusMateria ?? materiaEnfocada;

  const highlightedReqs = useMemo(() => {
    if (!activeFocusMateria) return new Set<string>();
    const reqIds = new Set<string>();
    const allReqs = [...(activeFocusMateria.reqCurso || []), ...(activeFocusMateria.reqExamen || [])];
    allReqs.forEach((reqId) => {
      resolveRequirementSubjects(reqId, plan, todasLasMaterias).subjects.forEach((m) => reqIds.add(m.id));
    });
    return reqIds;
  }, [activeFocusMateria, plan, todasLasMaterias]);

  const highlightedPosts = useMemo(() => {
    if (!activeFocusMateria) return new Set<string>();
    const semOfEnfocada = semBySubjectId.get(activeFocusMateria.id);
    return new Set(
      todasLasMaterias
        .filter((p) => {
          const allReqs = [...(p.reqCurso || []), ...(p.reqExamen || [])];
          return allReqs.some((reqId) => {
            const semReq = parseSemesterReq(reqId);
            if (semReq && semOfEnfocada) {
              return semOfEnfocada >= semReq.semStart && semOfEnfocada <= semReq.semEnd;
            }
            return reqId === activeFocusMateria.id || (activeFocusMateria.anualId && reqId === activeFocusMateria.anualId);
          });
        })
        .map((m) => m.id)
    );
  }, [activeFocusMateria, semBySubjectId, todasLasMaterias]);

  const handleLocateFromPrioritizer = (m: Materia, sem: number) => {
    setPrioritizerConfig(null);
    const semIndex = plan.findIndex((s) => s.sem === sem);
    if (semIndex >= 0) {
      setTimeout(() => {
        scrollToSemester(semIndex);
        document.getElementById(m.id)?.focus({ preventScroll: true });
      }, 60);
    }
  };

  const connectionsData = useMemo(
    () => (connectionsModalSubject ? getSubjectConnections(connectionsModalSubject) : null),
    [connectionsModalSubject, getSubjectConnections]
  );

  const isReferentialCareer = carreraActual === 'ilog' || carreraActual === 'laal_2022';

  return (
    <div className="app-container">
      {/* Main Scrollable Curriculum Workspace */}
      <main>
        <div className="main-content-scroll custom-scrollbar">
          {/* Institutional Top Navigation Bar + Hero Banner */}
          <div className="sticky-horizontal z-[120]">
            <HeaderBar
              headerRef={headerRef}
              shareMenuRef={shareMenuRef}
              baseUrl={baseUrl}
              showShareMenu={showShareMenu}
              setShowShareMenu={setShowShareMenu}
              showMobileMenu={showMobileMenu}
              setShowMobileMenu={setShowMobileMenu}
              copied={copied}
              onGenerateLink={handleGenerateLink}
              onExportJson={handleExportJson}
              onImportJson={handleTriggerImportJson}
              onOpenPdfModal={() => setShowPdfModal(true)}
              onOpenDisponibles={() => setShowDisponibles(true)}
              onOpenPrioritizer={() => setPrioritizerConfig({})}
              onOpenCalculator={() => setShowCalculator(true)}
              onOpenWelcome={() => {
                setWelcomeInitialStep(1);
                setShowWelcome(true);
              }}
              disponiblesCount={materiasDisponibles.length}
              cursadasCount={cursadasSummary.count}
              showLoginButton={showLoginButton}
              user={user}
              onLogin={handleLogin}
              onLogout={handleLogout}
            />

            <input
              ref={importInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleImportFileChange}
              className="hidden"
              aria-hidden="true"
              tabIndex={-1}
            />

            <HeroBanner
              baseUrl={baseUrl}
              careerMeta={careerMeta}
              carreraActual={carreraActual}
              onCareerChange={handleCareerChange}
              onTitleClick={handleTitleClick}
              onOpenContact={() => setShowContactModal(true)}
              semesterCount={plan.length}
              subjectCount={todasLasMaterias.length}
              maxCreditos={maxCreditos}
              liveUsers={liveUsers}
              totalVisits={totalVisits}
            />
          </div>

          {isReferentialCareer && (
            <div className="sticky-horizontal px-4 sm:px-7 pt-3">
              <div
                role="note"
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-[6px] border border-[var(--border-strong)] bg-[var(--surface-alt)] text-xs text-[var(--text-secondary)]"
              >
                <div className="flex items-start gap-2.5 leading-relaxed">
                  <Info size={16} className="text-[var(--utec-cyan)] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="m-0">
                    <strong className="text-[var(--text)]">Nota sobre créditos referenciales:</strong> Los créditos
                    y previas por materia de{' '}
                    <strong className="text-[var(--text)]">Ingeniería en Logística</strong> y{' '}
                    <strong className="text-[var(--text)]">Licenciatura en Análisis Alimentario</strong> son
                    referenciales (los totales coinciden con el plan). Si tenés el plan completo, contactame y
                    enviámelo por correo.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowContactModal(true)}
                  className="btn-utec-secondary inline-flex items-center gap-1.5 !text-xs !py-1.5 !px-3 shrink-0 self-start sm:self-center"
                >
                  <Mail size={13} className="text-[var(--utec-cyan)]" />
                  <span>Enviar plan</span>
                </button>
              </div>
            </div>
          )}

          <AnimatePresence>
            {feedbackBanner && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                role="status"
                className={`fixed top-4 right-4 z-[200] max-w-sm px-4 py-2.5 rounded-[6px] border shadow-md text-xs sm:text-sm font-semibold ${
                  feedbackBanner.type === 'success'
                    ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success)]'
                    : 'bg-[var(--req-bg)] border-[var(--req-color)] text-[var(--req-color)]'
                }`}
              >
                {feedbackBanner.text}
              </motion.div>
            )}
          </AnimatePresence>

          <MobileNavBars
            plan={plan}
            mobileSemIndex={mobileSemIndex}
            onScrollToSemester={scrollToSemester}
            pinnedFocusMateria={pinnedFocusMateria}
            onClearPinnedFocus={() => setPinnedFocusMateria(null)}
          />

          {/* Curriculum Semesters Grid */}
          <motion.div
            ref={mallaRef}
            layout
            className={`malla-wrapper ${activeFocusMateria ? 'dimming-active' : ''}`}
          >
            {plan.map((semestre, index) => (
              <SemesterColumn
                key={`${carreraActual}-${semestre.sem}`}
                semestre={semestre}
                index={index}
                totalSemesters={plan.length}
                plan={plan}
                todasLasMaterias={todasLasMaterias}
                estadoMaterias={estadoMaterias}
                isMateriaCompletada={isMateriaCompletada}
                nota={notasSemestres[semestre.sem]}
                isEditingNota={semestreEditandoNota === semestre.sem}
                tempNota={tempNota}
                onTempNotaChange={setTempNota}
                onStartEditNota={() => {
                  setSemestreEditandoNota(semestre.sem);
                  setTempNota(notasSemestres[semestre.sem] || '');
                }}
                onSaveNota={() => {
                  const trimmed = tempNota.trim();
                  setNotasSemestres((prev) => {
                    const next = { ...prev };
                    if (trimmed) {
                      next[semestre.sem] = trimmed;
                    } else {
                      delete next[semestre.sem];
                    }
                    return next;
                  });
                  setSemestreEditandoNota(null);
                }}
                onCancelEditNota={() => setSemestreEditandoNota(null)}
                onScrollToSemester={scrollToSemester}
                onAprobarSemestre={handleAprobarSemestre}
                activeFocusMateria={activeFocusMateria}
                highlightedReqs={highlightedReqs}
                highlightedPosts={highlightedPosts}
                customOptativas={customOptativas}
                subjectHasConnections={subjectHasConnections}
                bottleneckById={bottleneckById}
                onOpenPrioritizer={(focusId) => setPrioritizerConfig({ focusId })}
                onEditOptativa={openEditOptativa}
                onInspectConnections={setConnectionsModalSubject}
                onHoverMateria={setMateriaEnfocada}
                onClickMateria={handleMateriaClick}
              />
            ))}
          </motion.div>

          <FooterSection contactEmail={CONTACT_EMAIL} onOpenContact={() => setShowContactModal(true)} />
        </div>
      </main>

      <StatsBar
        porcentaje={porcentaje}
        totalCreditos={totalCreditos}
        maxCreditos={maxCreditos}
        cursadasCount={cursadasSummary.count}
        cursadasCredits={cursadasSummary.credits}
        showStatsPanel={showStatsPanel}
        onOpenPrioritizer={() => setPrioritizerConfig({})}
        onToggleStatsPanel={() => setShowStatsPanel((prev) => !prev)}
        onOpenResetConfirm={() => setShowResetConfirm(true)}
      />

      {/* Modals & Panels */}
      <AnimatePresence>
        {showWelcome && (
          <WelcomeGuideModal
            initialStep={welcomeInitialStep}
            onClose={() => {
              setShowWelcome(false);
              localStorage.setItem('bienvenida_vista', 'true');
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showCalculator && <CalculatorModal onClose={() => setShowCalculator(false)} />}
      </AnimatePresence>

      <AnimatePresence>
        {showDisponibles && (
          <DisponiblesModal
            materiasDisponibles={materiasDisponibles}
            onClose={() => setShowDisponibles(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {blockedNotice && (
          <BlockedNoticeModal
            notice={blockedNotice}
            onClose={() => setBlockedNotice(null)}
            onUnmarkSubject={(target) => {
              setBlockedNotice(null);
              requestUnmarkSubject(target);
            }}
            onApproveExonerated={(target) => {
              const nextMap = new Map(estadoMaterias);
              nextMap.set(target.id, 2);
              setEstadoMaterias(nextMap);
              setBlockedNotice(null);
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {connectionsModalSubject && connectionsData && (
          <ConnectionsModal
            subject={connectionsModalSubject}
            sem={semBySubjectId.get(connectionsModalSubject.id)}
            reqs={connectionsData.reqs}
            posts={connectionsData.posts}
            onHighlightInGrid={(subject) => {
              setPinnedFocusMateria(subject);
              setConnectionsModalSubject(null);
            }}
            onClose={() => setConnectionsModalSubject(null)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {unmarkConfirm && (
          <UnmarkConfirmModal
            unmarkConfirm={unmarkConfirm}
            estadoMaterias={estadoMaterias}
            semBySubjectId={semBySubjectId}
            onConfirm={applyUnmarkWithDependents}
            onClose={() => setUnmarkConfirm(null)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showResetConfirm && (
          <ResetConfirmModal
            careerPrefix={careerMeta.prefix}
            careerName={careerMeta.name}
            onConfirm={() => {
              resetCurrentCareer();
              setShowResetConfirm(false);
            }}
            onClose={() => setShowResetConfirm(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showPdfModal && (
          <PdfExportModal
            pdfNombre={pdfNombre}
            setPdfNombre={setPdfNombre}
            onExport={executeExportPDF}
            onClose={() => setShowPdfModal(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showContactModal && (
          <ContactModal contactEmail={CONTACT_EMAIL} onClose={() => setShowContactModal(false)} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {optativaEditando && (
          <OptativaEditModal
            optativaEditando={optativaEditando}
            setOptativaEditando={setOptativaEditando}
            isCustomized={Boolean(customOptativas[optativaEditando.base.id])}
            onSave={handleSaveOptativa}
            onRestore={handleRestoreOptativa}
            onClose={() => setOptativaEditando(null)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {prioritizerConfig && (
          <ExamPrioritizerModal
            bottlenecks={bottlenecks}
            initialFocusId={prioritizerConfig.focusId}
            onApproveExam={handleApproveFromPrioritizer}
            onLocateInGrid={handleLocateFromPrioritizer}
            onClose={() => setPrioritizerConfig(null)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showStatsPanel && (
          <FloatingStatsPanel
            careerTitle={`${careerMeta.prefix} ${careerMeta.name}`}
            careerPlan={careerMeta.plan}
            plan={plan}
            todasLasMaterias={todasLasMaterias}
            estadoMaterias={estadoMaterias}
            isMateriaCompletada={isMateriaCompletada}
            totalCreditos={totalCreditos}
            maxCreditos={maxCreditos}
            cursadasCount={cursadasSummary.count}
            cursadasCredits={cursadasSummary.credits}
            onClose={() => setShowStatsPanel(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
