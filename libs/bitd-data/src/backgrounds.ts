import type { Background, BackgroundOption } from '@bitd-manager/bitd-types';

export const BACKGROUNDS: BackgroundOption[] = [
  {
    id: 'academic',
    name: 'Academic',
    description:
      'Scholar, student, sage, professor. You studied at a university or under a mentor.',
  },
  {
    id: 'labor',
    name: 'Labor',
    description:
      'Worker, crafter, miner, hunter. You worked with your hands for a living.',
  },
  {
    id: 'legal',
    name: 'Legal',
    description:
      'Advocate, bureaucrat, constable, judge. You worked within the system.',
  },
  {
    id: 'trade',
    name: 'Trade',
    description:
      'Merchant, shopkeep, sailor, transporter. You bought and sold goods.',
  },
  {
    id: 'military',
    name: 'Military',
    description:
      'Soldier, officer, mercenary, guard. You served in armed forces.',
  },
  {
    id: 'noble',
    name: 'Noble',
    description:
      'Aristocrat, gentry, scion. You were born into wealth and privilege.',
  },
  {
    id: 'underworld',
    name: 'Underworld',
    description:
      'Criminal, street rat, gang member. You grew up outside the law.',
  },
];

export function getBackgroundById(
  id: Background
): BackgroundOption | undefined {
  return BACKGROUNDS.find((b) => b.id === id);
}
