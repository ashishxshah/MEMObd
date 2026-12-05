import { DEFAULT_UNIVERSE_CONTENT, type UniverseContent } from './universeData';

export interface UniverseOverrides {
  qualities?: Record<string, string>;
  creatures?: Record<string, string>;
  stars?: Record<string, string>;
  reminders?: Record<string, string>;
  letter?: Partial<UniverseContent['letter']>;
}

const STORAGE_KEY = 'memo_universe_overrides_v1';

/**
 * Merges sparse personal message overrides onto the default universe content.
 */
export function mergeUniverseOverrides(
  base: UniverseContent,
  overrides: UniverseOverrides | null | undefined,
): UniverseContent {
  if (!overrides) {
    return base;
  }

  return {
    ...base,
    qualities: base.qualities.map((q) => ({
      ...q,
      text: overrides.qualities?.[q.id] ?? q.text,
    })),
    creatures: base.creatures.map((c) => ({
      ...c,
      note: overrides.creatures?.[c.id] ?? c.note,
    })),
    stars: base.stars.map((s) => ({
      ...s,
      message: overrides.stars?.[s.id] ?? s.message,
    })),
    reminders: base.reminders.map((r) => ({
      ...r,
      text: overrides.reminders?.[r.id] ?? r.text,
    })),
    letter: {
      salutation: overrides.letter?.salutation ?? base.letter.salutation,
      body: overrides.letter?.body ?? base.letter.body,
      closing: overrides.letter?.closing ?? base.letter.closing,
      signature: overrides.letter?.signature ?? base.letter.signature,
    },
  };
}

/**
 * Extracts only the fields that differ from DEFAULT_UNIVERSE_CONTENT so shared URLs stay compact.
 */
export function extractUniverseOverrides(
  current: UniverseContent,
  base: UniverseContent = DEFAULT_UNIVERSE_CONTENT,
): UniverseOverrides {
  const overrides: UniverseOverrides = {};

  const qualities: Record<string, string> = {};
  for (const q of current.qualities) {
    const def = base.qualities.find((d) => d.id === q.id);
    if (def && q.text !== def.text) {
      qualities[q.id] = q.text;
    }
  }
  if (Object.keys(qualities).length > 0) overrides.qualities = qualities;

  const creatures: Record<string, string> = {};
  for (const c of current.creatures) {
    const def = base.creatures.find((d) => d.id === c.id);
    if (def && c.note !== def.note) {
      creatures[c.id] = c.note;
    }
  }
  if (Object.keys(creatures).length > 0) overrides.creatures = creatures;

  const stars: Record<string, string> = {};
  for (const s of current.stars) {
    const def = base.stars.find((d) => d.id === s.id);
    if (def && s.message !== def.message) {
      stars[s.id] = s.message;
    }
  }
  if (Object.keys(stars).length > 0) overrides.stars = stars;

  const reminders: Record<string, string> = {};
  for (const r of current.reminders) {
    const def = base.reminders.find((d) => d.id === r.id);
    if (def && r.text !== def.text) {
      reminders[r.id] = r.text;
    }
  }
  if (Object.keys(reminders).length > 0) overrides.reminders = reminders;

  const letter: Partial<UniverseContent['letter']> = {};
  if (current.letter.salutation !== base.letter.salutation) {
    letter.salutation = current.letter.salutation;
  }
  if (current.letter.body !== base.letter.body) {
    letter.body = current.letter.body;
  }
  if (current.letter.closing !== base.letter.closing) {
    letter.closing = current.letter.closing;
  }
  if (current.letter.signature !== base.letter.signature) {
    letter.signature = current.letter.signature;
  }
  if (Object.keys(letter).length > 0) overrides.letter = letter;

  return overrides;
}

/**
 * UTF-8 safe base64url encoder/decoder for shareable URL state.
 */
export function encodeUniverseOverrides(overrides: UniverseOverrides): string {
  const json = JSON.stringify(overrides);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

export function decodeUniverseOverrides(token: string): UniverseOverrides | null {
  if (!token || typeof token !== 'string') return null;
  try {
    const padded = token.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(token.length / 4) * 4, '=');
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return null;
    }
    return sanitizeOverrides(parsed);
  } catch {
    return null;
  }
}

function sanitizeRecord(input: unknown): Record<string, string> | undefined {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return undefined;
  const result: Record<string, string> = {};
  for (const [key, val] of Object.entries(input)) {
    if (typeof val === 'string') {
      result[key] = val;
    }
  }
  return Object.keys(result).length > 0 ? result : undefined;
}

export function sanitizeOverrides(raw: Record<string, unknown>): UniverseOverrides {
  const out: UniverseOverrides = {};
  const q = sanitizeRecord(raw.qualities);
  if (q) out.qualities = q;
  const c = sanitizeRecord(raw.creatures);
  if (c) out.creatures = c;
  const s = sanitizeRecord(raw.stars);
  if (s) out.stars = s;
  const r = sanitizeRecord(raw.reminders);
  if (r) out.reminders = r;

  if (raw.letter && typeof raw.letter === 'object' && !Array.isArray(raw.letter)) {
    const l = raw.letter as Record<string, unknown>;
    const letter: Partial<UniverseContent['letter']> = {};
    if (typeof l.salutation === 'string') letter.salutation = l.salutation;
    if (typeof l.body === 'string') letter.body = l.body;
    if (typeof l.closing === 'string') letter.closing = l.closing;
    if (typeof l.signature === 'string') letter.signature = l.signature;
    if (Object.keys(letter).length > 0) out.letter = letter;
  }

  return out;
}

export function buildShareUrl(currentUrl: string, content: UniverseContent): string {
  const url = new URL(currentUrl);
  url.searchParams.delete('autostart');
  const overrides = extractUniverseOverrides(content);
  if (Object.keys(overrides).length === 0) {
    url.searchParams.delete('u');
  } else {
    url.searchParams.set('u', encodeUniverseOverrides(overrides));
  }
  return url.toString();
}

export function loadSavedOverrides(search: string): UniverseOverrides | null {
  try {
    const params = new URLSearchParams(search);
    const sharedToken = params.get('u');
    if (sharedToken) {
      const decoded = decodeUniverseOverrides(sharedToken);
      if (decoded) return decoded;
    }
  } catch {
    // Ignore invalid URL query string
  }

  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          return sanitizeOverrides(parsed as Record<string, unknown>);
        }
      }
    } catch {
      return null;
    }
  }
  return null;
}

export function persistOverrides(content: UniverseContent): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    const overrides = extractUniverseOverrides(content);
    if (Object.keys(overrides).length === 0) {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
    }
  } catch {
    // Ignore storage quota errors
  }
}

export function getConstellationProgress(
  discoveredIds: ReadonlySet<string>,
  totalStars: number,
): { discovered: number; total: number; ratio: number } {
  const safeTotal = Math.max(0, totalStars);
  const discovered = Math.min(safeTotal, discoveredIds.size);
  return {
    discovered,
    total: safeTotal,
    ratio: safeTotal === 0 ? 0 : discovered / safeTotal,
  };
}
