import type { Action, ActionOption, Attribute } from '@bitd-manager/bitd-types';

export const ACTIONS: ActionOption[] = [
  {
    id: 'hunt',
    name: 'Hunt',
    description: 'Track, chase, shoot, throw, attack from a distance.',
    attribute: 'insight',
  },
  {
    id: 'study',
    name: 'Study',
    description: 'Scrutinize, analyze, research, recall knowledge.',
    attribute: 'insight',
  },
  {
    id: 'survey',
    name: 'Survey',
    description: 'Observe, scout, detect, sense danger.',
    attribute: 'insight',
  },
  {
    id: 'tinker',
    name: 'Tinker',
    description: 'Craft, repair, sabotage, operate devices.',
    attribute: 'insight',
  },
  {
    id: 'finesse',
    name: 'Finesse',
    description: 'Coordinate, deceive, manipulate, trick.',
    attribute: 'prowess',
  },
  {
    id: 'prowl',
    name: 'Prowl',
    description: 'Sneak, hide, shadow, steal, pick locks.',
    attribute: 'prowess',
  },
  {
    id: 'skirmish',
    name: 'Skirmish',
    description: 'Fight, brawl, duel, melee combat.',
    attribute: 'prowess',
  },
  {
    id: 'wreck',
    name: 'Wreck',
    description: 'Destroy, smash, burst through, use brute force.',
    attribute: 'prowess',
  },
  {
    id: 'attune',
    name: 'Attune',
    description: 'Channel, sense, manipulate ghosts and arcane energy.',
    attribute: 'resolve',
  },
  {
    id: 'command',
    name: 'Command',
    description: 'Intimidate, lead, inspire, compel obedience.',
    attribute: 'resolve',
  },
  {
    id: 'consort',
    name: 'Consort',
    description: 'Socialize, network, charm, gather information.',
    attribute: 'resolve',
  },
  {
    id: 'sway',
    name: 'Sway',
    description: 'Persuade, lie, manipulate emotions, deceive.',
    attribute: 'resolve',
  },
];

export const ATTRIBUTES: {
  id: Attribute;
  name: string;
  description: string;
}[] = [
  {
    id: 'insight',
    name: 'Insight',
    description: 'Mental acuity and perception',
  },
  {
    id: 'prowess',
    name: 'Prowess',
    description: 'Physical capability and skill',
  },
  { id: 'resolve', name: 'Resolve', description: 'Willpower and social force' },
];

export function getActionById(id: Action): ActionOption | undefined {
  return ACTIONS.find((a) => a.id === id);
}

export function getActionsByAttribute(attribute: Attribute): ActionOption[] {
  return ACTIONS.filter((a) => a.attribute === attribute);
}
