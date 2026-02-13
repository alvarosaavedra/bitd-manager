import type { NPC } from '@bitd-manager/bitd-types';
import { exportToJSON, downloadJSON } from './storage';
import { getAllNPCs } from './npc-storage';

const EXPORT_VERSION = '1.0.0';

interface ExportData {
  version: string;
  exportedAt: string;
  npcs: NPC[];
}

export function exportAllNPCs(): string {
  const npcs = getAllNPCs();
  const data: ExportData = {
    version: EXPORT_VERSION,
    exportedAt: new Date().toISOString(),
    npcs,
  };
  return exportToJSON(data);
}

export function exportSingleNPC(npc: NPC): string {
  return exportToJSON(npc);
}

export function downloadAllNPCs(): void {
  const json = exportAllNPCs();
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  downloadJSON(json, `bitd-npcs-${timestamp}.json`);
}

export function downloadSingleNPC(npc: NPC): void {
  const json = exportSingleNPC(npc);
  const filename = `bitd-npc-${npc.name
    .replace(/\s+/g, '-')
    .toLowerCase()}.json`;
  downloadJSON(json, filename);
}
