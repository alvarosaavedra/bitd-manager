import type {
  PlaybookType,
  PlaybookOption,
  NPCContact,
  SpecialAbility,
} from '@bitd-manager/bitd-types';

export const CUTTER_ABILITIES: SpecialAbility[] = [
  {
    id: 'cutter-1',
    name: 'Battleborn',
    description:
      'You may expend your special armor to reduce harm from a physical threat, or to push yourself during a fight.',
  },
  {
    id: 'cutter-2',
    name: 'Brawler',
    description:
      'You can mix it up in a big melee without risk of harm from merely exchanging blows. When you fight a group, you may engage and disengage at will.',
  },
  {
    id: 'cutter-3',
    name: 'Bodyguard',
    description:
      'Choose a teammate. When you protect them from a physical threat, take +1d to your resistance roll. You may change who you are protecting during downtime.',
  },
  {
    id: 'cutter-4',
    name: 'Captain of the Deathlands Scavengers',
    description:
      'When you scavenger the Deathlands for coin, you get +1d to your idle roll. Take an extra downtime activity to scavenger for free (your choice, once per session).',
  },
  {
    id: 'cutter-5',
    name: 'Ghost Fighter',
    description:
      'Your melee attacks are effective against ghosts and other supernatural entities.',
  },
  {
    id: 'cutter-6',
    name: 'Ironhook Veterans',
    description:
      'You did time in Ironhook prison. You get +1d to resist coercion from anyone who would threaten to send you back. You get +1 status with any others who did time there.',
  },
  {
    id: 'cutter-7',
    name: 'Leadership',
    description:
      'You can command a gang of cohorts to execute a maneuver that you choose. Take +1d to Command when you lead thugs in a battle.',
  },
  {
    id: 'cutter-8',
    name: 'Maniac',
    description:
      'When you push yourself, take one of these benefits: 1 bonus stress to push again, +1d to a physical action, perform a feat of demolition.',
  },
  {
    id: 'cutter-9',
    name: 'Murderous',
    description:
      'When you use a firearm to attack, gain +1d. You may expend your special armor to add potency to your attack.',
  },
  {
    id: 'cutter-10',
    name: 'Not to Be Trifled With',
    description:
      'You have a reputation for violence. When you threaten someone, take +1d to Command.',
  },
  {
    id: 'cutter-11',
    name: 'Savage',
    description:
      'When you attack from hiding or spring a trap, take +1d. When there is mayhem, take +1d to Prowl.',
  },
  {
    id: 'cutter-12',
    name: 'Sherman',
    description:
      'When you push yourself, you may perform a feat of destruction (break open a heavy door, smash through a wall, etc.).',
  },
];

export const CUTTER_CONTACTS: NPCContact[] = [
  {
    id: 'cutter-c1',
    name: 'Ankisenc',
    description: 'Deathlands scavenger leader',
  },
  {
    id: 'cutter-c2',
    name: 'Arly',
    description: 'Brawler and former gang member',
  },
  { id: 'cutter-c3', name: 'Bazin', description: 'Prize fighter and manager' },
  { id: 'cutter-c4', name: 'Bowmore', description: 'Drug dealer and muscle' },
  { id: 'cutter-c5', name: 'Byler', description: 'Miner and laborer' },
  { id: 'cutter-c6', name: 'Clave', description: 'Mercenary and assassin' },
  { id: 'cutter-c7', name: 'Danfor', description: 'Bodyguard and hired sword' },
  { id: 'cutter-c8', name: 'Ealier', description: 'Bouncer and security' },
  {
    id: 'cutter-c9',
    name: 'Laroze',
    description: 'Blacksmith and weapon maker',
  },
  {
    id: 'cutter-c10',
    name: 'Madrine',
    description: 'Veteran soldier and tactician',
  },
  { id: 'cutter-c11', name: 'Salia', description: 'Smuggler and guard' },
  { id: 'cutter-c12', name: 'Scurlock', description: 'Unkillable duelist' },
];

