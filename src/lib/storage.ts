import { CustomOptativa, MateriaEstado } from '../types';

export function generateSecureSessionId(): string {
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

export function parseSavedNotes(raw: string | null): Record<number, string> {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

export function sanitizeCustomOptativas(input: unknown): Record<string, CustomOptativa> {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return {};
  const result: Record<string, CustomOptativa> = {};
  Object.entries(input as Record<string, unknown>).forEach(([key, val]) => {
    if (!val || typeof val !== 'object' || Array.isArray(val)) return;
    const obj = val as Record<string, unknown>;
    const clean: CustomOptativa = {};
    if (typeof obj.n === 'string' && obj.n.trim()) {
      clean.n = obj.n.trim().slice(0, 100);
    }
    if (typeof obj.c === 'number' && Number.isFinite(obj.c) && obj.c >= 0 && obj.c <= 40) {
      clean.c = Math.round(obj.c);
    }
    if (clean.n !== undefined || clean.c !== undefined) {
      result[key] = clean;
    }
  });
  return result;
}

export function parseSavedCustomOptativas(raw: string | null): Record<string, CustomOptativa> {
  if (!raw) return {};
  try {
    return sanitizeCustomOptativas(JSON.parse(raw));
  } catch {
    return {};
  }
}

export function encodeSharePayload(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return btoa(bin);
}

export function decodeSharePayload(b64: string): string {
  const bin = atob(b64);
  const bytes = Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function sanitizeEstadoEntries(input: unknown): [string, MateriaEstado][] {
  if (!Array.isArray(input)) return [];
  const clean: [string, MateriaEstado][] = [];
  input.forEach((entry) => {
    if (!Array.isArray(entry) || entry.length < 2) return;
    const [id, st] = entry;
    if (typeof id === 'string' && id.trim() && (st === 1 || st === 2)) {
      clean.push([id, st]);
    }
  });
  return clean;
}

export function parseSavedProgress(raw: string | null): Map<string, MateriaEstado> {
  if (!raw) return new Map();
  try {
    return new Map(sanitizeEstadoEntries(JSON.parse(raw)));
  } catch {
    return new Map();
  }
}

export function copyTextToClipboard(text: string, onSuccess: () => void) {
  const fallbackCopy = () => {
    const el = document.createElement('textarea');
    el.value = text;
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    onSuccess();
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(onSuccess).catch(fallbackCopy);
  } else {
    fallbackCopy();
  }
}

export interface CareerBackupPayload {
  version: 1;
  exportedAt: string;
  career: string;
  estados: [string, MateriaEstado][];
  notasSemestres: Record<number, string>;
  customOptativas: Record<string, CustomOptativa>;
}

export function sanitizeNotesMap(input: unknown): Record<number, string> {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return {};
  const result: Record<number, string> = {};
  Object.entries(input as Record<string, unknown>).forEach(([key, val]) => {
    const semNum = Number(key);
    if (Number.isInteger(semNum) && semNum > 0 && typeof val === 'string' && val.trim()) {
      result[semNum] = val.trim().slice(0, 2000);
    }
  });
  return result;
}

export function downloadJsonBackup(payload: CareerBackupPayload): void {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const dateStamp = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.download = `respaldo_malla_utec_${payload.career}_${dateStamp}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function parseBackupJson(raw: string, validCareers: Set<string>): CareerBackupPayload {
  const parsed = JSON.parse(raw) as unknown;
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('El archivo no tiene un formato JSON válido.');
  }
  const obj = parsed as Record<string, unknown>;
  const career = typeof obj.career === 'string' ? obj.career.trim() : '';
  if (!career || !validCareers.has(career)) {
    throw new Error('La carrera del respaldo no coincide con un plan disponible.');
  }
  return {
    version: 1,
    exportedAt: typeof obj.exportedAt === 'string' ? obj.exportedAt : new Date().toISOString(),
    career,
    estados: sanitizeEstadoEntries(obj.estados),
    notasSemestres: sanitizeNotesMap(obj.notasSemestres),
    customOptativas: sanitizeCustomOptativas(obj.customOptativas),
  };
}
