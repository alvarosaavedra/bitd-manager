export type ItemCategory = 'standard' | 'special' | 'heavy';

export interface Item {
  id: string;
  name: string;
  description: string;
  load: number;
  category: ItemCategory;
  playbookRestriction?: string;
}

export interface LoadoutOption {
  name: string;
  min: number;
  max: number;
  description: string;
}

export const LOADOUT_OPTIONS: LoadoutOption[] = [
  { name: 'Light', min: 1, max: 3, description: 'Faster, less conspicuous' },
  { name: 'Normal', min: 4, max: 5, description: 'Ready for trouble' },
  { name: 'Heavy', min: 6, max: 6, description: 'Slower, operative look' },
  {
    name: 'Encumbered',
    min: 7,
    max: 9,
    description: 'Overburdened, very slow',
  },
];