export const HOUND_ABILITIES: SpecialAbility[] = [
  {
    id: 'hound-1',
    name: 'Ghost Hunter',
    description:
      'Your attacks are effective against ghosts. When you track a ghost, you get +1d to Survey.',
  },
  {
    id: 'hound-2',
    name: "Hound's Nose",
    description:
      'You may spend a dose of electroplasm to gain the ability to sense supernatural entities at close range.',
  },
  {
    id: 'hound-3',
    name: 'Inhuman Sight',
    description:
      'You can see into the spirit world. When you discern details about a ghost or spirit mask, take +1d.',
  },
  {
    id: 'hound-4',
    name: 'Master of Hounds',
    description:
      'When you push yourself, you may command your trained hound to perform a feat (track a scent, attack a foe, perform a trick).',
  },
  {
    id: 'hound-5',
    name: 'Psychic Vigilant',
    description:
      'You can attune your mind to the ghost field. You may expend your special armor to resist a supernatural effect or push yourself to discern supernatural details.',
  },
  {
    id: 'hound-6',
    name: 'Rat Whispers',
    description:
      'You know the secret ways of vermin. When you ask rats for favors, take +1d. They will not harm you.',
  },
  {
    id: 'hound-7',
    name: "Rook's Gambit",
    description:
      'When you track a target or discern details, you may spend 1 stress to flashback to a moment when you prepared for this eventuality.',
  },
  {
    id: 'hound-8',
    name: 'Sharp',
    description:
      'You may expend your special armor to boost your aim or perception. When you shoot a firearm, you may use Insight instead of Prowess.',
  },
  {
    id: 'hound-9',
    name: 'Tough as Nails',
    description:
      'You may expend your special armor to reduce harm or push yourself during physical action.',
  },
  {
    id: 'hound-10',
    name: 'Tracker',
    description:
      "When you Survey to discover a person's path, take +1d. Once you've found their trail, you may follow it without a roll.",
  },
  {
    id: 'hound-11',
    name: 'Vengeful',
    description:
      'When you act against someone who has harmed you or yours, take +1d.',
  },
  {
    id: 'hound-12',
    name: "Wolf's Teeth",
    description:
      'Your attacks are vicious. When you push yourself during a fight, you may inflect a severe harm level.',
  },
];

export const HOUND_CONTACTS: NPCContact[] = [
  { id: 'hound-c1', name: 'Aura', description: 'Spirit trafficker' },
  { id: 'hound-c2', name: 'Cairn', description: 'Deathlands scavenger' },
  { id: 'hound-c3', name: 'Celia', description: 'Spirit warder' },
  { id: 'hound-c4', name: 'Danvy', description: 'Charter street tough' },
  { id: 'hound-c5', name: 'Gills', description: 'Underworld fence' },
  { id: 'hound-c6', name: 'Hallow', description: 'Spirit sage' },
  { id: 'hound-c7', name: 'Jennah', description: 'Informant and spy' },
  { id: 'hound-c8', name: 'Kinch', description: 'Hunter and tracker' },
  { id: 'hound-c9', name: 'Melvir', description: 'Spirit dealer' },
  { id: 'hound-c10', name: 'Nokova', description: 'Ghost hunter' },
  { id: 'hound-c11', name: 'Pennypad', description: 'Street informer' },
  { id: 'hound-c12', name: 'Thistle', description: 'Underworld scout' },
];

