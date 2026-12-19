import { Materia, MateriaEstado, Semestre } from './types';

export interface SemesterReq {
  semStart: number;
  semEnd: number;
}

/**
 * Parsea un string de prerrequisito que haga referencia a semestres.
 * Soporta formatos como:
 * - "SEM1", "SEM_1", "SEM:1" -> Semestre 1 completo
 * - "SEM1-5", "SEM_1_A_5", "SEM1_A_5", "SEM_1_5", "SEM1..5" -> Semestres 1 a 5 completos
 */
export function parseSemesterReq(reqId: string): SemesterReq | null {
  if (!reqId) return null;
  const trimmed = reqId.trim().toUpperCase();

  const match = trimmed.match(/^SEM(?:_|\:)?(\d+)(?:(?:_?A_?|-|_|\.\.)(\d+))?$/i);
  if (!match) return null;

  const semStart = parseInt(match[1], 10);
  const semEnd = match[2] ? parseInt(match[2], 10) : semStart;

  if (isNaN(semStart) || isNaN(semEnd)) return null;

  return {
    semStart: Math.min(semStart, semEnd),
    semEnd: Math.max(semStart, semEnd),
  };
}

/**
 * Resuelve una clave de requisito (id de materia, anualId, o token de semestre)
 * devolviendo las materias asociadas.
 */
export function resolveRequirementSubjects(
  reqId: string,
  plan: Semestre[],
  todasLasMaterias: Materia[]
): { isSemester: boolean; semReq: SemesterReq | null; subjects: Materia[] } {
  const semReq = parseSemesterReq(reqId);
  if (semReq) {
    const subjects = plan
      .filter((s) => s.sem >= semReq.semStart && s.sem <= semReq.semEnd)
      .flatMap((s) => s.materias);
    return { isSemester: true, semReq, subjects };
  }

  // Verificar si es un anualId
  const anualSubjects = todasLasMaterias.filter((m) => m.anualId === reqId);
  if (anualSubjects.length > 0) {
    return { isSemester: false, semReq: null, subjects: anualSubjects };
  }

  // Id directo de materia
  const direct = todasLasMaterias.filter((m) => m.id === reqId);
  return { isSemester: false, semReq: null, subjects: direct };
}

export interface BottleneckDependent {
  materia: Materia;
  sem: number;
  reqType: 'examen' | 'curso';
  viaSemesterRule: boolean;
  targetKind: 'cursar' | 'examen';
}

export interface BottleneckBlocker {
  materia: Materia;
  sem: number;
  rawStatus: MateriaEstado;
}

export interface BottleneckItem {
  materia: Materia;
  sem: number;
  status: 'cursada' | 'disponible';
  canTakeExamNow: boolean;
  blockedExamBy: BottleneckBlocker[];
  immediateSubjects: BottleneckDependent[];
  directSubjects: BottleneckDependent[];
  cascadeSubjects: { materia: Materia; sem: number }[];
  immediateCount: number;
  directCount: number;
  cascadeCount: number;
  cascadeCredits: number;
}

export function isRequirementSatisfied(
  targetId: string,
  type: 'curso' | 'examen',
  stateMap: Map<string, MateriaEstado>,
  plan: Semestre[],
  todasLasMaterias: Materia[]
): boolean {
  const directState = stateMap.get(targetId);
  if (directState !== undefined) {
    return type === 'examen' ? directState === 2 : directState >= 1;
  }

  const res = resolveRequirementSubjects(targetId, plan, todasLasMaterias);
  if (res.subjects.length === 0) return false;

  return type === 'examen'
    ? res.subjects.every((sub) => (stateMap.get(sub.id) || 0) === 2)
    : res.subjects.every((sub) => (stateMap.get(sub.id) || 0) >= 1);
}

export function isSubjectBlockedToCursar(
  m: Materia,
  stateMap: Map<string, MateriaEstado>,
  plan: Semestre[],
  todasLasMaterias: Materia[]
): boolean {
  if ((stateMap.get(m.id) || 0) > 0) return false;
  const failEx = m.reqExamen?.some((id) => !isRequirementSatisfied(id, 'examen', stateMap, plan, todasLasMaterias));
  const failCur = m.reqCurso?.some((id) => !isRequirementSatisfied(id, 'curso', stateMap, plan, todasLasMaterias));
  return Boolean(failEx || failCur);
}

