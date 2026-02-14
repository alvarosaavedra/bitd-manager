import type { Item } from '@bitd-manager/bitd-types';

export const STANDARD_ITEMS: Item[] = [
  {
    id: 'item-armor',
    name: 'Armor',
    description: 'Protective gear. 1 armor.',
    load: 1,
    category: 'standard',
  },
  {
    id: 'item-heavy-armor',
    name: 'Heavy Armor',
    description: 'Thick plating. 2 armor. -1d to movement actions.',
    load: 2,
    category: 'heavy',
  },
  {
    id: 'item-coat',
    name: 'A Fine Coat',
    description: 'Concealed armor. 1 armor. Looks like normal clothing.',
    load: 1,
    category: 'special',
  },
  {
    id: 'item-thrown-weapon',
    name: 'Throwing Knives',
    description: 'Concealable ranged weapons. Near range.',
    load: 1,
    category: 'standard',
  },
  {
    id: 'item-pistol',
    name: 'Pistol',
    description: 'Concealable firearm. Near range.',
    load: 1,
    category: 'standard',
  },
  {
    id: 'item-sword',
    name: 'Sword',
    description: 'A blade for close combat.',
    load: 1,
    category: 'standard',
  },
  {
    id: 'item-knife',
    name: 'Knife',
    description: 'Small blade. Easily concealed.',
    load: 0,
    category: 'standard',
  },
  {
    id: 'item-club',
    name: 'Club',
    description: 'A heavy bludgeoning weapon.',
    load: 1,
    category: 'standard',
  },
  {
    id: 'item-crowbar',
    name: 'Crowbar',
    description: 'Useful for prying things open.',
    load: 1,
    category: 'standard',
  },
  {
    id: 'item-lockpicks',
    name: 'Lockpicks',
    description: 'Tools for bypassing locks.',
    load: 0,
    category: 'standard',
  },
  {
    id: 'item-rope',
    name: 'Rope',
    description: '50 feet of sturdy rope.',
    load: 1,
    category: 'standard',
  },
  {
    id: 'item-lantern',
    name: 'Lantern',
    description: 'A battery-powered light source.',
    load: 1,
    category: 'standard',
  },
  {
    id: 'item-charts',
    name: 'Charts',
    description: 'Maps and navigation documents.',
    load: 1,
    category: 'standard',
  },
  {
    id: 'item-documents',
    name: 'Documents',
    description: 'Forgery papers or official permits.',
    load: 0,
    category: 'standard',
  },
  {
    id: 'item-subterfuge-supplies',
    name: 'Subterfuge Supplies',
    description: 'Makeup, disguises, and props.',
    load: 1,
    category: 'standard',
  },
  {
    id: 'item-tools',
    name: 'Tools',
    description: 'Mechanical repair kit.',
    load: 1,
    category: 'standard',
  },
  {
    id: 'item-vial-poison',
    name: 'Vial of Poison',
    description: 'A toxic substance for coating weapons.',
    load: 0,
    category: 'special',
  },
  {
    id: 'item-vial-electroplasm',
    name: 'Vial of Electroplasm',
    description: 'Refined spirit essence. Harmful to ghosts.',
    load: 0,
    category: 'special',
  },
  {
    id: 'item-travel-gear',
    name: 'Travel Gear',
    description: 'Backpack, bedroll, rations, and supplies.',
    load: 1,
    category: 'standard',
  },
  {
    id: 'item-light-clockwork',
    name: 'Light Clockwork',
    description: 'A small mechanical device. 1 use.',
    load: 0,
    category: 'special',
  },
  {
    id: 'item-musical-instrument',
    name: 'Musical Instrument',
    description: 'For performance or signaling.',
    load: 1,
    category: 'standard',
  },
  {
    id: 'item-binoculars',
    name: 'Binoculars',
    description: 'For seeing at a distance.',
    load: 1,
    category: 'standard',
  },
  {
    id: 'item-rifle',
    name: 'Rifle',
    description: 'Long-range firearm. Far range.',
    load: 2,
    category: 'heavy',
  },
  {
    id: 'item-hand-cannon',
    name: 'Hand Cannon',
    description: 'Heavy pistol. Powerful but loud. Near range.',
    load: 2,
    category: 'heavy',
  },
];