export const LEECH_ABILITIES: SpecialAbility[] = [
  {
    id: 'leech-1',
    name: 'Alchemist',
    description:
      'You may use electroplasm as a weapon. When you throw a flask of electroplasm at a ghost, it counts as an attack with potency.',
  },
  {
    id: 'leech-2',
    name: 'Artificer',
    description:
      'You may use attune to craft mechanical devices and gadgets. When you create a device, tell the GM its function and flaws.',
  },
  {
    id: 'leech-3',
    name: 'Cyberneticist',
    description:
      'You can install and maintain cybernetic prosthetics. When you create a prosthetic, it has a function and a side-effect.',
  },
  {
    id: 'leech-4',
    name: 'Emberdeath',
    description:
      'You have a supply of strange arcane drugs. When you take one, you suffer a side effect but gain a supernatural benefit.',
  },
  {
    id: 'leech-5',
    name: 'Experimental Physik',
    description:
      'You may use your special armor to reduce consequences from an experimental treatment or gadget.',
  },
  {
    id: 'leech-6',
    name: 'Ghost Contract',
    description:
      'You have a relationship with a particular ghost. You can call upon them for help, but they will ask for something in return.',
  },
  {
    id: 'leech-7',
    name: 'Illuminator',
    description:
      'You create arc lamps and electroplasmic lights. You may flashblind opponents or reveal ghosts.',
  },
  {
    id: 'leech-8',
    name: 'Metaphysician',
    description:
      'You can analyze and harness spirit energy. When you study a ghost or spirit, take +1d.',
  },
  {
    id: 'leech-9',
    name: 'Potion Master',
    description:
      "You may spend downtime activities to craft elixirs. Each has a formula you know and a side effect you don't.",
  },
  {
    id: 'leech-10',
    name: 'Psychonaut',
    description:
      'You may project your consciousness into the ghost field. When you do, you see and hear supernatural things.',
  },
  {
    id: 'leech-11',
    name: 'Saboteur',
    description:
      'You understand the vulnerabilities of mechanical systems. When you wreck a device, you may do it silently.',
  },
  {
    id: 'leech-12',
    name: 'Venomous',
    description:
      'You know poisons and antidotes. You may use vials of poison that cause various effects.',
  },
];

export const LEECH_CONTACTS: NPCContact[] = [
  { id: 'leech-c1', name: 'Aodh', description: 'Drug dealer' },
  { id: 'leech-c2', name: 'Bero', description: 'Street doctor' },
  { id: 'leech-c3', name: 'Cariana', description: 'Apothecary' },
  { id: 'leech-c4', name: 'Dox', description: 'Laboratory assistant' },
  { id: 'leech-c5', name: 'Galen', description: 'Charter street physician' },
  { id: 'leech-c6', name: 'Grendel', description: 'Spirit trafficker' },
  { id: 'leech-c7', name: 'Harker', description: 'Medical supplier' },
  { id: 'leech-c8', name: 'Iosefka', description: 'Surgeon' },
  { id: 'leech-c9', name: 'Kether', description: 'Alchemist' },
  { id: 'leech-c10', name: 'Nikolas', description: 'Inventor' },
  { id: 'leech-c11', name: 'Silora', description: 'Spirit researcher' },
  { id: 'leech-c12', name: 'Telda', description: 'Fence for oddities' },
];

export const LURK_ABILITIES: SpecialAbility[] = [
  {
    id: 'lurk-1',
    name: 'Ambush',
    description:
      'When you attack from hiding or spring a trap, your opponents have reduced effect. If they look for you, they suffer -1d.',
  },
  {
    id: 'lurk-2',
    name: "Cat's Eyes",
    description:
      'You can see in total darkness. You can always discern details in darkness.',
  },
  {
    id: 'lurk-3',
    name: 'Daredevil',
    description:
      'When you push yourself, you may perform a feat of acrobatics. You may also use your special armor to push yourself.',
  },
  {
    id: 'lurk-4',
    name: 'Expertise',
    description:
      'Choose one action (Prowl, Finesse, or Skirmish). When you lead a group action using that action, you may use two best rolls.',
  },
  {
    id: 'lurk-5',
    name: 'Ghost Veil',
    description:
      'You may spend 2 stress to phase through a wall or door. This works on non-spirit-shielded barriers only.',
  },
  {
    id: 'lurk-6',
    name: 'Infiltrator',
    description:
      'When you pick a lock, pick a pocket, or bypass security, take +1d. You may expend your special armor to avoid consequences from alarms.',
  },
  {
    id: 'lurk-7',
    name: 'Like Looking into a Mirror',
    description:
      'When you deceive or disguise yourself, take +1d. You may use your special armor to resist suspicion.',
  },
  {
    id: 'lurk-8',
    name: 'Locksmith',
    description:
      'You can pick any mechanical lock. When you do, describe the tools and method you use.',
  },
  {
    id: 'lurk-9',
    name: 'Master of Escape',
    description:
      'When you escape from bonds, restraints, or confinement, take +1d. You can escape from almost anything.',
  },
  {
    id: 'lurk-10',
    name: 'Nimble',
    description:
      'When you make a daring athletic maneuver, you may use Prowl instead of Skirmish. When you take harm from falling, reduce the level.',
  },
  {
    id: 'lurk-11',
    name: 'Reflexes',
    description:
      'When you resist physical danger, take +1d. You may use your special armor to react before anyone else.',
  },
  {
    id: 'lurk-12',
    name: 'Shadow',
    description:
      'When you hide in shadows or darkness, no one can find you without supernatural means.',
  },
];