export function computeBrokenDependents(
  rawMap: Map<string, MateriaEstado>,
  targetIds: Set<string>,
  plan: Semestre[],
  allSubjects: Materia[]
): Materia[] {
  const sim = new Map(rawMap);
  targetIds.forEach((id) => sim.set(id, 0));

  const broken: Materia[] = [];
  const brokenIds = new Set<string>();
  let changed = true;
  let guard = 0;

  while (changed && guard <= allSubjects.length + 1) {
    changed = false;
    guard += 1;
    for (const m of allSubjects) {
      if (targetIds.has(m.id) || brokenIds.has(m.id)) continue;
      const st = sim.get(m.id) || 0;
      if (st === 0) continue;
      const okEx = !m.reqExamen || m.reqExamen.every((id) => isRequirementSatisfied(id, 'examen', sim, plan, allSubjects));
      const okCur = !m.reqCurso || m.reqCurso.every((id) => isRequirementSatisfied(id, 'curso', sim, plan, allSubjects));
      if (!okEx || !okCur) {
        sim.set(m.id, 0);
        brokenIds.add(m.id);
        broken.push(m);
        changed = true;
      }
    }
  }

  return broken;
}

/**
 * Bajo la regla "cursada a cursada y examen a examen", para aprobar el examen
 * de una materia (estado 1 -> 2) todas sus previas (reqExamen y reqCurso)
 * deben tener el examen aprobado (estado === 2).
 */
export function getExamApprovalBlockers(
  m: Materia,
  stateMap: Map<string, MateriaEstado>,
  plan: Semestre[],
  todasLasMaterias: Materia[],
  semById: Map<string, number>
): BottleneckBlocker[] {
  const byId = new Map<string, BottleneckBlocker>();
  const allReqs = [...(m.reqExamen || []), ...(m.reqCurso || [])];

  allReqs.forEach((reqId) => {
    const res = resolveRequirementSubjects(reqId, plan, todasLasMaterias);
    res.subjects.forEach((sub) => {
      const st = stateMap.get(sub.id) || 0;
      if (st < 2) {
        byId.set(sub.id, {
          materia: sub,
          sem: semById.get(sub.id) || 1,
          rawStatus: st,
        });
      }
    });
  });

  return Array.from(byId.values()).sort(
    (a, b) => a.sem - b.sem || a.materia.n.localeCompare(b.materia.n)
  );
}

/**
 * Calcula para cada materia Cursada (examen pendiente) o Disponible cuántas
 * asignaturas posteriores desbloquea de forma inmediata, directa y en cadena,
 * aplicando las reglas "cursada a cursada" y "examen a examen".
 */
