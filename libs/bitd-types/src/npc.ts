import type { ActionRatingMap } from './action';
import type { Background } from './background';
import type { Heritage } from './heritage';
import type { Item } from './item';
import type { NPCRelation } from './npc-relation';
import type { PlaybookType } from './playbook';
import type { Trauma } from './trauma';
import type { Vice } from './vice';

export interface NPC {
  id: string;
  name: string;
  alias?: string;
  look: string;
  heritage: Heritage;
  heritageDetail: string;
  background: Background;
  backgroundDetail: string;
  playbook: PlaybookType;
  actionRatings: ActionRatingMap;
  specialAbilities: string[];
  stress: number;
  trauma: Trauma[];
  vice: Vice;
  viceDetail: string;
  vicePurveyor: string;
  friends: NPCRelation[];
  rivals: NPCRelation[];
  items: Item[];
  loadout: number;
  coin: number;
  stash: number;
  harm: Harm[];
  armorUses: ArmorUses;
  tier?: number;
  hold?: 'strong' | 'weak';
  factionId?: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface Harm {
  level: 'minor' | 'moderate' | 'severe' | 'fatal';
  description: string;
  healed: boolean;
}

export interface ArmorUses {
  standard: boolean;
  heavy: boolean;
  special: boolean;
}

export type NPCCreateInput = Omit<NPC, 'id' | 'createdAt' | 'updatedAt'>;
export type NPCUpdateInput = Partial<Omit<NPC, 'id' | 'createdAt'>>;

export function createEmptyNPC(): NPCCreateInput {
  return {
    name: '',
    alias: '',
    look: '',
    heritage: 'akoros',
    heritageDetail: '',
    background: 'labor',
    backgroundDetail: '',
    playbook: 'cutter',
    actionRatings: {
      hunt: 0,
      study: 0,
      survey: 0,
      tinker: 0,
      finesse: 0,
      prowl: 0,
      skirmish: 0,
      wreck: 0,
      attune: 0,
      command: 0,
      consort: 0,
      sway: 0,
    },
    specialAbilities: [],
    stress: 0,
    trauma: [],
    vice: 'pleasure',
    viceDetail: '',
    vicePurveyor: '',
    friends: [],
    rivals: [],
    items: [],
    loadout: 0,
    coin: 0,
    stash: 0,
    harm: [],
    armorUses: {
      standard: false,
      heavy: false,
      special: false,
    },
    tier: 0,
    hold: 'strong',
    factionId: '',
    notes: '',
  };
}
