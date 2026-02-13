import type { NPC } from '@bitd-manager/bitd-types';
import { parseJSON } from './storage';
import { importNPCs as importNPCsToStorage } from './npc-storage';

interface ImportResult {
  success: boolean;
  imported: number;
  skipped: number;
  error?: string;
}

interface ExportData {
  version: string;
  exportedAt?: string;
  npcs: NPC[];
}

export function importFromFile(file: File): Promise<ImportResult> {
  return new Promise((resolve) => {
    const reader = new FileReader();

    reader.onload = (event: ProgressEvent<FileReader>) => {
      const content = event.target?.result as string;
      const result = importFromJSON(content);
      resolve(result);
    };

    reader.onerror = () => {
      resolve({
        success: false,
        imported: 0,
        skipped: 0,
        error: 'Failed to read file',
      });
    };

    reader.readAsText(file);
  });
}

export function importFromJSON(json: string): ImportResult {
  const parsed = parseJSON<ExportData | NPC | NPC[]>(json);

  if (!parsed.success || !parsed.data) {
    return {
      success: false,
      imported: 0,
      skipped: 0,
      error: parsed.error || 'Invalid JSON',
    };
  }

  const data = parsed.data;
  let npcs: NPC[] = [];

  if (Array.isArray(data)) {
    npcs = data;
  } else if ('npcs' in data && Array.isArray(data.npcs)) {
    npcs = data.npcs;
  } else if ('id' in data && 'name' in data) {
    npcs = [data as NPC];
  } else {
    return {
      success: false,
      imported: 0,
      skipped: 0,
      error: 'Invalid NPC data format',
    };
  }

  if (npcs.length === 0) {
    return {
      success: false,
      imported: 0,
      skipped: 0,
      error: 'No NPCs found in file',
    };
  }

  const result = importNPCsToStorage(npcs);

  return {
    success: true,
    imported: result.imported,
    skipped: result.skipped,
  };
}
