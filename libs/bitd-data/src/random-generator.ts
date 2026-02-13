import type {
  NPC,
  NPCCreateInput,
  Heritage,
  Background,
  PlaybookType,
  Vice,
  ActionRating,
  ActionRatingMap,
  NPCRelation,
} from '@bitd-manager/bitd-types';
import { HERITAGES } from './heritages';
import { BACKGROUNDS } from './backgrounds';
import { PLAYBOOKS } from './playbooks';
import { VICES } from './vices';
import { getRandomName } from './names';
import { ACTIONS } from './actions';

function randomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateId(): string {
  return `npc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function generateRandomHeritage(): Heritage {
  return randomElement(HERITAGES).id;
}

export function generateRandomBackground(): Background {
  return randomElement(BACKGROUNDS).id;
}

export function generateRandomPlaybook(): PlaybookType {
  return randomElement(PLAYBOOKS).id;
}

export function generateRandomVice(): Vice {
  return randomElement(VICES).id;
}

export function generateRandomActionRatings(
  playbookId: PlaybookType,
  _heritage: Heritage,
  _background: Background
): ActionRatingMap {
  const playbook = PLAYBOOKS.find((p) => p.id === playbookId);
  if (!playbook) {
    throw new Error(`Playbook not found: ${playbookId}`);
  }

  const ratings: ActionRatingMap = {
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
  };

  for (const [action, rating] of Object.entries(
    playbook.defaultActionRatings
  )) {
    ratings[action as keyof ActionRatingMap] = rating as ActionRating;
  }

  const totalDots = Object.values(ratings).reduce((sum, r) => sum + r, 0);
  const remainingDots = 7 - totalDots;

  const availableActions = ACTIONS.filter((a) => ratings[a.id] < 2);

  for (let i = 0; i < remainingDots && availableActions.length > 0; i++) {
    const randomIdx = Math.floor(Math.random() * availableActions.length);
    const action = availableActions[randomIdx];
    ratings[action.id] = (ratings[action.id] + 1) as ActionRating;

    if (ratings[action.id] >= 2) {
      availableActions.splice(randomIdx, 1);
    }
  }

  return ratings;
}

export function generateRandomRelations(playbookId: PlaybookType): {
  friends: NPCRelation[];
  rivals: NPCRelation[];
} {
  const playbook = PLAYBOOKS.find((p) => p.id === playbookId);
  if (!playbook || playbook.npcContacts.length < 2) {
    return { friends: [], rivals: [] };
  }

  const shuffled = [...playbook.npcContacts].sort(() => Math.random() - 0.5);
  const friendContact = shuffled[0];
  const rivalContact = shuffled[1];

  return {
    friends: [
      {
        id: `rel_${generateId()}`,
        contactId: friendContact.id,
        name: friendContact.name,
        description: friendContact.description,
        type: 'friend',
      },
    ],
    rivals: [
      {
        id: `rel_${generateId()}`,
        contactId: rivalContact.id,
        name: rivalContact.name,
        description: rivalContact.description,
        type: 'rival',
      },
    ],
  };
}

export function generateRandomLook(): string {
  const builds = [
    'slender',
    'stocky',
    'athletic',
    'heavyset',
    'lean',
    'muscular',
  ];
  const features = [
    'piercing eyes',
    'a scar across their face',
    'tattoos on their arms',
    'calloused hands',
    'a nervous twitch',
    'perfect posture',
    'a distinctive limp',
    'sharp features',
    'rough skin',
    'elegant fingers',
  ];
  const styles = [
    'dressed in dark clothing',
    'wearing fine clothes',
    'in worn but sturdy gear',
    'dressed practically',
    'in flashy street clothes',
    'wearing a long coat',
  ];

  return `${randomElement(builds)} build, ${randomElement(
    features
  )}, ${randomElement(styles)}`;
}

export function generateRandomHeritageDetail(heritage: Heritage): string {
  const details: Record<Heritage, string[]> = {
    akoros: [
      'Grew up in the Imperial City',
      'Family served a noble house',
      'Parents were merchants',
      'Raised in a military family',
    ],
    'dagger-isles': [
      'Family were fisherfolk',
      'Grew up on a sailing vessel',
      'Parents were superstitious villagers',
      'Lived through a hurricane',
    ],
    iruvia: [
      'Family were scholars',
      'Grew up near the great library',
      'Parents were mystics',
      'Descended from desert traders',
    ],
    severos: [
      'Family were hunters',
      'Grew up in a frontier town',
      'Parents were homesteaders',
      'Lived through harsh winters',
    ],
    skovlan: [
      'Family were revolutionaries',
      'Grew up during the war',
      'Parents were refugees',
      'Lost everything in the conquest',
    ],
    tycheros: [
      'Family were explorers',
      'Grew up near the void sea',
      'Parents dabbled in the arcane',
      'Has strange markings since birth',
    ],
  };

  return randomElement(details[heritage]);
}

export function generateRandomBackgroundDetail(background: Background): string {
  const details: Record<Background, string[]> = {
    academic: [
      'Studied at Charterhall University',
      'Was apprenticed to a sage',
      'Self-taught scholar',
    ],
    labor: [
      'Worked in the factories',
      'Was a dock worker',
      'Served as a miner',
    ],
    legal: [
      'Was a junior advocate',
      'Served as a clerk',
      'Worked as a mediator',
    ],
    trade: [
      'Ran a market stall',
      'Was a caravan guard',
      'Worked on a merchant ship',
    ],
    military: [
      'Served in the Imperial Army',
      'Was a city guard',
      'Fought as a mercenary',
    ],
    noble: [
      'Second child of a minor house',
      'Disinherited scion',
      'Black sheep of the family',
    ],
    underworld: [
      'Grew up on the streets',
      'Was a gang enforcer',
      'Worked for a crime boss',
    ],
  };

  return randomElement(details[background]);
}

export function generateRandomViceDetail(vice: Vice): {
  detail: string;
  purveyor: string;
} {
  const purveyorNames = [
    'The Gilded Cage',
    "Mother's Milk",
    'The Velvet Mask',
    'Old Theo',
    'The Black Lotus',
    'Sister Melina',
    'The Red Sash',
  ];

  const details: Record<Vice, string[]> = {
    faith: [
      'Seeking absolution for past sins',
      'Following forbidden rituals',
      'Honoring ancestors with strange rites',
    ],
    gambling: [
      'Compulsive card games',
      'Betting on pit fights',
      'Taking absurd risks for thrills',
    ],
    luxury: [
      'Fine wines and rare foods',
      'Expensive clothing and jewelry',
      'Lavish parties and entertainments',
    ],
    obligation: [
      'Supporting a struggling family',
      'Paying off an old debt',
      'Protecting a secret society',
    ],
    pleasure: [
      'Excess in food and drink',
      'Seeking companionship',
      'Enjoying art and theater',
    ],
    stupor: [
      'Drinking to forget',
      'Fighting pit binges',
      'Dream smoke addiction',
    ],
    weird: [
      'Experimenting with spirit essences',
      'Consorting with strange entities',
      'Studying forbidden texts',
    ],
  };

  return {
    detail: randomElement(details[vice]),
    purveyor: randomElement(purveyorNames),
  };
}

export function generateRandomNPC(): NPC {
  const heritage = generateRandomHeritage();
  const background = generateRandomBackground();
  const playbook = generateRandomPlaybook();
  const vice = generateRandomVice();
  const name = getRandomName(heritage);
  const { friends, rivals } = generateRandomRelations(playbook);
  const viceInfo = generateRandomViceDetail(vice);

  const npcInput: NPCCreateInput = {
    name: `${name.given} ${name.family}`,
    alias: '',
    look: generateRandomLook(),
    heritage,
    heritageDetail: generateRandomHeritageDetail(heritage),
    background,
    backgroundDetail: generateRandomBackgroundDetail(background),
    playbook,
    actionRatings: generateRandomActionRatings(playbook, heritage, background),
    specialAbilities: [],
    stress: 0,
    trauma: [],
    vice,
    viceDetail: viceInfo.detail,
    vicePurveyor: viceInfo.purveyor,
    friends,
    rivals,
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

  const now = new Date().toISOString();

  return {
    ...npcInput,
    id: generateId(),
    createdAt: now,
    updatedAt: now,
  };
}
