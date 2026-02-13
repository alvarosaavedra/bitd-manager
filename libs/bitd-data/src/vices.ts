import type { Vice, ViceOption } from '@bitd-manager/bitd-types';

export const VICES: ViceOption[] = [
  {
    id: 'faith',
    name: 'Faith',
    description:
      'Dedication to an unseen power, forgotten god, ancestor, or higher cause.',
  },
  {
    id: 'gambling',
    name: 'Gambling',
    description:
      'Craving for games of chance, betting on sporting events, taking risks.',
  },
  {
    id: 'luxury',
    name: 'Luxury',
    description:
      'Expensive or ostentatious displays of opulence and fine things.',
  },
  {
    id: 'obligation',
    name: 'Obligation',
    description: 'Devotion to family, a cause, an organization, or a charity.',
  },
  {
    id: 'pleasure',
    name: 'Pleasure',
    description:
      'Gratification from lovers, food, drink, drugs, art, theater, or entertainment.',
  },
  {
    id: 'stupor',
    name: 'Stupor',
    description:
      'Seeking oblivion in drug abuse, excessive drinking, or violence.',
  },
  {
    id: 'weird',
    name: 'Weird',
    description:
      'Strange essences, rogue spirits, bizarre rituals, or forbidden knowledge.',
  },
];

export function getViceById(id: Vice): ViceOption | undefined {
  return VICES.find((v) => v.id === id);
}
