/* Shapes of the saved data, for VS Code autocomplete and hover only. The build ignores this folder.
   The main data is stored on the phone in localStorage (LS_KEY, "visitdead-data"); photos are stored separately in
   IndexedDB ("visitdead-photos"), keyed "h:<loved id>" for a headstone and "v:<id>" for a visit photo. */

/** Someone the user prays for, and where they rest. */
interface LovedOne {
  id: string;
  name: string;
  /** for the prayers' him / her ("m" or "f") */
  sex: 'm' | 'f';
  /** Father, Mother, Grandmother, … (Father and Mother add the prayer for deceased parents) */
  relation: string;
  /** "YYYY-MM-DD", or "" when not known */
  born: string;
  died: string;
  cemetery: string;
  /** section, row or plot, as typed */
  plot: string;
  /** notes about the grave (shared with family when sharing loved ones) */
  notes: string;
  /** the exact grave, when pinned (decimal degrees) */
  lat?: number;
  lng?: number;
  /** GPS precision when pinned, in metres (0 when set by hand) */
  acc?: number;
  pinnedAt?: string;
  /** true when a headstone photo is stored under "h:<id>" */
  photo: boolean;
  /** When the headstone photo was added (ISO time; from v20), for the "not in a backup yet" count. */
  photoAt?: string;
  createdAt: string;
}

/** A photo kept with a visit. Its bytes are in IndexedDB under k. */
interface VisitPhoto {
  k: string;
  /** when it was added (ISO time) */
  at: string;
}

/** A grave visit, or prayers said from home. */
interface Visit {
  id: string;
  /** when (ISO time) */
  at: string;
  /** the day it counts for, "YYYY-MM-DD" on the phone's clock */
  day: string;
  /** the loved ones it was for; empty = all the faithful departed */
  ids: string[];
  kind: 'visit' | 'prayer';
  /** "app" = finished in the prayer sheet, "mark" = marked with Mark a visit */
  src: 'app' | 'mark';
  lang: 'en' | 'la';
  photos: VisitPhoto[];
  note: string;
}

interface Reflection {
  text: string;
  updatedAt: string;
}

/** Everything saved under LS_KEY. */
interface AppState {
  v: number;
  loved: LovedOne[];
  visits: Visit[];
  /** by day, "YYYY-MM-DD" */
  reflections: Record<string, Reflection>;
  /** achievement id → when it was earned (ISO time) */
  badges: Record<string, string>;
  /** Date.now() of the last save */
  updatedAt: number;
}
