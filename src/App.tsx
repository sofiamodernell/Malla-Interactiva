import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'motion/react';
import {  Calculator,  Search,  RotateCcw,  Share2,  FileText,  Link,  Check,  HelpCircle,  CheckCircle2,  Clock,  Lock,  AlertCircle,  XCircle,  X,  StickyNote,  Save,  ChevronLeft,  ChevronRight,  Github,  BookOpen,  ArrowRight,  LogIn,  LogOut,  Menu,  Mail,  Copy,  ExternalLink} from 'lucide-react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import {  doc,  onSnapshot,  serverTimestamp,  updateDoc,  collection,  query,  where,  increment,getDoc,  setDoc} from 'firebase/firestore';
import { signInWithPopup, GoogleAuthProvider, onAuthStateChanged, signOut, User } from 'firebase/auth';
import { db, auth, handleFirestoreError, OperationType } from './firebase';
import { basesDeDatos, configuracionSCP, nombresCarreras, CARRERAS_UTEC } from './data';
import { Materia, Semestre, MateriaEstado } from './types';
import { parseSemesterReq, resolveRequirementSubjects, formatReqLabel } from './utils';

interface jsPDFWithAutoTable extends jsPDF {
  lastAutoTable: {
    finalY: number;
  };
}

function generateSecureSessionId(): string {
  if (typeof window !== 'undefined' && window.crypto) {
    if (typeof window.crypto.randomUUID === 'function') {
      return window.crypto.randomUUID();
    }
    const bytes = new Uint8Array(16);
    window.crypto.getRandomValues(bytes);
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  }
  return `sess-${Date.now().toString(36)}`;
}

