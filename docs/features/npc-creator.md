# NPC Creator - Feature Plan

## Overview

A full character sheet NPC creator for Blades in the Dark, with random generation support.

## Architecture

```
apps/
├── host/              # Shell (update: new remotes, remove old ones)
├── npc-creator/       # NPC creation/editing (new)
└── npc-list/          # NPC browser/manager (new)

libs/
├── bitd-types/        # TypeScript interfaces (new)
├── bitd-data/         # Game data (new)
└── storage/           # LocalStorage + JSON export (new)
```

## Data Model

### NPC Interface (Full Character Sheet)

```typescript
interface NPC {
  id: string;
  name: string;
  alias?: string;
  look: string;
  heritage: Heritage;
  heritageDetail: string;
  background: Background;
  backgroundDetail: string;
  playbook: PlaybookType;
  actionRatings: Record<Action, number>;
  specialAbilities: string[];
  stress: number;
  trauma: Trauma[];
  vice: Vice;
  viceDetail: string;
  vicePurveyor: string;
  friends: NPCRelation[];
  rivals: NPCRelation[];
  items: Item[];
  loadout: number;
  coin: number;
  stash: number;
  tier?: number;
  hold?: 'strong' | 'weak';
  factionId?: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}
```

### Supporting Types

```typescript
type Heritage = 'akoros' | 'dagger-isles' | 'iruvia' | 'severos' | 'skovlan' | 'tycheros';
type Background = 'academic' | 'labor' | 'legal' | 'trade' | 'military' | 'noble' | 'underworld';
type PlaybookType = 'cutter' | 'hound' | 'leech' | 'lurk' | 'slide' | 'spider' | 'whisper';
type Vice = 'faith' | 'gambling' | 'luxury' | 'obligation' | 'pleasure' | 'stupor' | 'weird';
type Trauma = 'cold' | 'haunted' | 'obsessed' | 'paranoid' | 'reckless' | 'soft' | 'unstable' | 'vicious';
type Attribute = 'insight' | 'prowess' | 'resolve';
type Action = 'hunt' | 'study' | 'survey' | 'tinker' | 'finesse' | 'prowl' | 'skirmish' | 'wreck' | 'attune' | 'command' | 'consort' | 'sway';
```

## Implementation Steps

### Step 1: Delete Old Remotes

- Remove `apps/remote1/` directory
- Remove `apps/remote2/` directory
- Update `apps/host/project.json` - remove implicitDependencies
- Update `apps/host/module-federation.config.ts` - remove old remotes

### Step 2: Create libs/bitd-types

Shared TypeScript interfaces:

- `NPC` interface
- `Playbook`, `Heritage`, `Background`, `Vice` types
- `Action`, `ActionRating`, `Attribute` types
- `Trauma`, `NPCRelation`, `Item` interfaces
- `FactionStatus` interface

### Step 3: Create libs/bitd-data

Static game data:

- Playbooks list with details (Cutter, Hound, Leech, Lurk, Slide, Spider, Whisper)
- Heritage options with descriptions
- Background options with descriptions
- Actions grouped by attribute (3 attributes x 4 actions = 12)
- Vice types with descriptions
- Trauma options
- Sample names by heritage
- NPC lists per playbook (for friends/rivals)
- Random generation helpers

### Step 4: Create libs/storage

- LocalStorage CRUD operations for NPCs
- JSON export (single/all NPCs)
- JSON import with validation
- Storage key management

### Step 5: Create apps/npc-creator

Files:

- `rspack.config.ts` (with `withZephyr()`)
- `rspack.config.prod.ts` (with `withZephyr()`)
- `module-federation.config.ts` (exposes `./Module`)
- `project.json` (port 4201)
- `src/remote-entry.ts`
- `src/bootstrap.tsx`
- `src/main.ts`
- `src/app/app.tsx` (main form component)
- `src/remotes.d.ts`
- `tailwind.config.js`

Features:

- Full character sheet form
- "Random NPC" button with proper rules:
  - 7 action dots, max 2 per action initially
  - Random heritage + detail suggestion
  - Random background + detail suggestion
  - Random playbook
  - Random vice + purveyor
  - Random friends/rivals from playbook's NPC list
  - Random "look" description

### Step 6: Create apps/npc-list

Files:

- Same structure as npc-creator (port 4202)
- `src/app/app.tsx` (list/grid view)

Features:

- Display all NPCs in grid/list view
- Search by name, alias
- Filter by playbook, tier, heritage
- Edit (navigates to npc-creator with NPC ID)
- Delete with confirmation
- Export All JSON
- Import JSON

### Step 7: Update apps/host

- Update `module-federation.config.ts`: `remotes: ['npc-creator', 'npc-list']`
- Update `project.json`: `implicitDependencies: ['npc-creator', 'npc-list']`
- Update `src/remotes.d.ts`: declare new modules
- Update `src/app/app.tsx`: routes to new remotes
- Update navigation UI

## Deployment

Each app includes `withZephyr()` in both rspack configs.
Build: `pnpm build` (Zephyr handles deployment)

## Ports

| App         | Port |
| ----------- | ---- |
| host        | 4200 |
| npc-creator | 4201 |
| npc-list    | 4202 |

## Random Generation Rules

### Action Dots Distribution

- Base: 3 dots from playbook
- Add: 4 more dots (total 7)
- Constraints:
  - Max 2 per action at creation
  - 1 dot from heritage
  - 1 dot from background
  - 2 dots free choice

### NPC Relationships

- Select 1 friend from playbook's NPC list
- Select 1 rival from playbook's NPC list
- Mark relationships with appropriate indicators

## Future Enhancements (Out of Scope)

- Faction management
- Crew management
- Score tracking
- Downtime activities
- Cloud sync
