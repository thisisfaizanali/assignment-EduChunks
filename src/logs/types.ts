// src/logs/types.ts

export interface SyncLogEntry {
  id: string;

  timestamp: number;

  type: string;

  sourceId: string;

  targetId: string;
}