export const LURK_CONTACTS: NPCContact[] = [
  { id: 'lurk-c1', name: 'Amancio', description: 'Safecracker' },
  { id: 'lurk-c2', name: 'Bravura', description: 'Lock specialist' },
  { id: 'lurk-c3', name: 'Caleb', description: 'Pickpocket' },
  { id: 'lurk-c4', name: 'Constance', description: 'Security consultant' },
  { id: 'lurk-c5', name: 'Dunn', description: 'Second-story burglar' },
  { id: 'lurk-c6', name: 'Ettie', description: 'Scout and spy' },
  { id: 'lurk-c7', name: 'Falcone', description: 'Fence for stolen goods' },
  { id: 'lurk-c8', name: 'Harland', description: 'Tomb robber' },
  { id: 'lurk-c9', name: 'Kell', description: 'Cat burglar' },
  { id: 'lurk-c10', name: 'Lara', description: 'Disguise artist' },
  { id: 'lurk-c11', name: 'Selene', description: 'Assassin' },
  { id: 'lurk-c12', name: 'Vond', description: 'Underworld informer' },
];

export const SLIDE_ABILITIES: SpecialAbility[] = [
  {
    id: 'slide-1',
    name: 'A Little Something on the Side',
    description:
      'During downtime, you get +1 result level to your indulgence vice. Also, choose an extra vice.',
  },
  {
    id: 'slide-2',
    name: 'A Warm Smile',
    description:
      "You may expend your special armor to resist consequences from someone you've charmed, or to push yourself when you lie.",
  },
  {
    id: 'slide-3',
    name: 'Alias',
    description:
      'You have an established cover identity. When you act as your alias, you start with improved position with those who know the alias.',
  },
  {
    id: 'slide-4',
    name: 'Barricade of Lies',
    description:
      'When you consort or sway, you may use your special armor to reduce the severity of consequences.',
  },
  {
    id: 'slide-5',
    name: 'Cloak and Dagger',
    description:
      'When you employ spycraft or use disguises, take +1d. When you look for a hidden person or thing, take +1d.',
  },
  {
    id: 'slide-6',
    name: 'Confidence Artist',
    description:
      'When you deceive someone, take +1d. When you tell a lie to protect someone, take +1d.',
  },
  {
    id: 'slide-7',
    name: 'Easy to Read',
    description:
      "When you read a person's emotional state or motivation, take +1d. When you use their nature against them, take +1d.",
  },
  {
    id: 'slide-8',
    name: 'Forgery',
    description:
      'You can create convincing forgeries. When you forge a document, describe the precautions and risks.',
  },
  {
    id: 'slide-9',
    name: 'Ghost Echoes',
    description:
      'You can hear the thoughts of the recently dead. When you attune to a fresh corpse, you may learn their final thoughts.',
  },
  {
    id: 'slide-10',
    name: 'Like a Looking Glass',
    description:
      "You can mirror a person's mannerisms perfectly. When you imitate someone, take +1d to Sway.",
  },
  {
    id: 'slide-11',
    name: 'Mesmerism',
    description:
      'You can use hypnosis. When you spend time and gain intimacy with someone, you may give them a suggestion.',
  },
  {
    id: 'slide-12',
    name: 'Something to Hide',
    description:
      'You may use your special armor to resist interrogation or to push yourself when concealing evidence.',
  },
];

