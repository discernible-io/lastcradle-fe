/**
 * Single app logger (logging PI 14 — frontend).
 *
 * All console output goes through here so log detail is raised/lowered via the
 * public `REACT_APP_LOG_LEVEL` without editing business logic.
 * Levels: debug < info < warn < error; unknown/absent level → info.
 *
 * Level is read defensively (`import.meta.env?.KEY`, Node smoke / non-Vite)
 * — same pattern as utm.js — so this module stays importable outside Vite.
 * The funnel emit contract (`funnel:funnel.land` and friends) routes through
 * here too: wire shape unchanged, only the gate is centralised.
 */

const LEVELS = { debug: 10, info: 20, warn: 30, error: 40 };

function threshold() {
  try {
    const value = String(import.meta.env?.REACT_APP_LOG_LEVEL || "info").toLowerCase();
    return LEVELS[value] ?? LEVELS.info;
  } catch {
    return LEVELS.info;
  }
}

function emit(consoleMethod, level, args) {
  if (LEVELS[level] < threshold()) return;
  consoleMethod(...args);
}

export const logger = {
  debug: (...args) => emit(console.debug.bind(console), "debug", args),
  info: (...args) => emit(console.info.bind(console), "info", args),
  warn: (...args) => emit(console.warn.bind(console), "warn", args),
  error: (...args) => emit(console.error.bind(console), "error", args),
};

export default logger;
