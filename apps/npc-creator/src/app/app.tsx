import * as React from 'react';
import { useState, useEffect } from 'react';
import type {
  NPC,
  NPCCreateInput,
  ActionRating,
  Heritage,
  Background,
  PlaybookType,
  Vice,
  Trauma,
  NPCRelation,
  Item,
} from '@bitd-manager/bitd-types';
import { createEmptyNPC } from '@bitd-manager/bitd-types';
import { HERITAGES } from '@bitd-manager/bitd-data';
import { BACKGROUNDS } from '@bitd-manager/bitd-data';
import { PLAYBOOKS, getPlaybookById } from '@bitd-manager/bitd-data';
import { ATTRIBUTES, getActionsByAttribute } from '@bitd-manager/bitd-data';
import { VICES } from '@bitd-manager/bitd-data';
import { TRAUMAS } from '@bitd-manager/bitd-data';
import { generateRandomNPC } from '@bitd-manager/bitd-data';
import { getItemsForPlaybook } from '@bitd-manager/bitd-data';
import { createNPC, updateNPC, getNPCById } from '@bitd-manager/storage';

interface AppProps {
  npcId?: string;
  onSave?: (npc: NPC) => void;
}

export function App({ npcId, onSave }: AppProps) {
  const [npc, setNpc] = useState<NPCCreateInput>(createEmptyNPC());
  const [saved, setSaved] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (npcId) {
      const existing = getNPCById(npcId);
      if (existing) {
        const { id: _id, createdAt: _createdAt, ...rest } = existing;
        setNpc(rest);
        setIsEditing(true);
      }
    }
  }, [npcId]);

  const handleChange = <K extends keyof NPCCreateInput>(
    field: K,
    value: NPCCreateInput[K]
  ) => {
    setNpc((prev) => ({ ...prev, [field]: value }));
    setSaved(false);
  };

  const handleActionRatingChange = (
    action: keyof NPCCreateInput['actionRatings'],
    value: number
  ) => {
    setNpc((prev) => ({
      ...prev,
      actionRatings: {
        ...prev.actionRatings,
        [action]: Math.min(4, Math.max(0, value)) as ActionRating,
      },
    }));
    setSaved(false);
  };

  const handleTraumaToggle = (trauma: Trauma) => {
    setNpc((prev) => {
      const traumaList = prev.trauma.includes(trauma)
        ? prev.trauma.filter((t) => t !== trauma)
        : [...prev.trauma, trauma];
      return { ...prev, trauma: traumaList };
    });
    setSaved(false);
  };

  const handleAbilityToggle = (abilityId: string) => {
    setNpc((prev) => {
      const abilities = prev.specialAbilities.includes(abilityId)
        ? prev.specialAbilities.filter((a) => a !== abilityId)
        : [...prev.specialAbilities, abilityId];
      return { ...prev, specialAbilities: abilities };
    });
    setSaved(false);
  };

  const handleAddFriend = (contactId: string) => {
    const playbook = getPlaybookById(npc.playbook);
    const contact = playbook?.npcContacts.find((c) => c.id === contactId);
    if (!contact) return;

    const newRelation: NPCRelation = {
      id: `rel_${Date.now()}`,
      contactId: contact.id,
      name: contact.name,
      description: contact.description,
      type: 'friend',
    };

    setNpc((prev) => ({
      ...prev,
      friends: [...prev.friends, newRelation],
    }));
    setSaved(false);
  };

  const handleAddRival = (contactId: string) => {
    const playbook = getPlaybookById(npc.playbook);
    const contact = playbook?.npcContacts.find((c) => c.id === contactId);
    if (!contact) return;

    const newRelation: NPCRelation = {
      id: `rel_${Date.now()}`,
      contactId: contact.id,
      name: contact.name,
      description: contact.description,
      type: 'rival',
    };

    setNpc((prev) => ({
      ...prev,
      rivals: [...prev.rivals, newRelation],
    }));
    setSaved(false);
  };

  const handleRemoveFriend = (relationId: string) => {
    setNpc((prev) => ({
      ...prev,
      friends: prev.friends.filter((f) => f.id !== relationId),
    }));
    setSaved(false);
  };

  const handleRemoveRival = (relationId: string) => {
    setNpc((prev) => ({
      ...prev,
      rivals: prev.rivals.filter((r) => r.id !== relationId),
    }));
    setSaved(false);
  };

  const handleItemToggle = (item: Item) => {
    setNpc((prev) => {
      const hasItem = prev.items.some((i) => i.id === item.id);
      let newItems: Item[];
      if (hasItem) {
        newItems = prev.items.filter((i) => i.id !== item.id);
      } else {
        newItems = [...prev.items, item];
      }
      const newLoadout = newItems.reduce((sum, i) => sum + i.load, 0);
      return { ...prev, items: newItems, loadout: newLoadout };
    });
    setSaved(false);
  };

  const handleRandomNPC = () => {
    const randomNpc = generateRandomNPC();
    const {
      id: _id,
      createdAt: _createdAt,
      updatedAt: _updatedAt,
      ...input
    } = randomNpc;
    setNpc(input);
    setSaved(false);
  };

  const handleSave = () => {
    if (isEditing && npcId) {
      const updated = updateNPC(npcId, npc);
      if (updated && onSave) {
        onSave(updated);
      }
    } else {
      const created = createNPC(npc);
      if (onSave) {
        onSave(created);
      }
    }
    setSaved(true);
  };

  const totalActionDots = Object.values(npc.actionRatings).reduce(
    (sum, r) => sum + r,
    0
  );

  const currentPlaybook = getPlaybookById(npc.playbook);
  const availableItems = getItemsForPlaybook(npc.playbook);
  const availableContacts =
    currentPlaybook?.npcContacts.filter(
      (c) =>
        !npc.friends.some((f) => f.contactId === c.id) &&
        !npc.rivals.some((r) => r.contactId === c.id)
    ) || [];

  return (
    <div className="min-h-screen bg-bitd-ink text-bitd-bone p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-display font-bold text-bitd-gold">
            {isEditing ? 'Edit NPC' : 'Create NPC'}
          </h1>
          <div className="space-x-2">
            <button
              onClick={handleRandomNPC}
              className="px-4 py-2 bg-bitd-violet hover:bg-bitd-violet/80 rounded font-semibold transition-colors"
            >
              Random NPC
            </button>
            <button
              onClick={handleSave}
              className={`px-4 py-2 rounded font-semibold transition-all ${
                saved
                  ? 'bg-bitd-teal hover:bg-bitd-teal/80 shadow-ghost'
                  : 'bg-bitd-blood hover:bg-bitd-crimson shadow-blood'
              }`}
            >
              {saved ? 'Saved!' : isEditing ? 'Update' : 'Save'}
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <Section title="Basic Info">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField
                label="Name"
                value={npc.name}
                onChange={(v) => handleChange('name', v)}
                required
              />
              <InputField
                label="Alias"
                value={npc.alias || ''}
                onChange={(v) => handleChange('alias', v)}
              />
            </div>
            <TextArea
              label="Look"
              value={npc.look}
              onChange={(v) => handleChange('look', v)}
              placeholder="Physical description..."
            />
          </Section>

          <Section title="Heritage">
            <SelectField
              label="Heritage"
              value={npc.heritage}
              options={HERITAGES.map((h) => ({ value: h.id, label: h.name }))}
              onChange={(v) => handleChange('heritage', v as Heritage)}
            />
            <InputField
              label="Detail"
              value={npc.heritageDetail}
              onChange={(v) => handleChange('heritageDetail', v)}
              placeholder="Family background..."
            />
          </Section>

          <Section title="Background">
            <SelectField
              label="Background"
              value={npc.background}
              options={BACKGROUNDS.map((b) => ({ value: b.id, label: b.name }))}
              onChange={(v) => handleChange('background', v as Background)}
            />
            <InputField
              label="Detail"
              value={npc.backgroundDetail}
              onChange={(v) => handleChange('backgroundDetail', v)}
              placeholder="Previous occupation..."
            />
          </Section>

          <Section title="Playbook">
            <SelectField
              label="Playbook"
              value={npc.playbook}
              options={PLAYBOOKS.map((p) => ({ value: p.id, label: p.name }))}
              onChange={(v) => handleChange('playbook', v as PlaybookType)}
            />
            <p className="text-sm text-bitd-ghost mt-2">
              {PLAYBOOKS.find((p) => p.id === npc.playbook)?.description}
            </p>
          </Section>

          <Section title={`Action Ratings (${totalActionDots} dots)`}>
            {ATTRIBUTES.map((attr) => (
              <div key={attr.id} className="mb-4">
                <h4 className="text-lg font-display font-semibold text-bitd-copper mb-2">
                  {attr.name}
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {getActionsByAttribute(attr.id).map((action) => (
                    <div key={action.id} className="flex flex-col">
                      <label className="input-label mb-1">{action.name}</label>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() =>
                            handleActionRatingChange(
                              action.id as keyof NPCCreateInput['actionRatings'],
                              npc.actionRatings[
                                action.id as keyof NPCCreateInput['actionRatings']
                              ] - 1
                            )
                          }
                          className="w-8 h-8 bg-bitd-slate hover:bg-bitd-iron rounded transition-colors"
                        >
                          -
                        </button>
                        <span className="w-8 text-center font-bold text-bitd-bone">
                          {
                            npc.actionRatings[
                              action.id as keyof NPCCreateInput['actionRatings']
                            ]
                          }
                        </span>
                        <button
                          onClick={() =>
                            handleActionRatingChange(
                              action.id as keyof NPCCreateInput['actionRatings'],
                              npc.actionRatings[
                                action.id as keyof NPCCreateInput['actionRatings']
                              ] + 1
                            )
                          }
                          className="w-8 h-8 bg-bitd-slate hover:bg-bitd-iron rounded transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </Section>

          <Section title={`Special Abilities (${npc.specialAbilities.length})`}>
            {currentPlaybook && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {currentPlaybook.specialAbilities.map((ability) => (
                  <button
                    key={ability.id}
                    onClick={() => handleAbilityToggle(ability.id)}
                    className={`p-3 rounded text-left transition-all ${
                      npc.specialAbilities.includes(ability.id)
                        ? 'bg-bitd-violet text-bitd-bone border-2 border-bitd-violet'
                        : 'bg-bitd-slate text-bitd-ghost hover:bg-bitd-iron border-2 border-transparent'
                    }`}
                  >
                    <div className="font-semibold text-sm">{ability.name}</div>
                    <div className="text-xs mt-1 opacity-80">
                      {ability.description}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </Section>

          <Section title="Stress & Trauma">
            <div className="flex items-center space-x-4 mb-4">
              <label className="input-label">Stress:</label>
              <div className="flex space-x-1">
                {[...Array(9)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => handleChange('stress', i)}
                    className={`w-6 h-6 rounded-sm transition-all ${
                      i < npc.stress
                        ? 'bg-bitd-blood shadow-blood'
                        : 'bg-bitd-slate hover:bg-bitd-iron'
                    }`}
                  />
                ))}
              </div>
              <span className="text-lg font-bold text-bitd-ghost">
                {npc.stress}/9
              </span>
            </div>
            <div>
              <label className="input-label block mb-2">
                Trauma ({npc.trauma.length}/4):
              </label>
              <div className="flex flex-wrap gap-2">
                {TRAUMAS.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => handleTraumaToggle(t.id)}
                    className={`px-3 py-1 rounded text-sm transition-all ${
                      npc.trauma.includes(t.id)
                        ? 'bg-bitd-blood text-bitd-bone shadow-blood'
                        : 'bg-bitd-slate text-bitd-ghost hover:bg-bitd-iron'
                    }`}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            </div>
          </Section>

          <Section title="Vice">
            <SelectField
              label="Vice"
              value={npc.vice}
              options={VICES.map((v) => ({ value: v.id, label: v.name }))}
              onChange={(v) => handleChange('vice', v as Vice)}
            />
            <InputField
              label="Detail"
              value={npc.viceDetail}
              onChange={(v) => handleChange('viceDetail', v)}
              placeholder="How you indulge..."
            />
            <InputField
              label="Purveyor"
              value={npc.vicePurveyor}
              onChange={(v) => handleChange('vicePurveyor', v)}
              placeholder="Your vice dealer..."
            />
          </Section>

          <Section title="Friends & Rivals">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="text-lg font-display font-semibold text-bitd-teal mb-2">
                  Friends ({npc.friends.length})
                </h4>
                <div className="space-y-2 mb-2">
                  {npc.friends.map((friend) => (
                    <div
                      key={friend.id}
                      className="flex items-center justify-between bg-bitd-teal/20 p-2 rounded"
                    >
                      <div>
                        <span className="font-semibold">{friend.name}</span>
                        <span className="text-xs text-bitd-ghost ml-2">
                          {friend.description}
                        </span>
                      </div>
                      <button
                        onClick={() => handleRemoveFriend(friend.id)}
                        className="text-bitd-blood hover:text-bitd-ember"
                      >
                        X
                      </button>
                    </div>
                  ))}
                </div>
                {availableContacts.length > 0 && (
                  <select
                    onChange={(e) => {
                      if (e.target.value) {
                        handleAddFriend(e.target.value);
                        e.target.value = '';
                      }
                    }}
                    className="input-field cursor-pointer text-sm"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Add friend...
                    </option>
                    {availableContacts.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} - {c.description}
                      </option>
                    ))}
                  </select>
                )}
              </div>
              <div>
                <h4 className="text-lg font-display font-semibold text-bitd-ember mb-2">
                  Rivals ({npc.rivals.length})
                </h4>
                <div className="space-y-2 mb-2">
                  {npc.rivals.map((rival) => (
                    <div
                      key={rival.id}
                      className="flex items-center justify-between bg-bitd-ember/20 p-2 rounded"
                    >
                      <div>
                        <span className="font-semibold">{rival.name}</span>
                        <span className="text-xs text-bitd-ghost ml-2">
                          {rival.description}
                        </span>
                      </div>
                      <button
                        onClick={() => handleRemoveRival(rival.id)}
                        className="text-bitd-blood hover:text-bitd-ember"
                      >
                        X
                      </button>
                    </div>
                  ))}
                </div>
                {availableContacts.length > 0 && (
                  <select
                    onChange={(e) => {
                      if (e.target.value) {
                        handleAddRival(e.target.value);
                        e.target.value = '';
                      }
                    }}
                    className="input-field cursor-pointer text-sm"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Add rival...
                    </option>
                    {availableContacts.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} - {c.description}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>
          </Section>

          <Section title={`Items & Loadout (${npc.loadout} load)`}>
            <div className="mb-4">
              <span className="text-sm text-bitd-ghost">
                Base load: {currentPlaybook?.baseLoad || 3} | Current:{' '}
                {npc.loadout} |
                {npc.loadout <= 3
                  ? ' Light'
                  : npc.loadout <= 5
                  ? ' Normal'
                  : npc.loadout <= 6
                  ? ' Heavy'
                  : ' Encumbered'}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
              {availableItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleItemToggle(item)}
                  className={`p-2 rounded text-left transition-all ${
                    npc.items.some((i) => i.id === item.id)
                      ? 'bg-bitd-gold/20 border border-bitd-gold'
                      : 'bg-bitd-slate hover:bg-bitd-iron border border-transparent'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <span className="font-semibold text-sm">{item.name}</span>
                    <span className="text-xs text-bitd-ghost">
                      Load: {item.load}
                    </span>
                  </div>
                  <div className="text-xs text-bitd-ghost mt-1">
                    {item.description}
                  </div>
                  {item.playbookRestriction && (
                    <div className="text-xs text-bitd-violet mt-1">
                      {item.playbookRestriction} only
                    </div>
                  )}
                </button>
              ))}
            </div>
          </Section>

          <Section title="Coin & Stash">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="input-label">Coin:</label>
                <input
                  type="number"
                  min="0"
                  value={npc.coin}
                  onChange={(e) =>
                    handleChange('coin', parseInt(e.target.value) || 0)
                  }
                  className="input-field"
                />
              </div>
              <div>
                <label className="input-label">Stash:</label>
                <input
                  type="number"
                  min="0"
                  value={npc.stash}
                  onChange={(e) =>
                    handleChange('stash', parseInt(e.target.value) || 0)
                  }
                  className="input-field"
                />
              </div>
            </div>
          </Section>

          <Section title="Notes">
            <TextArea
              label="Notes"
              value={npc.notes}
              onChange={(v) => handleChange('notes', v)}
              placeholder="Additional notes about this character..."
              rows={4}
            />
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="card p-4">
      <h2 className="section-title">{title}</h2>
      {children}
    </div>
  );
}

function InputField({
  label,
  value,
  onChange,
  required,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="input-label">
        {label}
        {required && <span className="text-bitd-ember ml-1">*</span>}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="input-field"
      />
    </div>
  );
}

function TextArea({
  label,
  value,
  onChange,
  placeholder,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <div className="mt-4">
      <label className="input-label">{label}</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="input-field resize-none"
      />
    </div>
  );
}

function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
}) {
  return (
    <div className="mb-4">
      <label className="input-label">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="input-field cursor-pointer"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default App;