export const SLIDE_CONTACTS: NPCContact[] = [
  {
    id: 'slide-c1',
    name: 'Auntie Whispers',
    description: 'Purveyor of secrets',
  },
  { id: 'slide-c2', name: 'Beryl', description: 'Noble socialite' },
  { id: 'slide-c3', name: 'Britt', description: 'Gossip and informer' },
  { id: 'slide-c4', name: 'Cyrene', description: "Magistrate's secretary" },
  { id: 'slide-c5', name: 'Deller', description: 'Merchant and trader' },
  { id: 'slide-c6', name: 'Father Gerra', description: 'Priest and confessor' },
  { id: 'slide-c7', name: 'Grull', description: 'Bluecoat sergeant' },
  { id: 'slide-c8', name: 'Iella', description: 'Actress and performer' },
  { id: 'slide-c9', name: 'Julia', description: 'Courtier and spy' },
  { id: 'slide-c10', name: 'Kinch', description: 'Street informer' },
  { id: 'slide-c11', name: 'Morn', description: 'Gambler and card sharp' },
  { id: 'slide-c12', name: 'Teatime', description: 'Servant and observer' },
];

export const SPIDER_ABILITIES: SpecialAbility[] = [
  {
    id: 'spider-1',
    name: 'Auxiliary',
    description:
      'You have a crew of specialists on retainer. Choose one type. They cost coin or favors to employ.',
  },
  {
    id: 'spider-2',
    name: 'Broker',
    description:
      'You have contacts in many organizations. When you arrange a deal, take +1d. You may use your special armor to smooth over failed negotiations.',
  },
  {
    id: 'spider-3',
    name: 'Connected',
    description:
      'When you consort with criminals, take +1d. When you consort with high society, take +1d.',
  },
  {
    id: 'spider-4',
    name: 'Foresight',
    description:
      'You may spend 1 stress to flashback to a moment when you prepared for this eventuality.',
  },
  {
    id: 'spider-5',
    name: 'Functioning Vice',
    description:
      'You can indulge your vice without issue. When you do so during downtime, clear 2 stress.',
  },
  {
    id: 'spider-6',
    name: 'Ghost Key',
    description:
      'You have a spirit charm that can open any lock. When you use it, you gain +1d to Tinker, but it creates a ghostly echo.',
  },
  {
    id: 'spider-7',
    name: 'Mastermind',
    description:
      'When you execute a plan, take +1d to your first engagement roll. You may spend 2 stress to reveal a contingency.',
  },
  {
    id: 'spider-8',
    name: 'Puppet Master',
    description:
      "You may spend 2 stress to order a contact to do something they normally wouldn't.",
  },
  {
    id: 'spider-9',
    name: 'Secret Keeper',
    description:
      "When you discern a person's secrets or vulnerabilities, take +1d. You may use your special armor to resist interrogation.",
  },
  {
    id: 'spider-10',
    name: 'Servants',
    description:
      'You have loyal servants who do your bidding. They are not fighters but can be asked for favors.',
  },
  {
    id: 'spider-11',
    name: 'Trust in Me',
    description:
      'When you consort with a friend, take +1d. You may use your special armor to protect that friend from consequences.',
  },
  {
    id: 'spider-12',
    name: 'Walking Armory',
    description:
      'You may use your special armor to produce a hidden weapon when you need one.',
  },
];

