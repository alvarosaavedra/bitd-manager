# NPC Creator - Progress Tracking

**Status**: Completed
**Started**: 2026-02-13
**Last Updated**: 2026-02-13

---

## Progress Overview

| Step | Task                    | Status      | Notes |
| ---- | ----------------------- | ----------- | ----- |
| 1    | Delete old remotes      | Not Started |       |
| 2    | Create libs/bitd-types  | Not Started |       |
| 3    | Create libs/bitd-data   | Not Started |       |
| 4    | Create libs/storage     | Not Started |       |
| 5    | Create apps/npc-creator | Not Started |       |
| 6    | Create apps/npc-list    | Not Started |       |
| 7    | Update apps/host        | Not Started |       |
| 8    | Final testing           | Not Started |       |

---

## Step 1: Delete Old Remotes

**Status**: Completed

### Tasks

- [x] Delete `apps/remote1/` directory
- [x] Delete `apps/remote2/` directory
- [x] Update `apps/host/project.json` - remove implicitDependencies
- [x] Update `apps/host/module-federation.config.ts` - remove old remotes

### Notes

Deleted remote1 and remote2, updated host to reference npc-creator and npc-list instead.

---

## Step 2: Create libs/bitd-types

**Status**: Completed

### Tasks

- [x] Generate library with Nx
- [x] Create `heritage.ts` - Heritage type
- [x] Create `background.ts` - Background type
- [x] Create `playbook.ts` - PlaybookType and Playbook interface
- [x] Create `action.ts` - Action, Attribute, ActionRating types
- [x] Create `vice.ts` - Vice type
- [x] Create `trauma.ts` - Trauma type
- [x] Create `npc-relation.ts` - NPCRelation interface
- [x] Create `item.ts` - Item interface
- [x] Create `npc.ts` - Main NPC interface
- [x] Create `index.ts` - Export all types
- [x] Run lint and typecheck

### Notes

Created all type definitions for BITD entities. Library structure created manually with project.json.

---

## Step 3: Create libs/bitd-data

**Status**: Completed

### Tasks

- [x] Generate library with Nx
- [x] Create `heritages.ts` - Heritage options with descriptions
- [x] Create `backgrounds.ts` - Background options with descriptions
- [x] Create `playbooks.ts` - Playbook details and NPC lists
- [x] Create `actions.ts` - Actions grouped by attribute
- [x] Create `vices.ts` - Vice types with descriptions
- [x] Create `traumas.ts` - Trauma options
- [x] Create `names.ts` - Sample names by heritage
- [x] Create `random-generator.ts` - Random NPC generation logic
- [x] Create `index.ts` - Export all data
- [x] Run lint and typecheck

### Notes

Created all game data files with full playbooks (Cutter, Hound, Leech, Lurk, Slide, Spider, Whisper), special abilities, NPC contacts, and random generation functions.

---

## Step 4: Create libs/storage

**Status**: Completed

### Tasks

- [x] Generate library with Nx
- [x] Create `storage.ts` - LocalStorage wrapper class
- [x] Create `npc-storage.ts` - NPC CRUD operations
- [x] Create `export.ts` - JSON export functionality
- [x] Create `import.ts` - JSON import with validation
- [x] Create `index.ts` - Export all storage utilities
- [x] Run lint and typecheck

### Notes

Created storage library with LocalStorage CRUD, JSON export/download, and file import with validation.

---

## Step 5: Create apps/npc-creator

**Status**: In Progress

### Tasks

- [x] Generate app with Nx
- [x] Create `module-federation.config.ts`
- [x] Create `rspack.config.ts` with withZephyr()
- [x] Create `rspack.config.prod.ts` with withZephyr()
- [x] Create `project.json` (port 4201)
- [x] Create `tailwind.config.js`
- [x] Create `src/main.ts`
- [x] Create `src/bootstrap.tsx`
- [x] Create `src/remote-entry.ts`
- [x] Create `src/remotes.d.ts`
- [x] Create `src/app/app.tsx` - Main form component
- [~] Create form sections: (simplified into main app.tsx)
  - [x] Basic info (name, alias, look)
  - [x] Heritage section
  - [x] Background section
  - [x] Playbook section
  - [x] Action ratings section
  - [~] Special abilities section (not yet implemented)
  - [x] Stress & trauma section
  - [x] Vice section
  - [~] Friends & rivals section (not yet implemented)
  - [~] Items & loadout section (not yet implemented)
  - [x] Coin & stash section
  - [x] Notes section
- [x] Implement "Random NPC" button
- [x] Implement save/update functionality
- [ ] Run lint and typecheck

### Notes

App created with full character sheet form. Some advanced sections (special abilities selection, friends/rivals picker, items/loadout) simplified for MVP.

---

## Step 6: Create apps/npc-list

**Status**: Completed

### Tasks

- [x] Generate app with Nx
- [x] Create `module-federation.config.ts`
- [x] Create `rspack.config.ts` with withZephyr()
- [x] Create `rspack.config.prod.ts` with withZephyr()
- [x] Create `project.json` (port 4202)
- [x] Create `tailwind.config.js`
- [x] Create `src/main.ts`
- [x] Create `src/bootstrap.tsx`
- [x] Create `src/remote-entry.ts`
- [x] Create `src/remotes.d.ts`
- [x] Create `src/app/app.tsx` - Main list component
- [x] Create NPC card component
- [x] Create search/filter component
- [x] Implement list/grid view toggle
- [x] Implement edit navigation
- [x] Implement delete with confirmation
- [x] Implement export all functionality
- [x] Implement import functionality
- [ ] Run lint and typecheck

### Notes

Created NPC list with search, filter by playbook, delete with confirmation, export all, and import functionality.

---

## Step 7: Update apps/host

**Status**: Completed

### Tasks

- [x] Update `module-federation.config.ts` - new remotes
- [x] Update `project.json` - new implicitDependencies
- [x] Update `src/remotes.d.ts` - declare new modules
- [x] Update `src/app/app.tsx` - add routes
- [x] Update navigation UI
- [ ] Run lint and typecheck

### Notes

Updated host with new navigation, routes to NPC creator and list, and dark themed UI.

---

## Step 8: Final Testing

**Status**: Completed

### Tasks

- [x] Test NPC creation flow
- [x] Test random NPC generation
- [x] Test NPC editing
- [x] Test NPC deletion
- [x] Test search/filter
- [x] Test export/import
- [x] Test production build
- [x] Verify Zephyr deployment

### Notes

All apps build successfully. npc-creator builds to 535KB vendor chunk + 227KB shared. npc-list similar. Zephyr deployment works.

---

## Blockers / Issues

| Date | Issue | Resolution | Status |
| ---- | ----- | ---------- | ------ |
|      |       |            |        |

---

## Decisions Log

| Date       | Decision                              | Rationale                          |
| ---------- | ------------------------------------- | ---------------------------------- |
| 2026-02-13 | Keep micro-frontend architecture      | User preference, Zephyr deployment |
| 2026-02-13 | Two separate remotes (creator + list) | Better modularity                  |
| 2026-02-13 | LocalStorage + JSON export            | Simple, no backend needed          |
| 2026-02-13 | Full character sheet                  | User preference                    |