export const CUTTER_ITEMS: Item[] = [
  {
    id: 'cutter-sword-cane',
    name: 'Sword Cane',
    description: 'A concealed blade in a walking stick.',
    load: 1,
    category: 'special',
    playbookRestriction: 'cutter',
  },
  {
    id: 'cutter-heavy-sword',
    name: 'Greatsword',
    description: 'Two-handed blade. Devastating in combat.',
    load: 2,
    category: 'heavy',
    playbookRestriction: 'cutter',
  },
];

export const HOUND_ITEMS: Item[] = [
  {
    id: 'hound-rifle',
    name: 'Hunting Rifle',
    description: 'Accurate longarm. Far range. +1d on aim.',
    load: 2,
    category: 'heavy',
    playbookRestriction: 'hound',
  },
  {
    id: 'hound-hound',
    name: 'Trained Hound',
    description: 'A loyal hunting dog. Loyal and fierce.',
    load: 0,
    category: 'special',
    playbookRestriction: 'hound',
  },
];

export const LEECH_ITEMS: Item[] = [
  {
    id: 'leech-electroplasm',
    name: 'Electroplasm Vials',
    description: 'Multiple doses of refined spirit essence.',
    load: 1,
    category: 'special',
    playbookRestriction: 'leech',
  },
  {
    id: 'leech-blast-grenades',
    name: 'Blast Grenades',
    description: 'Explosive devices. 3 uses.',
    load: 1,
    category: 'special',
    playbookRestriction: 'leech',
  },
  {
    id: 'leech-medic-kit',
    name: 'Medic Kit',
    description: 'Medical supplies for healing.',
    load: 1,
    category: 'standard',
    playbookRestriction: 'leech',
  },
];

export const LURK_ITEMS: Item[] = [
  {
    id: 'lurk-silencer',
    name: 'Silencer',
    description: 'Attaches to a firearm. Silent shots.',
    load: 0,
    category: 'special',
    playbookRestriction: 'lurk',
  },
  {
    id: 'lurk-climbing-gear',
    name: 'Climbing Gear',
    description: 'Piton hammer, rope, and harness.',
    load: 1,
    category: 'standard',
    playbookRestriction: 'lurk',
  },
];

export const SLIDE_ITEMS: Item[] = [
  {
    id: 'slide-disguise-kit',
    name: 'Disguise Kit',
    description: 'Professional makeup and prosthetics.',
    load: 1,
    category: 'special',
    playbookRestriction: 'slide',
  },
  {
    id: 'slide-hidden-blade',
    name: 'Hidden Blade',
    description: 'A concealed weapon in jewelry or clothing.',
    load: 0,
    category: 'special',
    playbookRestriction: 'slide',
  },
];

export const SPIDER_ITEMS: Item[] = [
  {
    id: 'spider-hidden-pistol',
    name: 'Hidden Pistol',
    description: 'A small firearm concealed in a mechanism.',
    load: 0,
    category: 'special',
    playbookRestriction: 'spider',
  },
  {
    id: 'spider-signet-ring',
    name: 'Signet Ring',
    description: 'For forging official seals.',
    load: 0,
    category: 'special',
    playbookRestriction: 'spider',
  },
];

export const WHISPER_ITEMS: Item[] = [
  {
    id: 'whisper-ghost-key',
    name: 'Ghost Key',
    description: 'Opens any lock but alerts nearby spirits.',
    load: 0,
    category: 'special',
    playbookRestriction: 'whisper',
  },
  {
    id: 'whisper-spirit-bottle',
    name: 'Spirit Bottle',
    description: 'For capturing and containing ghosts.',
    load: 1,
    category: 'special',
    playbookRestriction: 'whisper',
  },
  {
    id: 'whisper-arc-lamp',
    name: 'Arc Lamp',
    description: 'Illuminates the area. Reveals spirits.',
    load: 1,
    category: 'special',
    playbookRestriction: 'whisper',
  },
];

export const ALL_ITEMS: Item[] = [
  ...STANDARD_ITEMS,
  ...CUTTER_ITEMS,
  ...HOUND_ITEMS,
  ...LEECH_ITEMS,
  ...LURK_ITEMS,
  ...SLIDE_ITEMS,
  ...SPIDER_ITEMS,
  ...WHISPER_ITEMS,
];

export function getItemsForPlaybook(playbookId: string): Item[] {
  const playbookItems = ALL_ITEMS.filter(
    (item) =>
      !item.playbookRestriction || item.playbookRestriction === playbookId
  );
  return playbookItems;
}

export function getItemById(id: string): Item | undefined {
  return ALL_ITEMS.find((item) => item.id === id);
}