export const SPIDER_CONTACTS: NPCContact[] = [
  { id: 'spider-c1', name: 'Alder', description: 'Bureaucrat' },
  { id: 'spider-c2', name: 'Brenna', description: 'Information broker' },
  {
    id: 'spider-c3',
    name: 'Councilor Drydock',
    description: 'City council member',
  },
  { id: 'spider-c4', name: 'Dasha', description: 'Fence' },
  { id: 'spider-c5', name: 'Eckerd', description: 'Magistrate' },
  { id: 'spider-c6', name: 'Fenn', description: 'Lawyer' },
  { id: 'spider-c7', name: 'Governor Lum', description: 'District governor' },
  {
    id: 'spider-c8',
    name: 'Inspector Helwise',
    description: 'Bluecoat detective',
  },
  { id: 'spider-c9', name: 'Jannika', description: 'Noble patron' },
  { id: 'spider-c10', name: 'Klev', description: 'Gang boss' },
  { id: 'spider-c11', name: 'Lenia', description: 'Merchant house liaison' },
  { id: 'spider-c12', name: 'Scurlock', description: 'Crime lord' },
];

export const WHISPER_ABILITIES: SpecialAbility[] = [
  {
    id: 'whisper-1',
    name: 'Attune with the Ghost Field',
    description:
      'You can see and hear into the ghost field without using attune. When you attune to the field, take +1d.',
  },
  {
    id: 'whisper-2',
    name: 'Compel',
    description:
      'You can command ghosts. When you use attune to compel a spirit, take +1d. You may use your special armor to avoid backlash.',
  },
  {
    id: 'whisper-3',
    name: 'Deathlands Attuned',
    description:
      'You can survive in the Deathlands without protective gear. You can sense the safest paths.',
  },
  {
    id: 'whisper-4',
    name: 'Ghost Speech',
    description:
      'You can speak with ghosts. When you communicate with a spirit, take +1d to attune.',
  },
  {
    id: 'whisper-5',
    name: 'Ghost Veil',
    description:
      'You may spend 2 stress to become invisible. This lasts until you make a loud noise or attack.',
  },
  {
    id: 'whisper-6',
    name: 'Occultist',
    description:
      'You have access to arcane rituals and forgotten knowledge. When you study the occult, take +1d.',
  },
  {
    id: 'whisper-7',
    name: 'Ritual',
    description:
      'You know arcane rituals. Each ritual has a cost and effect. You may use your special armor to resist ritual backlash.',
  },
  {
    id: 'whisper-8',
    name: 'Spirit Shackles',
    description:
      'You can bind ghosts into objects. When you do, the spirit must obey commands related to its nature.',
  },
  {
    id: 'whisper-9',
    name: 'Tempest',
    description:
      'You can call upon the power of storms. When you channel lightning, you may cause destruction.',
  },
  {
    id: 'whisper-10',
    name: 'The Voice Within',
    description:
      'You have a spirit companion bound to your mind. It can offer advice and knowledge.',
  },
  {
    id: 'whisper-11',
    name: 'Warding',
    description:
      'You can create spirit wards. When you ward a location, ghosts cannot enter without your permission.',
  },
  {
    id: 'whisper-12',
    name: 'Whispers',
    description:
      'You can hear the whispers of spirits. When you listen for danger, take +1d to Survey.',
  },
];

export const WHISPER_CONTACTS: NPCContact[] = [
  { id: 'whisper-c1', name: 'Alda', description: 'Spirit trafficker' },
  { id: 'whisper-c2', name: 'Barrett', description: 'Arcane collector' },
  { id: 'whisper-c3', name: 'Daria', description: 'Occult scholar' },
  { id: 'whisper-c4', name: 'Emeline', description: 'Spirit medium' },
  { id: 'whisper-c5', name: 'Farrow', description: 'Deathlands scavenger' },
  { id: 'whisper-c6', name: 'Gregor', description: 'Ritualist' },
  { id: 'whisper-c7', name: 'Hallow', description: 'Spirit warder' },
  { id: 'whisper-c8', name: 'Ilsa', description: 'Witch' },
  { id: 'whisper-c9', name: 'Jasmine', description: 'Ghost hunter' },
  { id: 'whisper-c10', name: 'Katherine', description: 'Spiritologist' },
  { id: 'whisper-c11', name: 'Lars', description: 'Tomb robber' },
  { id: 'whisper-c12', name: 'Syra', description: 'Sorceress' },
];

