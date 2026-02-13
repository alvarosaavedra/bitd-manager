import type {
  NPC,
  NPCCreateInput,
  NPCUpdateInput,
} from '@bitd-manager/bitd-types';
import { Storage } from './storage';

const NPC_STORAGE_KEY = 'npcs';
const npcStorage = new Storage<NPC>(NPC_STORAGE_KEY);

export function getAllNPCs(): NPC[] {
  return npcStorage.getAll();
}

export function getNPCById(id: string): NPC | undefined {
  return npcStorage.getById(id);
}

export function createNPC(input: NPCCreateInput): NPC {
  const now = new Date().toISOString();
  const npc: NPC = {
    ...input,
    id: `npc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: now,
    updatedAt: now,
  };
  npcStorage.add(npc);
  return npc;
}

export function updateNPC(
  id: string,
  updates: NPCUpdateInput
): NPC | undefined {
  return npcStorage.update(id, {
    ...updates,
    updatedAt: new Date().toISOString(),
  });
}

export function deleteNPC(id: string): boolean {
  return npcStorage.delete(id);
}

export function clearAllNPCs(): void {
  npcStorage.clear();
}

export function importNPCs(npcs: NPC[]): { imported: number; skipped: number } {
  const existing = getAllNPCs();
  const existingIds = new Set(existing.map((n) => n.id));
  let imported = 0;
  let skipped = 0;

  for (const npc of npcs) {
    if (!npc.id || existingIds.has(npc.id)) {
      skipped++;
      continue;
    }
    if (!validateNPC(npc)) {
      skipped++;
      continue;
    }
    npcStorage.add(npc);
    imported++;
  }

  return { imported, skipped };
}

function validateNPC(npc: unknown): npc is NPC {
  if (typeof npc !== 'object' || npc === null) return false;
  const n = npc as Record<string, unknown>;
  return (
    typeof n['id'] === 'string' &&
    typeof n['name'] === 'string' &&
    typeof n['playbook'] === 'string' &&
    typeof n['heritage'] === 'string' &&
    typeof n['background'] === 'string'
  );
}