export function computeExamBottlenecks(
  plan: Semestre[],
  todasLasMaterias: Materia[],
  estadoMaterias: Map<string, MateriaEstado>
): BottleneckItem[] {
  const semById = new Map<string, number>();
  plan.forEach((s) => s.materias.forEach((m) => semById.set(m.id, s.sem)));

  const reqResolvedCache = new Map<string, { isSemester: boolean; ids: Set<string> }>();
  const getReqResolved = (reqId: string) => {
    const cached = reqResolvedCache.get(reqId);
    if (cached) return cached;
    const res = resolveRequirementSubjects(reqId, plan, todasLasMaterias);
    const val = {
      isSemester: res.isSemester,
      ids: new Set(res.subjects.map((sub) => sub.id)),
    };
    reqResolvedCache.set(reqId, val);
    return val;
  };

  // Unapproved subjects (0 = Pendiente, 1 = Cursada con examen pendiente)
  const unapprovedSubjects = todasLasMaterias.filter((m) => (estadoMaterias.get(m.id) || 0) < 2);
  const pendingSubjects = unapprovedSubjects.filter((m) => (estadoMaterias.get(m.id) || 0) === 0);
  const cursadaSubjects = unapprovedSubjects.filter((m) => (estadoMaterias.get(m.id) || 0) === 1);

  const blockedToCursarNow = new Set<string>();
  pendingSubjects.forEach((m) => {
    if (isSubjectBlockedToCursar(m, estadoMaterias, plan, todasLasMaterias)) {
      blockedToCursarNow.add(m.id);
    }
  });

  const examBlockersCache = new Map<string, BottleneckBlocker[]>();
  unapprovedSubjects.forEach((m) => {
    examBlockersCache.set(
      m.id,
      getExamApprovalBlockers(m, estadoMaterias, plan, todasLasMaterias, semById)
    );
  });

  // Precompute unapproved downstream edges (u -> v) for transitive cascade BFS
  // Under examen-a-examen, any unapproved v requiring u (via reqExamen or reqCurso) cannot complete without u.
  const unapprovedOutEdges = new Map<string, Set<string>>();
  unapprovedSubjects.forEach((v) => {
    const reqs = [...(v.reqExamen || []), ...(v.reqCurso || [])];
    reqs.forEach((reqId) => {
      const resolved = getReqResolved(reqId);
      resolved.ids.forEach((uId) => {
        if (uId === v.id) return;
        if (!unapprovedOutEdges.has(uId)) unapprovedOutEdges.set(uId, new Set());
        unapprovedOutEdges.get(uId)!.add(v.id);
      });
    });
  });

  const subjectById = new Map(todasLasMaterias.map((m) => [m.id, m]));

  // Actionable subjects: Cursadas (1) or Disponibles (0 and not blocked to cursar)
  const candidates = todasLasMaterias.filter((m) => {
    const st = estadoMaterias.get(m.id) || 0;
    return st === 1 || (st === 0 && !blockedToCursarNow.has(m.id));
  });

  const results: BottleneckItem[] = candidates.map((m) => {
    const st = estadoMaterias.get(m.id) || 0;
    const status: 'cursada' | 'disponible' = st === 1 ? 'cursada' : 'disponible';
    const blockedExamBy = examBlockersCache.get(m.id) || [];
    const canTakeExamNow = blockedExamBy.length === 0;

    // Simulate approving m's exam (estado = 2)
    const simMap = new Map(estadoMaterias);
    simMap.set(m.id, 2);

    const immediateSubjects: BottleneckDependent[] = [];
    const directSubjects: BottleneckDependent[] = [];

    // 1. Check pending subjects (estado === 0) blocked/waiting on m
    pendingSubjects.forEach((p) => {
      if (p.id === m.id) return;

      let matchesExam = false;
      let viaSemExam = false;
      p.reqExamen?.forEach((reqId) => {
        const res = getReqResolved(reqId);
        if (res.ids.has(m.id)) {
          matchesExam = true;
          if (res.isSemester) viaSemExam = true;
        }
      });

      let matchesCurso = false;
      let viaSemCurso = false;
      if (status === 'disponible') {
        p.reqCurso?.forEach((reqId) => {
          const res = getReqResolved(reqId);
          if (res.ids.has(m.id)) {
            matchesCurso = true;
            if (res.isSemester) viaSemCurso = true;
          }
        });
      }

      if (matchesExam || matchesCurso) {
        const dep: BottleneckDependent = {
          materia: p,
          sem: semById.get(p.id) || 1,
          reqType: matchesExam ? 'examen' : 'curso',
          viaSemesterRule: matchesExam ? viaSemExam : viaSemCurso,
          targetKind: 'cursar',
        };
        directSubjects.push(dep);

        if (blockedToCursarNow.has(p.id) && !isSubjectBlockedToCursar(p, simMap, plan, todasLasMaterias)) {
          immediateSubjects.push(dep);
        }
      }
    });

    // 2. Check cursada subjects (estado === 1) whose exam is waiting on m (examen-a-examen!)
    cursadaSubjects.forEach((c) => {
      if (c.id === m.id) return;

      let matchesExam = false;
      let viaSemExam = false;
      c.reqExamen?.forEach((reqId) => {
        const res = getReqResolved(reqId);
        if (res.ids.has(m.id)) {
          matchesExam = true;
          if (res.isSemester) viaSemExam = true;
        }
      });

      let matchesCurso = false;
      let viaSemCurso = false;
      c.reqCurso?.forEach((reqId) => {
        const res = getReqResolved(reqId);
        if (res.ids.has(m.id)) {
          matchesCurso = true;
          if (res.isSemester) viaSemCurso = true;
        }
      });

      if (matchesExam || matchesCurso) {
        const dep: BottleneckDependent = {
          materia: c,
          sem: semById.get(c.id) || 1,
          reqType: matchesExam ? 'examen' : 'curso',
          viaSemesterRule: matchesExam ? viaSemExam : viaSemCurso,
          targetKind: 'examen',
        };
        directSubjects.push(dep);

        const hadBlockers = (examBlockersCache.get(c.id) || []).length > 0;
        const simBlockers = getExamApprovalBlockers(c, simMap, plan, todasLasMaterias, semById);
        if (hadBlockers && simBlockers.length === 0) {
          immediateSubjects.push(dep);
        }
      }
    });

    // Transitive BFS starting from directSubjects across all unapproved subjects
    const cascadeIds = new Set<string>();
    const queue: string[] = [];
    directSubjects.forEach((d) => {
      if (!cascadeIds.has(d.materia.id)) {
        cascadeIds.add(d.materia.id);
        queue.push(d.materia.id);
      }
    });

    let head = 0;
    while (head < queue.length) {
      const curr = queue[head++];
      const nextSet = unapprovedOutEdges.get(curr);
      if (!nextSet) continue;
      nextSet.forEach((nextId) => {
        if (nextId !== m.id && !cascadeIds.has(nextId)) {
          cascadeIds.add(nextId);
          queue.push(nextId);
        }
      });
    }

    const cascadeSubjects = Array.from(cascadeIds)
      .map((id) => ({
        materia: subjectById.get(id)!,
        sem: semById.get(id) || 1,
      }))
      .filter((x) => Boolean(x.materia))
      .sort((a, b) => a.sem - b.sem || a.materia.n.localeCompare(b.materia.n));

    const sortDeps = (a: BottleneckDependent, b: BottleneckDependent) =>
      Number(a.viaSemesterRule) - Number(b.viaSemesterRule) ||
      a.sem - b.sem ||
      a.materia.n.localeCompare(b.materia.n);

    immediateSubjects.sort(sortDeps);
    directSubjects.sort(sortDeps);

    const cascadeCredits = cascadeSubjects.reduce((acc, x) => acc + x.materia.c, 0);

    return {
      materia: m,
      sem: semById.get(m.id) || 1,
      status,
      canTakeExamNow,
      blockedExamBy,
      immediateSubjects,
      directSubjects,
      cascadeSubjects,
      immediateCount: immediateSubjects.length,
      directCount: directSubjects.length,
      cascadeCount: cascadeSubjects.length,
      cascadeCredits,
    };
  });

  // Sort:
  // 1) Ready to take exam now (canTakeExamNow) before exam-blocked subjects (e.g. Telemática blocked by Prog 3)
  // 2) Subjects with downstream impact (cascadeCount > 0) before terminal subjects with no dependents
  // 3) Earlier semester first (e.g. Semestre 4 exams like Prog 3 / Física 2 before Semestre 5 like Física 3)
  // 4) Higher immediate unlock count (pending courses or cursada exams unlocked right away)
  // 5) Higher direct dependent count
  // 6) Higher total cascade subjects & credits
  results.sort(
    (a, b) =>
      Number(b.canTakeExamNow) - Number(a.canTakeExamNow) ||
      Number(b.cascadeCount > 0) - Number(a.cascadeCount > 0) ||
      a.sem - b.sem ||
      b.immediateCount - a.immediateCount ||
      b.directCount - a.directCount ||
      b.cascadeCount - a.cascadeCount ||
      b.cascadeCredits - a.cascadeCredits ||
      a.materia.n.localeCompare(b.materia.n)
  );

  return results;
}
