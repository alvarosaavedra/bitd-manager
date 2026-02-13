import type { Trauma, TraumaOption } from '@bitd-manager/bitd-types';

export const TRAUMAS: TraumaOption[] = [
  {
    id: 'cold',
    name: 'Cold',
    description:
      'Emotionally distant, detached, unfeeling. You have trouble connecting with others.',
  },
  {
    id: 'haunted',
    name: 'Haunted',
    description:
      "Plagued by memories, ghosts, or guilt. The past won't let you go.",
  },
  {
    id: 'obsessed',
    name: 'Obsessed',
    description:
      "Fixated on a goal, person, or idea. You can't let go of your passion.",
  },
  {
    id: 'paranoid',
    name: 'Paranoid',
    description:
      'Distrustful, suspicious, expecting betrayal. Everyone is a potential enemy.',
  },
  {
    id: 'reckless',
    name: 'Reckless',
    description:
      'Impulsive, rash, heedless of danger. You act without thinking.',
  },
  {
    id: 'soft',
    name: 'Soft',
    description: 'Compassionate, sympathetic, easily moved. You care too much.',
  },
  {
    id: 'unstable',
    name: 'Unstable',
    description:
      'Erratic, volatile, unpredictable. Your moods shift without warning.',
  },
  {
    id: 'vicious',
    name: 'Vicious',
    description:
      'Cruel, brutal, sadistic. You enjoy inflicting pain and suffering.',
  },
];

export function getTraumaById(id: Trauma): TraumaOption | undefined {
  return TRAUMAS.find((t) => t.id === id);
}