export const PLAYBOOKS: PlaybookOption[] = [
  {
    id: 'cutter',
    name: 'Cutter',
    description:
      'A deadly fighter and imposing presence. You solve problems with violence.',
    defaultActionRatings: { skirmish: 2, command: 1 },
    specialAbilities: CUTTER_ABILITIES,
    npcContacts: CUTTER_CONTACTS,
    xpTriggers: [
      'Address a challenge with violence or coercion',
      'Unleash your wrath',
      'Force someone to do what you want',
    ],
    baseLoad: 5,
  },
  {
    id: 'hound',
    name: 'Hound',
    description:
      'A deadly sharpshooter and tracker. You never let prey escape.',
    defaultActionRatings: { hunt: 2, survey: 1 },
    specialAbilities: HOUND_ABILITIES,
    npcContacts: HOUND_CONTACTS,
    xpTriggers: [
      'Address a challenge with tracking or violence',
      'Get your hands bloody',
      'Pursue a target relentlessly',
    ],
    baseLoad: 4,
  },
  {
    id: 'leech',
    name: 'Leech',
    description:
      'An expert in strange tech and arcane science. You create solutions.',
    defaultActionRatings: { tinker: 2, study: 1 },
    specialAbilities: LEECH_ABILITIES,
    npcContacts: LEECH_CONTACTS,
    xpTriggers: [
      'Address a challenge with technical skill or arcane knowledge',
      'Invent or craft a device',
      'Experiment with a new formula or procedure',
    ],
    baseLoad: 3,
  },
  {
    id: 'lurk',
    name: 'Lurk',
    description:
      'A silent shadow, thief, and infiltrator. You go where others cannot.',
    defaultActionRatings: { prowl: 2, finesse: 1 },
    specialAbilities: LURK_ABILITIES,
    npcContacts: LURK_CONTACTS,
    xpTriggers: [
      'Address a challenge with stealth or burglary',
      'Escape a dangerous situation',
      'Perform a daring feat of athletics or deception',
    ],
    baseLoad: 3,
  },
  {
    id: 'slide',
    name: 'Slide',
    description:
      'A manipulator and spy. You wear many faces and command secrets.',
    defaultActionRatings: { sway: 2, consort: 1 },
    specialAbilities: SLIDE_ABILITIES,
    npcContacts: SLIDE_CONTACTS,
    xpTriggers: [
      'Address a challenge with deception or influence',
      'Tell a lie to get what you want',
      'Sway someone to your side',
    ],
    baseLoad: 2,
  },
  {
    id: 'spider',
    name: 'Spider',
    description: 'A master planner and networker. Your web touches everything.',
    defaultActionRatings: { consort: 2, command: 1 },
    specialAbilities: SPIDER_ABILITIES,
    npcContacts: SPIDER_CONTACTS,
    xpTriggers: [
      'Address a challenge with leadership or planning',
      'Pull strings for your crew',
      'Establish your reputation or authority',
    ],
    baseLoad: 2,
  },
  {
    id: 'whisper',
    name: 'Whisper',
    description: 'A speaker to the dead. You command ghosts and arcane power.',
    defaultActionRatings: { attune: 2, study: 1 },
    specialAbilities: WHISPER_ABILITIES,
    npcContacts: WHISPER_CONTACTS,
    xpTriggers: [
      'Address a challenge with arcane power or knowledge',
      'Commune with a spirit',
      'Use supernatural power to solve a problem',
    ],
    baseLoad: 3,
  },
];

export function getPlaybookById(id: PlaybookType): PlaybookOption | undefined {
  return PLAYBOOKS.find((p) => p.id === id);
}
