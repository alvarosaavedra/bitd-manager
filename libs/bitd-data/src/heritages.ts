import type { Heritage, HeritageOption } from '@bitd-manager/bitd-types';

export const HERITAGES: HeritageOption[] = [
  {
    id: 'akoros',
    name: 'Akoros',
    description:
      'The dominant culture of Doskvol. Imperial, cosmopolitan, industrial.',
  },
  {
    id: 'dagger-isles',
    name: 'Dagger Isles',
    description: 'Island chain to the south. Seafaring, superstitious, rural.',
  },
  {
    id: 'iruvia',
    name: 'Iruvia',
    description: 'Desert kingdom to the east. Scholarly, mystic, ancient.',
  },
  {
    id: 'severos',
    name: 'Severos',
    description: 'Northern territories. Hardy, practical, independent.',
  },
  {
    id: 'skovlan',
    name: 'Skovlan',
    description: 'Conquered island nation. Proud, resistant, war-scarred.',
  },
  {
    id: 'tycheros',
    name: 'Tycheros',
    description:
      'Strange land beyond the void sea. Mysterious, alien, eldritch.',
  },
];

export function getHeritageById(id: Heritage): HeritageOption | undefined {
  return HERITAGES.find((h) => h.id === id);
}
