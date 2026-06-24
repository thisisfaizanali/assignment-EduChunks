import type { SyncLogEntry } from "./types";

const logs: SyncLogEntry[] = [];

const listeners = new Set<() => void>();

export function addLog(entry: SyncLogEntry) {
  logs.unshift(entry);

  listeners.forEach((listener) => listener());
}

export function getLogs() {
  return logs;
}

export function subscribe(listener: () => void) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}