function parseSavedNotes(raw: string | null): Record<number, string> {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

export default function App() {
  const [carreraActual, setCarreraActual] = useState('imec_2023');
  const [estadoMaterias, setEstadoMaterias] = useState<Map<string, MateriaEstado>>(new Map());
  const [materiaEnfocada, setMateriaEnfocada] = useState<Materia | null>(null);
  const [showWelcome, setShowWelcome] = useState(() => localStorage.getItem('bienvenida_vista') !== 'true');
  const [welcomeStep, setWelcomeStep] = useState(1);
  const [mockMateriaEstado, setMockMateriaEstado] = useState<number>(0);
  const [mockFocusId, setMockFocusId] = useState<string | null>(null);

  const [showCalculator, setShowCalculator] = useState(false);
  const [showDisponibles, setShowDisponibles] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [mobileSemIndex, setMobileSemIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [logoIdx, setLogoIdx] = useState(0);

  const CONTACT_EMAIL = 'sofia.modernell@estudiantes.utec.edu.uy';
  const handleCopyEmail = () => {
    const markCopied = () => {
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2500);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(CONTACT_EMAIL).then(markCopied).catch(() => {
        const el = document.createElement('textarea');
        el.value = CONTACT_EMAIL;
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        markCopied();
      });
    } else {
      const el = document.createElement('textarea');
      el.value = CONTACT_EMAIL;
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      markCopied();
    }
  };

  // In-app dialogs replacing native alert/confirm/prompt
  const [blockedNotice, setBlockedNotice] = useState<{ title: string; items: string[] } | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showPdfModal, setShowPdfModal] = useState(false);
  const [pdfNombre, setPdfNombre] = useState('');

  const [user, setUser] = useState<User | null>(null);
  const [adminClickCount, setAdminClickCount] = useState(0);
  const [showLoginButton, setShowLoginButton] = useState(false);
  const [notasSemestres, setNotasSemestres] = useState<Record<number, string>>(() =>
    parseSavedNotes(localStorage.getItem('notas_semestres_imec_2023'))
  );
  const [semestreEditandoNota, setSemestreEditandoNota] = useState<number | null>(null);
  const [tempNota, setTempNota] = useState('');
  const [totalVisits, setTotalVisits] = useState<number | null>(null);
  const [liveUsers, setLiveUsers] = useState(0);

  const mallaRef = useRef<HTMLDivElement>(null);
  const shareMenuRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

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

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowShareMenu(false);
        setShowMobileMenu(false);
        setBlockedNotice(null);
        setShowResetConfirm(false);
        setShowPdfModal(false);
        setShowDisponibles(false);
        setShowCalculator(false);
        return;
      }

      if (
        showWelcome ||
        showCalculator ||
        showDisponibles ||
        showShareMenu ||
        blockedNotice ||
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
        const currIndex = getCurrentSemesterIndex();
        scrollToSemester(currIndex - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const currIndex = getCurrentSemesterIndex();
        scrollToSemester(currIndex + 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    showWelcome,
    showCalculator,
    showDisponibles,
    showShareMenu,
    blockedNotice,
    showResetConfirm,
    showPdfModal,
    semestreEditandoNota,
  ]);

  // Load notes when career changes
  useEffect(() => {
    setNotasSemestres(parseSavedNotes(localStorage.getItem(`notas_semestres_${carreraActual}`)));
  }, [carreraActual]);

  // Save notes when they change
  useEffect(() => {
    if (Object.keys(notasSemestres).length > 0) {
      localStorage.setItem(`notas_semestres_${carreraActual}`, JSON.stringify(notasSemestres));
    }
  }, [notasSemestres, carreraActual]);

  useEffect(() => {
    if (!auth) return;
    return onAuthStateChanged(auth, (u) => setUser(u));
  }, []);

  // Visit Counter & Presence
  useEffect(() => {
    if (!db) return;
    const storedSession = sessionStorage.getItem('presence_session_id');
    const sessionId =
      storedSession && /^[a-zA-Z0-9_-]{8,128}$/.test(storedSession)
        ? storedSession
        : generateSecureSessionId();
    sessionStorage.setItem('presence_session_id', sessionId);

    const incrementVisits = async () => {
      const countersRef = doc(db, 'stats', 'counters');
      try {
        const snap = await getDoc(countersRef);
        if (!snap.exists()) {
          await setDoc(countersRef, { totalVisits: 1 }, { merge: true });
        } else {
          await updateDoc(countersRef, { totalVisits: increment(1) });
        }
      } catch (err) {
        if (err instanceof Error && err.message.toLowerCase().includes('insufficient permissions')) {
          handleFirestoreError(err, OperationType.WRITE, 'stats/counters');
        }
        console.warn('Could not increment visits:', err);
      }
    };

    incrementVisits();

    const unsubscribeVisits = onSnapshot(
      doc(db, 'stats', 'counters'),
      (snap) => {
        if (snap.exists()) {
          setTotalVisits(snap.data().totalVisits);
        }
      },
      (error) => {
        if (error.message.toLowerCase().includes('insufficient permissions')) {
          handleFirestoreError(error, OperationType.GET, 'stats/counters');
        }
        console.warn('Visits snapshot failed:', error);
      }
    );

    const presenceRef = doc(db, 'presence', sessionId);
    const updatePresence = async () => {
      try {
        await setDoc(presenceRef, { lastSeen: serverTimestamp() });
      } catch (err) {
        if (err instanceof Error && err.message.toLowerCase().includes('insufficient permissions')) {
          handleFirestoreError(err, OperationType.WRITE, `presence/${sessionId}`);
        }
        console.warn('Presence update failed:', err);
      }
    };

    updatePresence();
    const interval = setInterval(updatePresence, 30000);

    const oneMinuteAgo = new Date(Date.now() - 60000);
    const qPresence = query(collection(db, 'presence'), where('lastSeen', '>=', oneMinuteAgo));

    const unsubscribePresence = onSnapshot(
      qPresence,
      (snap) => {
        const now = Date.now();
        const activeCount = snap.docs.filter((docSnap) => {
          const data = docSnap.data();
          if (!data.lastSeen) return false;
          const lastSeen = data.lastSeen.toDate?.()?.getTime() || 0;
          return now - lastSeen < 120000;
        }).length;
        setLiveUsers(activeCount || 1);
      },
      (error) => {
        if (error.message.toLowerCase().includes('insufficient permissions')) {
          handleFirestoreError(error, OperationType.LIST, 'presence');
        }
        console.warn('Presence snapshot failed:', error);
      }
    );

    return () => {
      clearInterval(interval);
      unsubscribeVisits();
      unsubscribePresence();
    };
  }, []);

  const handleTitleClick = () => {
    if (!auth) return;
    const nextCount = adminClickCount + 1;
    setAdminClickCount(nextCount);
    if (nextCount >= 5) {
      setShowLoginButton(true);
      setAdminClickCount(0);
    }
    setTimeout(() => {
      if (!auth?.currentUser) setShowLoginButton(false);
    }, 10000);
  };

  const handleLogin = async () => {
    if (!auth) return;
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Login failed', error);
    }
  };

  const handleLogout = () => {
    if (!auth) return;
    return signOut(auth);
  };

  // Career & Curriculum Data
  const plan = useMemo(() => basesDeDatos[carreraActual] || [], [carreraActual]);
  const infoCarrera = useMemo(
    () => nombresCarreras[carreraActual] || { titulo: 'UTEC', subtitulo: '' },
    [carreraActual]
  );
  const careerMeta = useMemo(
    () =>
      CARRERAS_UTEC[carreraActual] || {
        id: carreraActual,
        prefix: 'Carrera',
        name: infoCarrera.titulo,
        plan: '',
        departmentId: 'ti' as const,
        department: 'Universidad Tecnológica',
        departmentColor: '#00A9E0',
        firma: {
          textoRegular: 'Carrera',
          textoBold: infoCarrera.titulo,
          isologoColor: '#00A9E0',
          varianteLogo: 'isotipo_circular_blanco' as const,
        },
        disponible: true,
      },
    [carreraActual, infoCarrera]
  );
  const todasLasMaterias = useMemo(() => plan.flatMap((s) => s.materias), [plan]);

  const isMateriaCompletada = useCallback(
    (m: Materia) => {
      if (estadoMaterias.get(m.id) !== 2) return false;
      if (m.anualId) {
        const g = todasLasMaterias.filter((x) => x.anualId === m.anualId);
        return g.every((x) => estadoMaterias.get(x.id) === 2);
      }
      return true;
    },
    [estadoMaterias, todasLasMaterias]
  );

  const maxCreditos = useMemo(() => todasLasMaterias.reduce((acc, m) => acc + m.c, 0), [todasLasMaterias]);

  const totalCreditos = useMemo(() => {
    let count = 0;
    const anualGroups = new Map<string, { materias: Materia[]; todasAprobadas: boolean }>();

    todasLasMaterias.forEach((m) => {
      if (m.anualId) {
        if (!anualGroups.has(m.anualId)) {
          anualGroups.set(m.anualId, { materias: [], todasAprobadas: true });
        }
        const group = anualGroups.get(m.anualId)!;
        group.materias.push(m);
        if (estadoMaterias.get(m.id) !== 2) {
          group.todasAprobadas = false;
        }
      } else {
        if (estadoMaterias.get(m.id) === 2) count += m.c;
      }
    });

    anualGroups.forEach((group) => {
      if (group.todasAprobadas) {
        group.materias.forEach((m) => (count += m.c));
      }
    });

    return count;
  }, [todasLasMaterias, estadoMaterias]);

  const porcentaje = maxCreditos > 0 ? (totalCreditos / maxCreditos) * 100 : 0;

  const isRequisitoCumplido = useCallback(
    (targetId: string, type: 'curso' | 'examen') => {
      const directState = estadoMaterias.get(targetId);
      if (directState !== undefined) {
        return type === 'examen' ? directState === 2 : directState >= 1;
      }

      const res = resolveRequirementSubjects(targetId, plan, todasLasMaterias);
      if (res.subjects.length === 0) return false;

      if (type === 'examen') {
        return res.subjects.every((m) => estadoMaterias.get(m.id) === 2);
      } else {
        return res.subjects.every((m) => (estadoMaterias.get(m.id) || 0) >= 1);
      }
    },
    [estadoMaterias, plan, todasLasMaterias]
  );

  const checkPrerrequisitos = (m: Materia) => {
    const faltan: string[] = [];
    if (m.reqExamen) {
      m.reqExamen.forEach((id) => {
        if (!isRequisitoCumplido(id, 'examen')) {
          faltan.push(formatReqLabel(id, 'examen', todasLasMaterias, plan, estadoMaterias));
        }
      });
    }
    if (m.reqCurso) {
      m.reqCurso.forEach((id) => {
        if (!isRequisitoCumplido(id, 'curso')) {
          faltan.push(formatReqLabel(id, 'curso', todasLasMaterias, plan, estadoMaterias));
        }
      });
    }
    return faltan;
  };

  // Persistent Storage & Share Link on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sharedData = params.get('data');

    if (sharedData) {
      try {
        const decoded = atob(sharedData);
        const [career, statesStr] = decoded.split('|');
        if (career && statesStr) {
          const states = JSON.parse(statesStr);
          setCarreraActual(career);
          setEstadoMaterias(new Map(states));
          window.history.replaceState({}, '', window.location.pathname);
          return;
        }
      } catch (e) {
        console.error('Error decoding shared link', e);
      }
    }

    const saved = localStorage.getItem(`progreso_${carreraActual}`);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setEstadoMaterias(new Map(parsed));
        }
      } catch (e) {
        console.error('Error loading progress', e);
        localStorage.removeItem(`progreso_${carreraActual}`);
      }
    }
  }, []);

  // Reload progress when career switches
  const handleCareerChange = (nextCareer: string) => {
    setMateriaEnfocada(null);
    setSemestreEditandoNota(null);
    setMobileSemIndex(0);
    setCarreraActual(nextCareer);
    const saved = localStorage.getItem(`progreso_${nextCareer}`);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setEstadoMaterias(new Map(parsed));
          return;
        }
      } catch {
        localStorage.removeItem(`progreso_${nextCareer}`);
      }
    }
    setEstadoMaterias(new Map());
  };

  useEffect(() => {
    if (estadoMaterias.size > 0) {
      localStorage.setItem(
        `progreso_${carreraActual}`,
        JSON.stringify(Array.from(estadoMaterias.entries()))
      );
    }
  }, [estadoMaterias, carreraActual]);

  // Handlers
  const handleMateriaClick = (m: Materia) => {
    const currentStatus = estadoMaterias.get(m.id) || 0;
    const faltan = checkPrerrequisitos(m);

    if (faltan.length > 0) {
      setBlockedNotice({
        title: `Previas pendientes para ${m.n}`,
        items: faltan,
      });
      return;
    }

    let nextStatus: MateriaEstado = 0;
    if (currentStatus === 0) nextStatus = 1;
    else if (currentStatus === 1) nextStatus = 2;
    else nextStatus = 0;

    const newMap = new Map(estadoMaterias);
    newMap.set(m.id, nextStatus);
    setEstadoMaterias(newMap);
  };

  const handleAprobarSemestre = (sem: Semestre) => {
    const isComplete = sem.materias.every((m) => estadoMaterias.get(m.id) === 2);
    const newMap = new Map(estadoMaterias);

    if (isComplete) {
      sem.materias.forEach((m) => newMap.set(m.id, 0));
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
    const nombre = nombreInput.trim() || 'Estudiante';
    setShowPdfModal(false);
    setPdfNombre('');

    const pdf = new jsPDF() as jsPDFWithAutoTable;
    const titleY = 24;

    // UTEC Cyan accent top bar in PDF
    pdf.setFillColor(0, 169, 224);
    pdf.rect(0, 0, 210, 5, 'F');

    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(17, 24, 39);
    pdf.text('REPORTE DE AVANCE ACADÉMICO (NO OFICIAL)', 14, titleY);

    pdf.setFontSize(8.5);
    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(75, 85, 99);
    pdf.text(
      `Carrera: ${careerMeta.prefix} ${careerMeta.name} (${careerMeta.plan}) · UTEC`,
      14,
      titleY + 8
    );
    pdf.text(`Estudiante: ${nombre} · Fecha de emisión: ${new Date().toLocaleDateString()}`, 14, titleY + 13);

    pdf.setDrawColor(226, 232, 240);
    pdf.setLineWidth(0.4);
    pdf.line(14, titleY + 17, 196, titleY + 17);

    const statsTableY = titleY + 24;
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(17, 24, 39);
    pdf.text('I. Resumen general', 14, statsTableY);

    const totalCreditosMalla = todasLasMaterias.reduce((acc, m) => acc + m.c, 0);
    const progresoPorcentaje = totalCreditosMalla > 0 ? (totalCreditos / totalCreditosMalla) * 100 : 0;

    autoTable(pdf, {
      startY: statsTableY + 4,
      head: [['Métrica', 'Valor / Créditos']],
      body: [
        ['Créditos aprobados', totalCreditos.toString()],
        ['Créditos totales de la carrera', totalCreditosMalla.toString()],
        ['Porcentaje de avance', `${progresoPorcentaje.toFixed(1)}%`],
        ['Estado actual', totalCreditos >= totalCreditosMalla ? 'Carrera completa' : 'En curso'],
      ],
      theme: 'grid',
      headStyles: {
        fillColor: [0, 169, 224],
        textColor: [255, 255, 255],
        fontSize: 8.5,
        fontStyle: 'bold',
      },
      styles: {
        fontSize: 8,
        cellPadding: 2.5,
        font: 'helvetica',
        textColor: [31, 41, 55],
        lineColor: [226, 232, 240],
        lineWidth: 0.1,
      },
      columnStyles: {
        1: { fontStyle: 'bold' },
      },
    });

    let currentY = pdf.lastAutoTable.finalY + 14;

    if (currentY > 240) {
      pdf.addPage();
      currentY = 25;
    }
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(17, 24, 39);
    pdf.text('II. Detalle por semestre', 14, currentY);
    currentY += 6;

    plan.forEach((semestre) => {
      if (currentY > 230) {
        pdf.addPage();
        currentY = 25;
      }

      pdf.setFontSize(8.5);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 169, 224);
      pdf.text(`SEMESTRE ${semestre.sem}`, 14, currentY);

      const tableData = semestre.materias.map((m) => {
        const estado = estadoMaterias.get(m.id) || 0;
        const estadoTxt = estado === 2 ? 'APROBADA' : estado === 1 ? 'CURSADA' : 'PENDIENTE';
        return [m.id, m.n, m.c.toString(), estadoTxt];
      });

      autoTable(pdf, {
        startY: currentY + 3,
        head: [['CÓDIGO', 'MATERIA', 'CRÉDITOS', 'ESTADO']],
        body: tableData,
        theme: 'striped',
        headStyles: {
          fillColor: [241, 245, 249],
          textColor: [17, 24, 39],
          fontSize: 8,
          fontStyle: 'bold',
          lineWidth: 0.1,
          lineColor: [203, 213, 225],
        },
        styles: {
          fontSize: 8,
          cellPadding: 2,
          font: 'helvetica',
          textColor: [31, 41, 55],
          lineColor: [226, 232, 240],
          lineWidth: 0.1,
        },
        columnStyles: {
          2: { halign: 'center' },
          3: { fontStyle: 'bold', halign: 'center' },
        },
        didParseCell: (data) => {
          if (data.section === 'body' && data.column.index === 3) {
            const cellValue = data.cell.text[0];
            if (cellValue === 'APROBADA') {
              data.cell.styles.textColor = [21, 128, 61];
              data.cell.styles.fontStyle = 'bold';
            } else if (cellValue === 'CURSADA') {
              data.cell.styles.textColor = [161, 98, 7];
            } else {
              data.cell.styles.textColor = [148, 163, 184];
            }
          }
        },
        didDrawPage: (data) => {
          currentY = data.cursor?.y || currentY;
        },
      });

      currentY = pdf.lastAutoTable.finalY + 8;
    });

    if (currentY > 220) {
      pdf.addPage();
      currentY = 25;
    }

    pdf.setDrawColor(226, 232, 240);
    pdf.setLineWidth(0.5);
    pdf.line(14, currentY + 2, 196, currentY + 2);

    pdf.setFontSize(8);
    pdf.setTextColor(75, 85, 99);
    pdf.setFont('helvetica', 'bold');
    pdf.text('DESCARGO DE RESPONSABILIDAD:', 14, currentY + 8);

    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(107, 114, 128);
    pdf.text(
      'Esta simulación de escolaridad ha sido generada de forma autónoma utilizando la plataforma no oficial',
      14,
      currentY + 13
    );
    pdf.text(
      'Malla Curricular Interactiva UTEC. Su finalidad es organizativa y carece de validez oficial ante Secretaría.',
      14,
      currentY + 17
    );

    pdf.text('----------------------------------------------------------------', 14, currentY + 34);
    pdf.text('Firma del estudiante', 14, currentY + 38);

    const totalPages = pdf.internal.pages.length - 1;
    for (let i = 1; i <= totalPages; i++) {
      pdf.setPage(i);
      const pageHeight = pdf.internal.pageSize.height;
      const pageWidth = pdf.internal.pageSize.width;

      if (i > 1) {
        pdf.setFillColor(0, 169, 224);
        pdf.rect(0, 0, pageWidth, 3, 'F');
        pdf.setFontSize(7);
        pdf.setFont('helvetica', 'normal');
        pdf.setTextColor(107, 114, 128);
        pdf.text('UTEC · Reporte de avance académico (simulación personal)', 14, 10);
        pdf.setDrawColor(226, 232, 240);
        pdf.setLineWidth(0.3);
        pdf.line(14, 12, pageWidth - 14, 12);
      }

      pdf.setDrawColor(226, 232, 240);
      pdf.setLineWidth(0.3);
      pdf.line(14, pageHeight - 15, pageWidth - 14, pageHeight - 15);

      pdf.setFontSize(7);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(107, 114, 128);
      pdf.text('Malla Curricular Interactiva · Documento no oficial de planificación estudiantil', 14, pageHeight - 10);
      pdf.text(`Página ${i} de ${totalPages}`, pageWidth - 14, pageHeight - 10, { align: 'right' });
    }

    pdf.save(`Reporte_Avance_UTEC_${carreraActual}_${nombre.replace(/\s+/g, '_')}.pdf`);
  };

  const handleGenerateLink = () => {
    const dataStr = `${carreraActual}|${JSON.stringify(Array.from(estadoMaterias.entries()))}`;
    const encoded = btoa(dataStr);
    const url = `${window.location.origin}${window.location.pathname}?data=${encoded}`;
    const markCopied = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(markCopied).catch(() => {
        const el = document.createElement('textarea');
        el.value = url;
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        markCopied();
      });
    } else {
      const el = document.createElement('textarea');
      el.value = url;
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      markCopied();
    }
  };

  const confirmReset = () => {
    setEstadoMaterias(new Map());
    setNotasSemestres({});
    localStorage.removeItem(`progreso_${carreraActual}`);
    localStorage.removeItem(`notas_semestres_${carreraActual}`);
    setShowResetConfirm(false);
  };

  // Highlighting Logic
  const highlightedReqs = useMemo(() => {
    if (!materiaEnfocada) return new Set<string>();
    const reqIds = new Set<string>();
    const allReqs = [...(materiaEnfocada.reqCurso || []), ...(materiaEnfocada.reqExamen || [])];

    allReqs.forEach((reqId) => {
      const resolved = resolveRequirementSubjects(reqId, plan, todasLasMaterias);
      resolved.subjects.forEach((m) => reqIds.add(m.id));
    });

    return reqIds;
  }, [materiaEnfocada, plan, todasLasMaterias]);

  const highlightedPosts = useMemo(() => {
    if (!materiaEnfocada) return new Set<string>();
    const semOfEnfocada = plan.find((s) => s.materias.some((m) => m.id === materiaEnfocada.id))?.sem;

    return new Set(
      todasLasMaterias
        .filter((p) => {
          const allReqs = [...(p.reqCurso || []), ...(p.reqExamen || [])];
          return allReqs.some((reqId) => {
            const semReq = parseSemesterReq(reqId);
            if (semReq && semOfEnfocada) {
              return semOfEnfocada >= semReq.semStart && semOfEnfocada <= semReq.semEnd;
            }
            return reqId === materiaEnfocada.id || (materiaEnfocada.anualId && reqId === materiaEnfocada.anualId);
          });
        })
        .map((m) => m.id)
    );
  }, [materiaEnfocada, plan, todasLasMaterias]);

  const materiasDisponibles = useMemo(() => {
    return todasLasMaterias.filter((mat) => {
      if ((estadoMaterias.get(mat.id) || 0) > 0) return false;
      const cumpleExamen = !mat.reqExamen || mat.reqExamen.every((id) => isRequisitoCumplido(id, 'examen'));
      const cumpleCurso = !mat.reqCurso || mat.reqCurso.every((id) => isRequisitoCumplido(id, 'curso'));
      return cumpleExamen && cumpleCurso;
    });
  }, [todasLasMaterias, estadoMaterias, isRequisitoCumplido]);

  const logoCandidates = useMemo(
    () => [
      `${baseUrl}assets/aistudio/Logo-UTEC_RGB_17daf5c6.png`,
      './assets/aistudio/Logo-UTEC_RGB_17daf5c6.png',
      '/assets/aistudio/Logo-UTEC_RGB_17daf5c6.png',
    ],
    [baseUrl]
  );

  return (
    <div className="app-container">
      {/* Main Scrollable Curriculum Workspace */}
      <main>
        <div className="main-content-scroll custom-scrollbar">
          {/* Institutional Top Navigation Bar + Hero Banner (scroll up together vertically, stay aligned horizontally) */}
          <div className="sticky-horizontal z-[120]">
            <header ref={headerRef} className="utec-topbar">
              <div className="utec-corner-wedge" aria-hidden="true" />

              {/* Single-Row Header: Prominent UTEC Logo + Desktop Inline Nav / Mobile Menu Toggle + Compartir */}
              <div className="flex items-center justify-between gap-2 sm:gap-4 pl-10 sm:pl-20 pr-3 sm:pr-6 py-0.5 sm:py-1">
                {/* Brand Zone — UTEC Isologotipo */}
                <div className="flex items-center shrink-0">
                  {logoIdx < logoCandidates.length ? (
                    <img
                      key={logoCandidates[logoIdx]}
                      src={logoCandidates[logoIdx]}
                      width={1280}
                      height={1024}
                      alt="UTEC · Universidad Tecnológica"
                      onError={() => setLogoIdx((i) => i + 1)}
                      className="block h-14 sm:h-16 md:h-[72px] lg:h-20 xl:h-24 w-auto max-w-none shrink-0 object-contain select-none"
                    />
                  ) : (
                    <svg
                      viewBox="0 0 260 170"
                      className="block h-14 sm:h-16 md:h-[72px] lg:h-20 xl:h-24 w-auto shrink-0 select-none"
                      role="img"
                      aria-label="UTEC · Universidad Tecnológica"
                    >
                      {/* Official UTEC Cyan Hexagon Isotipo */}
                      <g transform="translate(188, 12) scale(0.58)" stroke="#00A9E0" strokeWidth="6.5" strokeLinecap="round" fill="none">
                        <line x1="50" y1="43.8" x2="50" y2="26.2" />
                        <line x1="55.37" y1="46.9" x2="70.61" y2="38.1" />
                        <line x1="55.37" y1="53.1" x2="70.61" y2="61.9" />
                        <line x1="50" y1="56.2" x2="50" y2="73.8" />
                        <line x1="44.63" y1="53.1" x2="29.39" y2="61.9" />
                        <line x1="44.63" y1="46.9" x2="29.39" y2="38.1" />
                        <line x1="55.54" y1="23.2" x2="70.44" y2="31.8" />
                        <line x1="75.98" y1="41.4" x2="75.98" y2="58.6" />
                        <line x1="70.44" y1="68.2" x2="55.54" y2="76.8" />
                        <line x1="44.46" y1="76.8" x2="29.56" y2="68.2" />
                        <line x1="24.02" y1="58.6" x2="24.02" y2="41.4" />
                        <line x1="29.56" y1="31.8" x2="44.46" y2="23.2" />
                      </g>
                      <text x="16" y="108" fill="#111827" fontSize="54" fontWeight="800" fontFamily="Poppins, system-ui, sans-serif" letterSpacing="4">
                        UTEC
                      </text>
                      <text x="18" y="142" fill="#111827" fontSize="18" fontWeight="700" fontFamily="Poppins, system-ui, sans-serif">
                        Universidad Tecnológica
                      </text>
                    </svg>
                  )}
                </div>

                {/* Right Group: Desktop/Tablet Horizontal Nav + Compartir + Mobile Menu Trigger */}
                <div className="flex items-center gap-1.5 lg:gap-3">
                  <nav
                    aria-label="Herramientas de la malla"
                    className="hidden md:flex items-center gap-0.5 lg:gap-1.5 xl:gap-2 py-0.5"
                  >
                    <button
                      onClick={() => setShowDisponibles(true)}
                      className="inline-flex items-center gap-1 lg:gap-1.5 px-1.5 lg:px-2.5 py-1 rounded-[5px] text-[11px] lg:text-xs font-bold text-[var(--text)] hover:text-[var(--utec-cyan)] hover:bg-[var(--utec-cyan-soft)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Search size={14} className="text-[var(--utec-cyan)] shrink-0" />
                      <span>Disponibles</span>
                    </button>

                    <span className="text-[var(--border-strong)]" aria-hidden="true">|</span>

                    <button
                      onClick={() => setShowCalculator(true)}
                      className="inline-flex items-center gap-1 lg:gap-1.5 px-1.5 lg:px-2.5 py-1 rounded-[5px] text-[11px] lg:text-xs font-bold text-[var(--text)] hover:text-[var(--utec-cyan)] hover:bg-[var(--utec-cyan-soft)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Calculator size={14} className="text-[var(--utec-cyan)] shrink-0" />
                      <span>Calculadora SCP</span>
                    </button>

                    <span className="text-[var(--border-strong)]" aria-hidden="true">|</span>

                    <button
                      onClick={() => {
                        setWelcomeStep(1);
                        setShowWelcome(true);
                      }}
                      className="inline-flex items-center gap-1 lg:gap-1.5 px-1.5 lg:px-2.5 py-1 rounded-[5px] text-[11px] lg:text-xs font-bold text-[var(--text)] hover:text-[var(--utec-cyan)] hover:bg-[var(--utec-cyan-soft)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <HelpCircle size={14} className="text-[var(--utec-cyan)] shrink-0" />
                      <span>Guía de uso</span>
                    </button>

                    <span className="text-[var(--border-strong)]" aria-hidden="true">|</span>

                    <a
                      href="https://github.com/sofiamodernell/Malla-Interactiva"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 lg:gap-1.5 px-1.5 lg:px-2.5 py-1 rounded-[5px] text-[11px] lg:text-xs font-bold text-[var(--text)] hover:text-[var(--utec-cyan)] hover:bg-[var(--utec-cyan-soft)] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Github size={14} className="text-[var(--utec-cyan)] shrink-0" />
                      <span>Repositorio</span>
                    </a>

                    {showLoginButton && (
                      <>
                        <span className="text-[var(--border-strong)]" aria-hidden="true">|</span>
                        {user ? (
                          <button
                            onClick={handleLogout}
                            className="inline-flex items-center gap-1 lg:gap-1.5 px-1.5 lg:px-2.5 py-1 rounded-[5px] text-[11px] lg:text-xs font-semibold text-[var(--req-color)] hover:bg-[var(--req-bg)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <LogOut size={14} />
                            <span>Salir</span>
                          </button>
                        ) : (
                          <button
                            onClick={handleLogin}
                            className="inline-flex items-center gap-1 lg:gap-1.5 px-1.5 lg:px-2.5 py-1 rounded-[5px] text-[11px] lg:text-xs font-semibold text-[var(--utec-cyan)] hover:bg-[var(--utec-cyan-soft)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <LogIn size={14} />
                            <span>Acceder</span>
                          </button>
                        )}
                      </>
                    )}
                  </nav>

                  {/* Primary CTA: Compartir / Exportar */}
                  <div className="relative shrink-0" ref={shareMenuRef}>
                    <button
                      onClick={() => {
                        setShowMobileMenu(false);
                        setShowShareMenu(!showShareMenu);
                      }}
                      className="btn-utec-primary inline-flex items-center gap-1.5 !py-1.5 !px-3 sm:!px-3.5 !text-[11px] lg:!text-xs whitespace-nowrap"
                    >
                      <Share2 size={14} />
                      <span>Compartir</span>
                    </button>

                    <AnimatePresence>
                      {showShareMenu && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          className="share-menu-dropdown"
                        >
                          <button className="share-menu-item" onClick={handleGenerateLink}>
                            {copied ? <Check size={15} className="text-[var(--success)]" /> : <Link size={15} />}
                            <span>{copied ? 'Enlace copiado' : 'Copiar enlace de progreso'}</span>
                          </button>
                          <button
                            className="share-menu-item"
                            onClick={() => {
                              setShowShareMenu(false);
                              setShowPdfModal(true);
                            }}
                          >
                            <FileText size={15} />
                            <span>Exportar reporte en PDF</span>
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Mobile Menu Button (shown only when horizontal bar doesn't fit) */}
                  <button
                    onClick={() => {
                      setShowShareMenu(false);
                      setShowMobileMenu((prev) => !prev);
                    }}
                    className="md:hidden inline-flex items-center justify-center p-1.5 rounded-[5px] border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--utec-cyan)] hover:text-[var(--utec-cyan)] transition-colors cursor-pointer"
                    aria-label={showMobileMenu ? 'Cerrar menú de herramientas' : 'Abrir menú de herramientas'}
                    aria-expanded={showMobileMenu}
                  >
                    {showMobileMenu ? <X size={18} /> : <Menu size={18} />}
                  </button>
                </div>
              </div>

              {/* Mobile Vertical Drawer Menu */}
              <AnimatePresence>
                {showMobileMenu && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="md:hidden overflow-hidden border-t border-[var(--border)] bg-[var(--surface)] shadow-md"
                  >
                    <div className="px-4 py-3 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      <button
                        onClick={() => {
                          setShowMobileMenu(false);
                          setShowDisponibles(true);
                        }}
                        className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-[5px] text-sm font-bold text-[var(--text)] bg-[var(--surface-alt)] hover:bg-[var(--utec-cyan-soft)] hover:text-[var(--utec-cyan)] transition-colors cursor-pointer text-left"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <Search size={16} className="text-[var(--utec-cyan)]" />
                          <span>Materias disponibles</span>
                        </span>
                        <span className="text-xs font-bold text-[var(--utec-cyan)] tabular-nums">
                          {materiasDisponibles.length}
                        </span>
                      </button>

                      <button
                        onClick={() => {
                          setShowMobileMenu(false);
                          setShowCalculator(true);
                        }}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-[5px] text-sm font-bold text-[var(--text)] bg-[var(--surface-alt)] hover:bg-[var(--utec-cyan-soft)] hover:text-[var(--utec-cyan)] transition-colors cursor-pointer text-left"
                      >
                        <Calculator size={16} className="text-[var(--utec-cyan)]" />
                        <span>Calculadora SCP</span>
                      </button>

                      <button
                        onClick={() => {
                          setShowMobileMenu(false);
                          setWelcomeStep(1);
                          setShowWelcome(true);
                        }}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-[5px] text-sm font-bold text-[var(--text)] bg-[var(--surface-alt)] hover:bg-[var(--utec-cyan-soft)] hover:text-[var(--utec-cyan)] transition-colors cursor-pointer text-left"
                      >
                        <HelpCircle size={16} className="text-[var(--utec-cyan)]" />
                        <span>Guía de uso</span>
                      </button>

                      <a
                        href="https://github.com/sofiamodernell/Malla-Interactiva"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setShowMobileMenu(false)}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-[5px] text-sm font-bold text-[var(--text)] bg-[var(--surface-alt)] hover:bg-[var(--utec-cyan-soft)] hover:text-[var(--utec-cyan)] transition-colors"
                      >
                        <Github size={16} className="text-[var(--utec-cyan)]" />
                        <span>Repositorio en GitHub</span>
                      </a>

                      {showLoginButton && (
                        user ? (
                          <button
                            onClick={() => {
                              setShowMobileMenu(false);
                              handleLogout();
                            }}
                            className="flex items-center gap-2.5 px-3 py-2.5 rounded-[5px] text-sm font-semibold text-[var(--req-color)] bg-[var(--surface-alt)] cursor-pointer text-left sm:col-span-2"
                          >
                            <LogOut size={16} />
                            <span>Salir</span>
                          </button>
                        ) : (
                          <button
                            onClick={() => {
                              setShowMobileMenu(false);
                              handleLogin();
                            }}
                            className="flex items-center gap-2.5 px-3 py-2.5 rounded-[5px] text-sm font-semibold text-[var(--utec-cyan)] bg-[var(--surface-alt)] cursor-pointer text-left sm:col-span-2"
                          >
                            <LogIn size={16} />
                            <span>Acceder</span>
                          </button>
                        )
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </header>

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
                    onClick={handleTitleClick}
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
                    <span>{plan.length} semestres</span>
                    <span aria-hidden="true">·</span>
                    <span>{todasLasMaterias.length} asignaturas</span>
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
                      onChange={(e) => handleCareerChange(e.target.value)}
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
                        onClick={() => setShowContactModal(true)}
                        className="font-semibold text-[var(--utec-cyan)] hover:underline cursor-pointer bg-transparent border-0 p-0 inline"
                      >
                        Contactame por correo
                      </button>
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Mobile Sticky Semester Quick-Jump Bar */}
          <div className="md:hidden sticky top-0 z-80 bg-[var(--surface)]/95 backdrop-blur-sm border-b border-[var(--border)] px-4 py-2 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => scrollToSemester(mobileSemIndex - 1)}
              disabled={mobileSemIndex <= 0}
              className={`p-1.5 rounded-[5px] border border-[var(--border)] bg-[var(--surface-alt)] transition-colors ${
                mobileSemIndex > 0
                  ? 'text-[var(--text)] hover:border-[var(--utec-cyan)] hover:text-[var(--utec-cyan)] cursor-pointer'
                  : 'text-[var(--border-strong)] opacity-50 cursor-not-allowed'
              }`}
              aria-label="Ir al semestre anterior"
            >
              <ChevronLeft size={16} />
            </button>

            <div className="flex-1 min-w-0">
              <select
                aria-label="Ir a semestre"
                value={mobileSemIndex}
                onChange={(e) => scrollToSemester(Number(e.target.value))}
                className="w-full px-3 py-1.5 rounded-[5px] border border-[var(--border-strong)] bg-[var(--surface)] text-xs font-bold text-[var(--text)] outline-none focus:border-[var(--utec-cyan)]"
              >
                {plan.map((s, idx) => (
                  <option key={s.sem} value={idx}>
                    Semestre {s.sem} de {plan.length} · {s.materias.length} materias
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => scrollToSemester(mobileSemIndex + 1)}
              disabled={mobileSemIndex >= plan.length - 1}
              className={`p-1.5 rounded-[5px] border border-[var(--border)] bg-[var(--surface-alt)] transition-colors ${
                mobileSemIndex < plan.length - 1
                  ? 'text-[var(--text)] hover:border-[var(--utec-cyan)] hover:text-[var(--utec-cyan)] cursor-pointer'
                  : 'text-[var(--border-strong)] opacity-50 cursor-not-allowed'
              }`}
              aria-label="Ir al siguiente semestre"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          {/* Curriculum Semesters Grid */}
          <motion.div
            ref={mallaRef}
            layout
            className={`malla-wrapper ${materiaEnfocada ? 'dimming-active' : ''}`}
          >
            {plan.map((semestre, index) => {
              const allApproved = semestre.materias.every((m) => estadoMaterias.get(m.id) === 2);
              const approvedCount = semestre.materias.filter((m) => estadoMaterias.get(m.id) === 2).length;
              const approvedCredits = semestre.materias.reduce(
                (acc, m) => acc + (isMateriaCompletada(m) ? m.c : 0),
                0
              );
              const totalSemCredits = semestre.materias.reduce((acc, m) => acc + m.c, 0);

              return (
                <motion.div
                  key={`${carreraActual}-${semestre.sem}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(index * 0.03, 0.25) }}
                  className="semestre"
                >
                  <div className="semestre-header">
                    <div className="flex justify-between items-center w-full mb-2">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center border border-[var(--border)] bg-[var(--surface-alt)] rounded-[4px] p-0.5">
                          <button
                            className={`p-0.5 rounded-[3px] transition-colors ${
                              index > 0
                                ? 'text-[var(--text-secondary)] hover:text-[var(--utec-cyan)] cursor-pointer'
                                : 'text-[var(--border-strong)] cursor-not-allowed'
                            }`}
                            onClick={(e) => {
                              e.preventDefault();
                              e.currentTarget.blur();
                              if (index > 0) scrollToSemester(index - 1);
                            }}
                            disabled={index === 0}
                            title="Semestre anterior"
                            aria-label="Semestre anterior"
                          >
                            <ChevronLeft size={15} />
                          </button>
                          <button
                            className={`p-0.5 rounded-[3px] transition-colors ${
                              index < plan.length - 1
                                ? 'text-[var(--text-secondary)] hover:text-[var(--utec-cyan)] cursor-pointer'
                                : 'text-[var(--border-strong)] cursor-not-allowed'
                            }`}
                            onClick={(e) => {
                              e.preventDefault();
                              e.currentTarget.blur();
                              if (index < plan.length - 1) scrollToSemester(index + 1);
                            }}
                            disabled={index === plan.length - 1}
                            title="Siguiente semestre"
                            aria-label="Siguiente semestre"
                          >
                            <ChevronRight size={15} />
                          </button>
                        </div>
                        <h3>Semestre {semestre.sem}</h3>
                      </div>

                      <button
                        className="p-1.5 rounded-[4px] hover:bg-[var(--utec-cyan-soft)] transition-colors text-[var(--text-muted)] hover:text-[var(--utec-cyan)] cursor-pointer"
                        onClick={() => {
                          setSemestreEditandoNota(semestre.sem);
                          setTempNota(notasSemestres[semestre.sem] || '');
                        }}
                        title="Notas del semestre"
                        aria-label={`Notas del semestre ${semestre.sem}`}
                      >
                        <StickyNote
                          size={15}
                          className={notasSemestres[semestre.sem] ? 'text-[var(--utec-cyan)]' : ''}
                        />
                      </button>
                    </div>

                    {notasSemestres[semestre.sem] && semestreEditandoNota !== semestre.sem && (
                      <motion.div
                        layout
                        className="mb-2.5 p-2.5 border border-[var(--border)] bg-[var(--surface-alt)] rounded-[5px] text-xs text-[var(--text-secondary)] cursor-pointer hover:border-[var(--utec-cyan)] transition-colors"
                        onClick={() => {
                          setSemestreEditandoNota(semestre.sem);
                          setTempNota(notasSemestres[semestre.sem] || '');
                        }}
                      >
                        <p className="line-clamp-4 leading-relaxed m-0">{notasSemestres[semestre.sem]}</p>
                      </motion.div>
                    )}

                    <AnimatePresence>
                      {semestreEditandoNota === semestre.sem && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="mb-2.5 space-y-2 overflow-hidden"
                        >
                          <textarea
                            className="w-full p-2.5 border border-[var(--utec-cyan)] bg-[var(--surface-alt)] rounded-[5px] text-xs text-[var(--text)] outline-none resize-y min-h-[72px]"
                            value={tempNota}
                            autoFocus
                            onChange={(e) => setTempNota(e.target.value)}
                            placeholder="Escribí una nota para este semestre..."
                          />
                          <div className="flex gap-2 justify-end">
                            <button
                              className="btn-utec-primary inline-flex items-center gap-1 !text-[11px] !px-2.5 !py-1"
                              onClick={() => {
                                setNotasSemestres((prev) => ({ ...prev, [semestre.sem]: tempNota }));
                                setSemestreEditandoNota(null);
                              }}
                            >
                              <Save size={12} /> Guardar
                            </button>
                            <button
                              className="btn-utec-secondary inline-flex items-center gap-1 !text-[11px] !px-2.5 !py-1"
                              onClick={() => setSemestreEditandoNota(null)}
                            >
                              <X size={12} /> Cancelar
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="flex items-center justify-between text-xs text-[var(--text-muted)] tabular-nums pt-1 border-t border-[var(--border)]">
                      <span>
                        Materias: <strong className="text-[var(--text)]">{approvedCount}/{semestre.materias.length}</strong>
                      </span>
                      <span>
                        Créditos: <strong className="text-[var(--utec-cyan)]">{approvedCredits}/{totalSemCredits}</strong>
                      </span>
                    </div>
                  </div>

                  <button
                    className={`btn-semestre ${allApproved ? 'completado' : ''}`}
                    onClick={() => handleAprobarSemestre(semestre)}
                  >
                    <Check size={14} />
                    <span>{allApproved ? 'Semestre aprobado' : 'Aprobar semestre'}</span>
                  </button>

                  <div className="space-y-2.5">
                    {semestre.materias.map((m: Materia) => {
                      const status = estadoMaterias.get(m.id) || 0;
                      const isBlocked = (() => {
                        const failEx = m.reqExamen?.some((id: string) => !isRequisitoCumplido(id, 'examen'));
                        const failCur = m.reqCurso?.some((id: string) => !isRequisitoCumplido(id, 'curso'));
                        return Boolean(failEx || failCur);
                      })();

                      return (
                        <MateriaCard
                          key={`${semestre.sem}-${m.id}`}
                          materia={m}
                          estado={status}
                          isBlocked={isBlocked}
                          isCompletada={isMateriaCompletada(m)}
                          isHighlighted={materiaEnfocada?.id === m.id}
                          isReq={highlightedReqs.has(m.id)}
                          isPost={highlightedPosts.has(m.id)}
                          onMouseEnter={() => setMateriaEnfocada(m)}
                          onMouseLeave={() => setMateriaEnfocada(null)}
                          onClick={() => handleMateriaClick(m)}
                        />
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Footer inside sticky-horizontal so it spans the viewport cleanly */}
          <div className="sticky-horizontal mt-auto">
            <footer className="site-footer">
              <div className="max-w-4xl space-y-3">
                <div className="p-3.5 rounded-[6px] border border-[var(--border-strong)] bg-[var(--surface-alt)] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-[var(--text)] m-0">
                      ¿Querés colaborar o que tu carrera aparezca en la malla?
                    </p>
                    <p className="text-xs text-[var(--text-secondary)] m-0 leading-relaxed">
                      Si querés aportar el plan de estudios de otra carrera de UTEC o colaborar con el desarrollo,
                      contactame a{' '}
                      <button
                        type="button"
                        onClick={() => setShowContactModal(true)}
                        className="font-bold text-[var(--utec-cyan)] hover:underline cursor-pointer bg-transparent border-0 p-0 inline"
                      >
                        {CONTACT_EMAIL}
                      </button>
                      .
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowContactModal(true)}
                    className="btn-utec-secondary inline-flex items-center gap-1.5 !text-xs !py-1.5 !px-3 shrink-0 self-start sm:self-center"
                  >
                    <Mail size={13} className="text-[var(--utec-cyan)]" />
                    <span>Escribir correo</span>
                  </button>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text)]">
                    Aviso y descargo de responsabilidad
                  </h4>
                  <p className="leading-relaxed">
                    Esta plataforma es un proyecto de software libre <strong>independiente y no oficial</strong>. No posee
                    vinculación ni aval institucional de la Universidad Tecnológica del Uruguay (UTEC), Coordinación de
                    Carrera ni Secretaría.
                  </p>
                  <p className="leading-relaxed">
                    Los datos de asignaturas, créditos y previas provienen de los planes de estudio públicos vigentes.
                    Verificá siempre tu escolaridad oficial en el <strong>Portal Académico de UTEC</strong>.
                  </p>
                </div>

                <div className="pt-2 border-t border-[var(--border)] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs">
                  <span>
                    Contacto:{' '}
                    <button
                      type="button"
                      onClick={() => setShowContactModal(true)}
                      className="font-bold text-[var(--utec-cyan)] hover:underline cursor-pointer bg-transparent border-0 p-0 inline"
                    >
                      {CONTACT_EMAIL}
                    </button>
                  </span>
                  <span>Identidad visual basada en el Manual de Marca UTEC v2.1</span>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </main>

      {/* Bottom Progress Bar */}
      <div className="stats-bar">
        <div className="flex items-center gap-2.5 sm:gap-3 flex-1 sm:max-w-xl order-2 sm:order-1">
          <span className="text-[11px] sm:text-xs font-bold text-[var(--text-muted)] tabular-nums shrink-0">0%</span>
          <div className="progress-container" role="progressbar" aria-valuenow={Math.round(porcentaje)} aria-valuemin={0} aria-valuemax={100}>
            <div className="progress-bar" style={{ width: `${porcentaje}%` }} />
          </div>
          <span className="text-[11px] sm:text-xs font-bold text-[var(--text-muted)] tabular-nums shrink-0">100%</span>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-3 text-xs sm:text-sm font-bold tabular-nums shrink-0 order-1 sm:order-2">
          <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
            <span className="text-[var(--text-muted)] font-medium hidden sm:inline">Créditos aprobados:</span>
            <span className="text-[var(--text-muted)] font-medium sm:hidden">Créditos:</span>
            <span className="text-[var(--text)]">
              {totalCreditos} / {maxCreditos}
            </span>
            <span className="text-[var(--utec-cyan)] font-black">({porcentaje.toFixed(1)}%)</span>
          </div>

          <span className="hidden sm:inline-block h-4 w-px bg-[var(--border-strong)]" aria-hidden="true" />

          <button
            type="button"
            onClick={() => setShowResetConfirm(true)}
            title="Reiniciar progreso de la carrera"
            aria-label="Reiniciar progreso de la carrera"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[5px] border border-[var(--border)] bg-[var(--surface-alt)] text-[11px] sm:text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--req-color)] hover:border-[var(--req-color)]/40 hover:bg-[var(--req-bg)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw size={13} className="shrink-0" />
            <span>Reiniciar</span>
          </button>
        </div>
      </div>

      {/* Welcome / Guide Modal */}
      <AnimatePresence>
        {showWelcome && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-fondo select-none"
          >
            <motion.div
              initial={{ scale: 0.96, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 12 }}
              className="modal-contenido max-w-2xl h-[500px] sm:h-[480px] max-h-[88dvh] flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex justify-between items-center mb-3 sm:mb-4 pb-3 border-b border-[var(--border)] shrink-0">
                <div className="flex items-center gap-2">
                  <BookOpen size={17} className="text-[var(--utec-cyan)] shrink-0" />
                  <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[var(--utec-cyan)] tabular-nums">
                    Guía de uso · Paso {welcomeStep} de 5
                  </span>
                </div>
                <button
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text)] px-2 py-1 rounded-[4px] hover:bg-[var(--surface-alt)] transition-colors cursor-pointer"
                  onClick={() => {
                    setShowWelcome(false);
                    localStorage.setItem('bienvenida_vista', 'true');
                  }}
                >
                  Omitir <X size={14} />
                </button>
              </div>

              {/* Scrollable Fixed-Height Step Body so window size never jumps */}
              <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar pr-1">
                {welcomeStep === 1 && (
                  <div className="space-y-3.5 sm:space-y-4">
                    <h2>Bienvenido a la Malla Curricular Interactiva</h2>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      Esta plataforma te permite planificar y hacer seguimiento de tu avance académico en carreras de la{' '}
                      <strong className="text-[var(--text)]">Universidad Tecnológica del Uruguay (UTEC)</strong>.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 text-xs">
                      <div className="p-3 bg-[var(--surface-alt)] border border-[var(--border)] rounded-[6px]">
                        <strong className="block text-[var(--text)] mb-1">Seguimiento de previas</strong>
                        <span className="text-[var(--text-muted)]">
                          Valida automáticamente requisitos de curso y examen en tiempo real.
                        </span>
                      </div>
                      <div className="p-3 bg-[var(--surface-alt)] border border-[var(--border)] rounded-[6px]">
                        <strong className="block text-[var(--text)] mb-1">Calculadora SCP</strong>
                        <span className="text-[var(--text-muted)]">
                          Proyectá la nota necesaria para exonerar o rendir examen según cada SCP.
                        </span>
                      </div>
                      <div className="p-3 bg-[var(--surface-alt)] border border-[var(--border)] rounded-[6px]">
                        <strong className="block text-[var(--text)] mb-1">Exportación y enlace</strong>
                        <span className="text-[var(--text-muted)]">
                          Generá reportes en PDF o compartí tu avance mediante un enlace directo.
                        </span>
                      </div>
                      <div className="p-3 bg-[var(--surface-alt)] border border-[var(--border)] rounded-[6px]">
                        <strong className="block text-[var(--text)] mb-1">Múltiples planes</strong>
                        <span className="text-[var(--text-muted)]">
                          Guardá tu progreso y notas de forma independiente para cada carrera.
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {welcomeStep === 2 && (
                  <div className="space-y-3.5 sm:space-y-4">
                    <h2>Cómo registrar el estado de una materia</h2>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      Cada clic sobre una asignatura habilitada avanza su estado en orden secuencial. Probá haciendo
                      clic en la tarjeta de ejemplo:
                    </p>

                    <div className="py-4 px-3 sm:px-4 flex flex-col items-center justify-center bg-[var(--surface-alt)] border border-[var(--border)] rounded-[6px] gap-3">
                      <div
                        data-area="Ciencias Básicas"
                        className={`materia !w-full !max-w-[260px] !min-h-[92px] ${
                          mockMateriaEstado === 1 ? 'cursada' : ''
                        } ${mockMateriaEstado === 2 ? 'aprobada' : ''}`}
                        onClick={() => setMockMateriaEstado((prev) => (prev + 1) % 3)}
                      >
                        <div className="flex justify-between items-center text-[11px]">
                          <span className="text-[var(--text-muted)] font-medium">Ciencias Básicas</span>
                          {mockMateriaEstado === 1 && (
                            <span className="inline-flex items-center gap-1 font-bold text-[var(--cursada)]">
                              <Clock size={12} /> Cursada
                            </span>
                          )}
                          {mockMateriaEstado === 2 && (
                            <span className="inline-flex items-center gap-1 font-bold text-[var(--success)]">
                              <CheckCircle2 size={12} /> Aprobada
                            </span>
                          )}
                        </div>
                        <span className="materia-name">Física 1</span>
                        <div className="materia-info">
                          <span>7 créditos</span>
                          <span className="text-[11px] font-medium">Clic para cambiar</span>
                        </div>
                      </div>

                      <div className="w-full max-w-md p-2.5 bg-[var(--surface)] border border-[var(--border)] rounded-[5px] text-xs text-center">
                        {mockMateriaEstado === 0 && (
                          <p className="text-[var(--text-secondary)] m-0">
                            <strong className="text-[var(--text)]">Pendiente:</strong> asignatura disponible para
                            cursar.
                          </p>
                        )}
                        {mockMateriaEstado === 1 && (
                          <p className="text-[var(--cursada)] m-0 font-medium">
                            <strong>Cursada:</strong> curso aprobado, examen pendiente.
                          </p>
                        )}
                        {mockMateriaEstado === 2 && (
                          <p className="text-[var(--success)] m-0 font-medium">
                            <strong>Aprobada:</strong> asignatura completa. Suma +7 créditos al total.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {welcomeStep === 3 && (
                  <div className="space-y-3.5 sm:space-y-4">
                    <h2>Visualización de previas y correlativas</h2>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      Al pasar el cursor sobre cualquier materia en escritorio, la malla resalta qué asignaturas
                      necesitás previamente y cuáles se habilitan después:
                    </p>

                    <div className="p-3 sm:p-4 bg-[var(--surface-alt)] border border-[var(--border)] rounded-[6px] space-y-3">
                      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 justify-between items-center">
                        <div
                          className={`p-2.5 sm:p-3 border rounded-[6px] text-xs text-center w-full sm:w-40 transition-all ${
                            mockFocusId === 'mat2'
                              ? 'border-[var(--req-color)] bg-[var(--req-bg)] text-[var(--req-color)] font-bold'
                              : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]'
                          }`}
                        >
                          <span className="text-[10px] uppercase tracking-wider block opacity-75">Previa</span>
                          <strong className="block text-xs sm:text-sm mt-0.5">Matemática 1</strong>
                        </div>

                        <ArrowRight size={15} className="text-[var(--text-muted)] rotate-90 sm:rotate-0 shrink-0" />

                        <div
                          className={`p-2.5 sm:p-3 border rounded-[6px] text-xs text-center w-full sm:w-44 transition-all cursor-pointer ${
                            mockFocusId === 'mat2'
                              ? 'border-[var(--utec-cyan)] bg-[var(--utec-cyan-soft)] text-[var(--text)] shadow-sm font-bold'
                              : 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)]'
                          }`}
                          onMouseEnter={() => setMockFocusId('mat2')}
                          onMouseLeave={() => setMockFocusId(null)}
                          onClick={() => setMockFocusId((prev) => (prev === 'mat2' ? null : 'mat2'))}
                        >
                          <span className="text-[10px] uppercase tracking-wider block text-[var(--utec-cyan)] font-bold">
                            Pasá o tocá aquí
                          </span>
                          <strong className="block text-xs sm:text-sm mt-0.5">Matemática 2</strong>
                        </div>

                        <ArrowRight size={15} className="text-[var(--text-muted)] rotate-90 sm:rotate-0 shrink-0" />

                        <div
                          className={`p-2.5 sm:p-3 border rounded-[6px] text-xs text-center w-full sm:w-40 transition-all ${
                            mockFocusId === 'mat2'
                              ? 'border-[var(--utec-cyan)] bg-[var(--post-bg)] text-[var(--utec-cyan)] font-bold'
                              : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]'
                          }`}
                        >
                          <span className="text-[10px] uppercase tracking-wider block opacity-75">Habilita</span>
                          <strong className="block text-xs sm:text-sm mt-0.5">Matemática 3</strong>
                        </div>
                      </div>

                      <div className="text-xs text-[var(--text-secondary)] space-y-1 pt-2 border-t border-[var(--border)]">
                        <p className="m-0">
                          <strong className="text-[var(--req-color)]">Rojo (Previa):</strong> asignatura requerida para
                          poder cursar o rendir la materia enfocada.
                        </p>
                        <p className="m-0">
                          <strong className="text-[var(--utec-cyan)]">Cian (Habilita):</strong> asignatura que depende
                          de la materia enfocada.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {welcomeStep === 4 && (
                  <div className="space-y-3.5 sm:space-y-4">
                    <h2>Herramientas integradas</h2>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      Desde la barra superior podés acceder en cualquier momento a las utilidades de planificación:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                      <div className="p-3 sm:p-4 bg-[var(--surface-alt)] border border-[var(--border)] rounded-[6px] space-y-1.5">
                        <Calculator size={18} className="text-[var(--utec-cyan)]" />
                        <h3 className="text-xs sm:text-sm font-bold text-[var(--text)] m-0">Calculadora SCP</h3>
                        <p className="text-xs text-[var(--text-muted)] leading-relaxed m-0">
                          Calculá qué calificación necesitás en parciales o entregas para exonerar el curso.
                        </p>
                      </div>
                      <div className="p-3 sm:p-4 bg-[var(--surface-alt)] border border-[var(--border)] rounded-[6px] space-y-1.5">
                        <Search size={18} className="text-[var(--utec-cyan)]" />
                        <h3 className="text-xs sm:text-sm font-bold text-[var(--text)] m-0">Disponibles</h3>
                        <p className="text-xs text-[var(--text-muted)] leading-relaxed m-0">
                          Listá todas las materias que ya tenés habilitadas para cursar según tu progreso actual.
                        </p>
                      </div>
                      <div className="p-3 sm:p-4 bg-[var(--surface-alt)] border border-[var(--border)] rounded-[6px] space-y-1.5">
                        <FileText size={18} className="text-[var(--utec-cyan)]" />
                        <h3 className="text-xs sm:text-sm font-bold text-[var(--text)] m-0">Exportar PDF</h3>
                        <p className="text-xs text-[var(--text-muted)] leading-relaxed m-0">
                          Descargá un resumen completo por semestre o copiá un enlace con tu avance guardado.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {welcomeStep === 5 && (
                  <div className="space-y-3.5 sm:space-y-4">
                    <h2>Todo listo para comenzar</h2>
                    <div className="p-3.5 sm:p-4 border border-[var(--cursada-border)] bg-[var(--cursada-bg)] rounded-[6px] text-xs space-y-2 text-[var(--text)]">
                      <p className="font-bold uppercase tracking-wider text-[var(--cursada)] m-0">
                        Uso informativo no oficial
                      </p>
                      <p className="leading-relaxed m-0">
                        Esta plataforma está diseñada únicamente para planificación personal y referencia visual. Ante
                        cualquier duda o discrepancia, consultá el Plan de Estudios y tu escolaridad en el Portal
                        Académico oficial de UTEC.
                      </p>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed m-0">
                      Podés volver a abrir esta guía cuando lo necesites desde <strong>Guía de uso</strong> en la barra
                      superior. También podés desplazarte entre semestres usando las flechas izquierda y derecha del
                      teclado.
                    </p>
                  </div>
                )}
              </div>

              {/* Step Footer Navigation */}
              <div className="flex justify-between items-center mt-4 pt-3.5 border-t border-[var(--border)] shrink-0">
                <button
                  className={`btn-utec-secondary inline-flex items-center gap-1 sm:gap-1.5 !text-xs !px-3 !py-1.5 sm:!px-4 sm:!py-2 ${
                    welcomeStep === 1 ? 'opacity-40 cursor-not-allowed' : ''
                  }`}
                  disabled={welcomeStep === 1}
                  onClick={() => setWelcomeStep((prev) => prev - 1)}
                >
                  <ChevronLeft size={14} /> Anterior
                </button>

                <div className="flex gap-1.5 sm:gap-2">
                  {[1, 2, 3, 4, 5].map((step) => (
                    <button
                      key={step}
                      onClick={() => setWelcomeStep(step)}
                      className={`w-2.5 h-2.5 rounded-[2px] transition-all cursor-pointer ${
                        welcomeStep === step
                          ? 'bg-[var(--utec-cyan)] scale-125'
                          : 'bg-[var(--border-strong)] hover:bg-[var(--text-muted)]'
                      }`}
                      aria-label={`Ir al paso ${step}`}
                    />
                  ))}
                </div>

                <button
                  className="btn-utec-primary inline-flex items-center gap-1 sm:gap-1.5 !text-xs !px-3 !py-1.5 sm:!px-4 sm:!py-2"
                  onClick={() => {
                    if (welcomeStep === 5) {
                      setShowWelcome(false);
                      localStorage.setItem('bienvenida_vista', 'true');
                    } else {
                      setWelcomeStep((prev) => prev + 1);
                    }
                  }}
                >
                  {welcomeStep === 5 ? (
                    <>
                      Comenzar <Check size={14} />
                    </>
                  ) : (
                    <>
                      Siguiente <ChevronRight size={14} />
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Calculator Modal */}
      <AnimatePresence>{showCalculator && <CalculatorModal onClose={() => setShowCalculator(false)} />}</AnimatePresence>

      {/* Available Courses Modal */}
      <AnimatePresence>
        {showDisponibles && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-fondo"
            onClick={() => setShowDisponibles(false)}
          >
            <motion.div
              initial={{ scale: 0.96, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 12 }}
              className="modal-contenido max-w-2xl h-[520px] sm:h-[560px] max-h-[88dvh] flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-3 pb-3 border-b border-[var(--border)] shrink-0">
                <h2>
                  <Search size={19} className="text-[var(--utec-cyan)] shrink-0" />
                  <span>Materias disponibles</span>
                </h2>
                <button
                  onClick={() => setShowDisponibles(false)}
                  className="p-1.5 rounded-[4px] hover:bg-[var(--surface-alt)] text-[var(--text-muted)] cursor-pointer"
                  aria-label="Cerrar"
                >
                  <X size={18} />
                </button>
              </div>
              <p className="mb-3 text-xs text-[var(--text-muted)] shrink-0">
                Asignaturas desbloqueadas que cumplen con todas las previas requeridas según tu avance actual (
                <strong className="text-[var(--text)] tabular-nums">{materiasDisponibles.length}</strong> disponibles).
              </p>

              <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar pr-1">
                {materiasDisponibles.length === 0 ? (
                  <div className="p-8 border border-dashed border-[var(--border-strong)] rounded-[6px] text-center text-sm text-[var(--text-muted)]">
                    No se detectaron nuevas materias disponibles por el momento.
                  </div>
                ) : (
                  <ul className="space-y-2">
                    {materiasDisponibles.map((m) => (
                      <li
                        key={m.id}
                        data-area={m.a}
                        className="materia-area-stripe p-3 border border-[var(--border)] bg-[var(--surface-alt)] rounded-[6px] flex justify-between items-start sm:items-center gap-2.5 sm:gap-3 hover:border-[var(--utec-cyan)] transition-colors"
                      >
                        <div className="min-w-0 flex-1">
                          <span className="text-[11px] font-bold text-[var(--text-muted)] block">
                            {m.id} · {m.a || 'General'}
                          </span>
                          <span className="text-xs sm:text-sm font-bold text-[var(--text)] block leading-snug break-words">
                            {m.n}
                          </span>
                        </div>
                        <span className="text-[11px] sm:text-xs font-semibold text-[var(--text-muted)] tabular-nums shrink-0 pt-0.5 sm:pt-0">
                          {m.c} cr.
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <button className="btn-utec-primary w-full mt-4 shrink-0" onClick={() => setShowDisponibles(false)}>
                Cerrar
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Prerequisite Blocked Notice Modal */}
      <AnimatePresence>
        {blockedNotice && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-fondo"
            onClick={() => setBlockedNotice(null)}
          >
            <motion.div
              initial={{ scale: 0.96, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 12 }}
              className="modal-contenido max-w-md"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3 mb-4 pb-3 border-b border-[var(--border)]">
                <div className="flex items-center gap-2.5">
                  <Lock size={19} className="text-[var(--req-color)] shrink-0" />
                  <h2 className="!text-base">{blockedNotice.title}</h2>
                </div>
                <button
                  onClick={() => setBlockedNotice(null)}
                  className="p-1 rounded-[4px] hover:bg-[var(--surface-alt)] text-[var(--text-muted)] cursor-pointer"
                  aria-label="Cerrar"
                >
                  <X size={16} />
                </button>
              </div>
              <p className="text-xs text-[var(--text-muted)] mb-3">
                Para habilitar esta acción necesitás completar los siguientes requisitos previos:
              </p>
              <ul className="space-y-2 max-h-60 overflow-y-auto custom-scrollbar pr-1">
                {blockedNotice.items.map((item, idx) => (
                  <li
                    key={idx}
                    className="p-2.5 bg-[var(--req-bg)] border border-[var(--req-color)]/30 rounded-[5px] text-xs text-[var(--text)] leading-relaxed"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <button className="btn-utec-primary w-full mt-5" onClick={() => setBlockedNotice(null)}>
                Entendido
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reset Progress Confirmation Modal */}
      <AnimatePresence>
        {showResetConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-fondo"
            onClick={() => setShowResetConfirm(false)}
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
                  <RotateCcw size={18} className="text-[var(--req-color)]" />
                  <span>Reiniciar progreso</span>
                </h2>
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="p-1 rounded-[4px] hover:bg-[var(--surface-alt)] text-[var(--text-muted)] cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">
                ¿Confirmás que querés borrar todas las materias marcadas y notas guardadas para{' '}
                <strong className="text-[var(--text)]">
                  {careerMeta.prefix} {careerMeta.name}
                </strong>
                ? Esta acción no se puede deshacer.
              </p>
              <div className="flex gap-3 justify-end">
                <button className="btn-utec-secondary" onClick={() => setShowResetConfirm(false)}>
                  Cancelar
                </button>
                <button
                  className="px-4 py-2 rounded-[5px] text-xs font-bold text-white bg-[#DF2B31] hover:brightness-95 transition cursor-pointer"
                  onClick={confirmReset}
                >
                  Sí, reiniciar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PDF Export Modal */}
      <AnimatePresence>
        {showPdfModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-fondo"
            onClick={() => setShowPdfModal(false)}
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
                  onClick={() => setShowPdfModal(false)}
                  className="p-1 rounded-[4px] hover:bg-[var(--surface-alt)] text-[var(--text-muted)] cursor-pointer"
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
                  if (e.key === 'Enter') executeExportPDF(pdfNombre);
                }}
                className="w-full px-3 py-2.5 border border-[var(--border-strong)] bg-[var(--surface-alt)] rounded-[5px] text-sm text-[var(--text)] outline-none focus:border-[var(--utec-cyan)] mb-5"
              />
              <div className="flex gap-3 justify-end">
                <button className="btn-utec-secondary" onClick={() => setShowPdfModal(false)}>
                  Cancelar
                </button>
                <button className="btn-utec-primary" onClick={() => executeExportPDF(pdfNombre)}>
                  Descargar PDF
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contact & Collaboration Modal */}
      <AnimatePresence>
        {showContactModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-fondo"
            onClick={() => setShowContactModal(false)}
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
                  onClick={() => setShowContactModal(false)}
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
                  {CONTACT_EMAIL}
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
                    CONTACT_EMAIL
                  )}&su=${encodeURIComponent('Colaboración - Malla Curricular UTEC')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-utec-primary inline-flex items-center justify-center gap-1.5 !text-xs !py-2.5 text-center no-underline"
                >
                  <span>Abrir en Gmail</span>
                  <ExternalLink size={13} />
                </a>
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Colaboración - Malla Curricular UTEC')}`}
                  target="_top"
                  className="btn-utec-secondary inline-flex items-center justify-center gap-1.5 !text-xs !py-2.5 text-center no-underline"
                >
                  <Mail size={13} className="text-[var(--utec-cyan)]" />
                  <span>App de correo</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface MateriaCardProps {
  key?: string | number;
  materia: Materia;
  estado: number;
  isBlocked: boolean;
  isCompletada: boolean;
  isHighlighted: boolean;
  isReq: boolean;
  isPost: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onClick: () => void;
}

function MateriaCard({
  materia,
  estado,
  isBlocked,
  isCompletada,
  isHighlighted,
  isReq,
  isPost,
  onMouseEnter,
  onMouseLeave,
  onClick,
}: MateriaCardProps) {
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
        {materia.anualId && <span className="font-semibold">Anual</span>}
      </div>
    </div>
  );
}

function CalculatorModal({ onClose }: { onClose: () => void }) {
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
  }, [scp, notas, config]);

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
