export type PlaybookType =
  | 'cutter'
  | 'hound'
  | 'leech'
  | 'lurk'
  | 'slide'
  | 'spider'
  | 'whisper';

export interface PlaybookOption {
  id: PlaybookType;
  name: string;
  description: string;
  defaultActionRatings: Partial<Record<Action, number>>;
  specialAbilities: SpecialAbility[];
  npcContacts: NPCContact[];
  xpTriggers: string[];
  baseLoad: number;
}

export interface SpecialAbility {
  id: string;
  name: string;
  description: string;
}

export interface NPCContact {
  id: string;
  name: string;
  description: string;
}

import type { Action } from './action';
