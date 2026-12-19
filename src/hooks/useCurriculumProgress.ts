import { useCallback, useEffect, useMemo, useState } from 'react';
import { basesDeDatos, CARRERAS_UTEC, nombresCarreras } from '../data';
import {
  CustomOptativa,
  Materia,
  MateriaEstado,
  MissingPrereqDetail,
  SubjectConnectionItem,
} from '../types';
import {
  computeExamBottlenecks,
  getExamApprovalBlockers,
  isRequirementSatisfied,
  isSubjectBlockedToCursar,
  parseSemesterReq,
  resolveRequirementSubjects,
} from '../utils';
import {
  decodeSharePayload,
  downloadJsonBackup,
  encodeSharePayload,
  parseBackupJson,
  parseSavedCustomOptativas,
  parseSavedNotes,
  parseSavedProgress,
  sanitizeEstadoEntries,
} from '../lib/storage';

export function useCurriculumProgress() {
  const [carreraActual, setCarreraActual] = useState('imec_2023');
  const [estadoMaterias, setEstadoMaterias] = useState<Map<string, MateriaEstado>>(new Map());
  const [notasSemestres, setNotasSemestres] = useState<Record<number, string>>(() =>
    parseSavedNotes(localStorage.getItem('notas_semestres_imec_2023'))
  );
  const [customOptativas, setCustomOptativas] = useState<Record<string, CustomOptativa>>(() =>
    parseSavedCustomOptativas(localStorage.getItem('optativas_custom_imec_2023'))
  );

  // Hydrate shared link (?data=...) or localStorage on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sharedData = params.get('data');

    if (sharedData) {
      try {
        const decoded = decodeSharePayload(sharedData);
        const [career, statesStr, customStr] = decoded.split('|');
        if (career && career in basesDeDatos && statesStr) {
          const entries = sanitizeEstadoEntries(JSON.parse(statesStr));
          setCarreraActual(career);
          setEstadoMaterias(new Map(entries));
          if (customStr) {
            setCustomOptativas(parseSavedCustomOptativas(customStr));
          } else {
            setCustomOptativas(parseSavedCustomOptativas(localStorage.getItem(`optativas_custom_${career}`)));
          }
          window.history.replaceState({}, '', window.location.pathname);
          return;
        }
      } catch (e) {
        console.error('Error decoding shared link', e);
      }
    }

    setEstadoMaterias(parseSavedProgress(localStorage.getItem(`progreso_${carreraActual}`)));
  }, []);

  // Load notes when career changes
  useEffect(() => {
    setNotasSemestres(parseSavedNotes(localStorage.getItem(`notas_semestres_${carreraActual}`)));
  }, [carreraActual]);

  // Persist non-empty notes
  useEffect(() => {
    const nonEmptyEntries = Object.entries(notasSemestres).filter(
      ([, val]) => typeof val === 'string' && val.trim().length > 0
    );
    if (nonEmptyEntries.length > 0) {
      localStorage.setItem(`notas_semestres_${carreraActual}`, JSON.stringify(Object.fromEntries(nonEmptyEntries)));
    } else {
      localStorage.removeItem(`notas_semestres_${carreraActual}`);
    }
  }, [notasSemestres, carreraActual]);

  // Persist non-zero subject states
  useEffect(() => {
    const nonZeroEntries = Array.from(estadoMaterias.entries()).filter(([, st]) => st > 0);
    if (nonZeroEntries.length > 0) {
      localStorage.setItem(`progreso_${carreraActual}`, JSON.stringify(nonZeroEntries));
    } else {
      localStorage.removeItem(`progreso_${carreraActual}`);
    }
  }, [estadoMaterias, carreraActual]);

  // Persist custom optativas
  useEffect(() => {
    if (Object.keys(customOptativas).length > 0) {
      localStorage.setItem(`optativas_custom_${carreraActual}`, JSON.stringify(customOptativas));
    } else {
      localStorage.removeItem(`optativas_custom_${carreraActual}`);
    }
  }, [customOptativas, carreraActual]);

  const switchCareer = useCallback((nextCareer: string) => {
    setCarreraActual(nextCareer);
    setCustomOptativas(parseSavedCustomOptativas(localStorage.getItem(`optativas_custom_${nextCareer}`)));
    setEstadoMaterias(parseSavedProgress(localStorage.getItem(`progreso_${nextCareer}`)));
  }, []);

  const resetCurrentCareer = useCallback(() => {
    setEstadoMaterias(new Map());
    setNotasSemestres({});
    setCustomOptativas({});
    localStorage.removeItem(`progreso_${carreraActual}`);
    localStorage.removeItem(`notas_semestres_${carreraActual}`);
    localStorage.removeItem(`optativas_custom_${carreraActual}`);
  }, [carreraActual]);

  const buildShareUrl = useCallback(() => {
    const hasCustom = Object.keys(customOptativas).length > 0;
    const nonZero = Array.from(estadoMaterias.entries()).filter(([, st]) => st > 0);
    const parts = [carreraActual, JSON.stringify(nonZero)];
    if (hasCustom) {
      parts.push(JSON.stringify(customOptativas));
    }
    const encoded = encodeSharePayload(parts.join('|'));
    return `${window.location.origin}${window.location.pathname}?data=${encoded}`;
  }, [carreraActual, estadoMaterias, customOptativas]);

  const exportBackupJson = useCallback(() => {
    const nonZero: [string, MateriaEstado][] = [];
    estadoMaterias.forEach((st, id) => {
      if (st > 0) nonZero.push([id, st]);
    });
    const nonEmptyNotes: Record<number, string> = {};
    Object.entries(notasSemestres).forEach(([key, val]) => {
      const semNum = Number(key);
      if (Number.isInteger(semNum) && semNum > 0 && typeof val === 'string' && val.trim().length > 0) {
        nonEmptyNotes[semNum] = val;
      }
    });
    downloadJsonBackup({
      version: 1,
      exportedAt: new Date().toISOString(),
      career: carreraActual,
      estados: nonZero,
      notasSemestres: nonEmptyNotes,
      customOptativas,
    });
  }, [carreraActual, estadoMaterias, notasSemestres, customOptativas]);

  const importBackupJson = useCallback((raw: string) => {
    const validCareers = new Set(Object.keys(basesDeDatos));
    const payload = parseBackupJson(raw, validCareers);
    const validIds = new Set((basesDeDatos[payload.career] || []).flatMap((s) => s.materias.map((m) => m.id)));
    const filteredEstados = payload.estados.filter(([id]) => validIds.has(id));

    if (filteredEstados.length > 0) {
      localStorage.setItem(`progreso_${payload.career}`, JSON.stringify(filteredEstados));
    } else {
      localStorage.removeItem(`progreso_${payload.career}`);
    }
    if (Object.keys(payload.notasSemestres).length > 0) {
      localStorage.setItem(`notas_semestres_${payload.career}`, JSON.stringify(payload.notasSemestres));
    } else {
      localStorage.removeItem(`notas_semestres_${payload.career}`);
    }
    if (Object.keys(payload.customOptativas).length > 0) {
      localStorage.setItem(`optativas_custom_${payload.career}`, JSON.stringify(payload.customOptativas));
    } else {
      localStorage.removeItem(`optativas_custom_${payload.career}`);
    }

    setCarreraActual(payload.career);
    setEstadoMaterias(new Map(filteredEstados));
    setNotasSemestres(payload.notasSemestres);
    setCustomOptativas(payload.customOptativas);

    return {
      career: payload.career,
      subjectCount: filteredEstados.length,
    };
  }, []);

  // Career & Curriculum Data
  const basePlan = useMemo(() => basesDeDatos[carreraActual] || [], [carreraActual]);
  const baseMateriasById = useMemo(
    () => new Map(basePlan.flatMap((s) => s.materias).map((m) => [m.id, m])),
    [basePlan]
  );
  const plan = useMemo(
    () =>
      basePlan.map((sem) => ({
        ...sem,
        materias: sem.materias.map((m) => {
          const custom = customOptativas[m.id];
          if (!custom) return m;
          return {
            ...m,
            n: custom.n?.trim() ? custom.n.trim() : m.n,
            c: typeof custom.c === 'number' && !isNaN(custom.c) && custom.c >= 0 ? custom.c : m.c,
          };
        }),
      })),
    [basePlan, customOptativas]
  );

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

  const semBySubjectId = useMemo(() => {
    const map = new Map<string, number>();
    plan.forEach((s) => s.materias.forEach((m) => map.set(m.id, s.sem)));
    return map;
  }, [plan]);

  const isMateriaCompletada = useCallback(
    (m: Materia) => {
      if ((estadoMaterias.get(m.id) || 0) !== 2) return false;
      if (m.anualId) {
        const g = todasLasMaterias.filter((x) => x.anualId === m.anualId);
        return g.every((x) => (estadoMaterias.get(x.id) || 0) === 2);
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
        if ((estadoMaterias.get(m.id) || 0) !== 2) {
          group.todasAprobadas = false;
        }
      } else if ((estadoMaterias.get(m.id) || 0) === 2) {
        count += m.c;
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
    (targetId: string, type: 'curso' | 'examen') =>
      isRequirementSatisfied(targetId, type, estadoMaterias, plan, todasLasMaterias),
    [estadoMaterias, plan, todasLasMaterias]
  );

  const getMissingPrerequisiteDetails = useCallback(
    (m: Materia): MissingPrereqDetail[] => {
      const byId = new Map<string, MissingPrereqDetail>();

      const addGroup = (reqIds: string[] | undefined, reqType: 'curso' | 'examen') => {
        if (!reqIds) return;
        reqIds.forEach((reqId) => {
          const resolved = resolveRequirementSubjects(reqId, plan, todasLasMaterias);
          resolved.subjects.forEach((sub) => {
            const st = estadoMaterias.get(sub.id) || 0;
            const ok = reqType === 'examen' ? st === 2 : st >= 1;
            if (!ok) {
              const existing = byId.get(sub.id);
              const nextType: 'curso' | 'examen' =
                existing?.type === 'examen' || reqType === 'examen' ? 'examen' : 'curso';
              byId.set(sub.id, {
                subject: sub,
                sem: semBySubjectId.get(sub.id),
                type: nextType,
                rawStatus: st,
              });
            }
          });
        });
      };

      addGroup(m.reqExamen, 'examen');
      addGroup(m.reqCurso, 'curso');

      return Array.from(byId.values()).sort((a, b) => (a.sem || 0) - (b.sem || 0));
    },
    [plan, todasLasMaterias, estadoMaterias, semBySubjectId]
  );

  const getSubjectConnections = useCallback(
    (m: Materia): { reqs: SubjectConnectionItem[]; posts: SubjectConnectionItem[] } => {
      const reqMap = new Map<string, SubjectConnectionItem>();
      const addReqs = (reqIds: string[] | undefined, reqType: 'curso' | 'examen') => {
        if (!reqIds) return;
        reqIds.forEach((reqId) => {
          const resolved = resolveRequirementSubjects(reqId, plan, todasLasMaterias);
          resolved.subjects.forEach((sub) => {
            const existing = reqMap.get(sub.id);
            const nextType: 'curso' | 'examen' =
              existing?.type === 'examen' || reqType === 'examen' ? 'examen' : 'curso';
            reqMap.set(sub.id, {
              subject: sub,
              sem: semBySubjectId.get(sub.id),
              type: nextType,
              rawStatus: estadoMaterias.get(sub.id) || 0,
            });
          });
        });
      };
      addReqs(m.reqExamen, 'examen');
      addReqs(m.reqCurso, 'curso');

      const semOfM = semBySubjectId.get(m.id);
      const posts: SubjectConnectionItem[] = [];
      todasLasMaterias.forEach((p) => {
        if (p.id === m.id) return;
        const matchesReq = (reqIds: string[] | undefined) =>
          Boolean(
            reqIds?.some((reqId) => {
              const semReq = parseSemesterReq(reqId);
              if (semReq && semOfM) {
                return semOfM >= semReq.semStart && semOfM <= semReq.semEnd;
              }
              return reqId === m.id || (m.anualId && reqId === m.anualId);
            })
          );
        const needsEx = matchesReq(p.reqExamen);
        const needsCur = matchesReq(p.reqCurso);
        if (needsEx || needsCur) {
          posts.push({
            subject: p,
            sem: semBySubjectId.get(p.id),
            type: needsEx ? 'examen' : 'curso',
            rawStatus: estadoMaterias.get(p.id) || 0,
          });
        }
      });

      return {
        reqs: Array.from(reqMap.values()).sort((a, b) => (a.sem || 0) - (b.sem || 0)),
        posts: posts.sort((a, b) => (a.sem || 0) - (b.sem || 0)),
      };
    },
    [plan, todasLasMaterias, semBySubjectId, estadoMaterias]
  );

  const subjectHasConnections = useMemo(() => {
    const map = new Map<string, boolean>();
    todasLasMaterias.forEach((m) => {
      if ((m.reqCurso && m.reqCurso.length > 0) || (m.reqExamen && m.reqExamen.length > 0)) {
        map.set(m.id, true);
        return;
      }
      const semOfM = semBySubjectId.get(m.id);
      const unlocksAny = todasLasMaterias.some((p) => {
        if (p.id === m.id) return false;
        const allReqs = [...(p.reqCurso || []), ...(p.reqExamen || [])];
        return allReqs.some((reqId) => {
          const semReq = parseSemesterReq(reqId);
          if (semReq && semOfM) {
            return semOfM >= semReq.semStart && semOfM <= semReq.semEnd;
          }
          return reqId === m.id || (m.anualId && reqId === m.anualId);
        });
      });
      map.set(m.id, unlocksAny);
    });
    return map;
  }, [todasLasMaterias, semBySubjectId]);

  const cursadasSummary = useMemo(() => {
    let count = 0;
    let credits = 0;

    todasLasMaterias.forEach((m) => {
      if ((estadoMaterias.get(m.id) || 0) === 1) {
        count += 1;
        credits += m.c;
      }
    });

    return { count, credits };
  }, [todasLasMaterias, estadoMaterias]);

  const materiasDisponibles = useMemo(
    () =>
      todasLasMaterias.filter(
        (mat) =>
          (estadoMaterias.get(mat.id) || 0) === 0 &&
          !isSubjectBlockedToCursar(mat, estadoMaterias, plan, todasLasMaterias)
      ),
    [todasLasMaterias, estadoMaterias, plan]
  );

  const bottlenecks = useMemo(
    () => computeExamBottlenecks(plan, todasLasMaterias, estadoMaterias),
    [plan, todasLasMaterias, estadoMaterias]
  );

  const bottleneckById = useMemo(
    () => new Map(bottlenecks.map((b) => [b.materia.id, b])),
    [bottlenecks]
  );

  const handleApproveFromPrioritizer = useCallback(
    (m: Materia) => {
      const blockers = getExamApprovalBlockers(m, estadoMaterias, plan, todasLasMaterias, semBySubjectId);
      if (blockers.length > 0) return;
      const nextMap = new Map(estadoMaterias);
      nextMap.set(m.id, 2);
      setEstadoMaterias(nextMap);
    },
    [estadoMaterias, plan, todasLasMaterias, semBySubjectId]
  );

  return {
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
  };
}
