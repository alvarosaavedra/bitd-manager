import * as React from 'react';
import { useState, useRef } from 'react';
import type { NPC } from '@bitd-manager/bitd-types';
import { PLAYBOOKS } from '@bitd-manager/bitd-data';
import { getAllNPCs, deleteNPC } from '@bitd-manager/storage';
import { downloadAllNPCs, downloadSingleNPC } from '@bitd-manager/storage';
import { importFromFile } from '@bitd-manager/storage';

interface AppProps {
  onEdit?: (npcId: string) => void;
  onCreate?: () => void;
}

export function App({ onEdit, onCreate }: AppProps) {
  const [npcs, setNpcs] = useState<NPC[]>(getAllNPCs());
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPlaybook, setFilterPlaybook] = useState<string>('');
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [importMessage, setImportMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const refreshList = () => setNpcs(getAllNPCs());

  const filteredNpcs = npcs.filter((npc) => {
    const matchesSearch =
      npc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (npc.alias && npc.alias.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesPlaybook = !filterPlaybook || npc.playbook === filterPlaybook;
    return matchesSearch && matchesPlaybook;
  });

  const handleDelete = (id: string) => {
    if (confirmDelete === id) {
      deleteNPC(id);
      setConfirmDelete(null);
      refreshList();
    } else {
      setConfirmDelete(id);
      setTimeout(() => setConfirmDelete(null), 3000);
    }
  };

  const handleExportAll = () => {
    downloadAllNPCs();
  };

  const handleExportSingle = (npc: NPC) => {
    downloadSingleNPC(npc);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const result = await importFromFile(file);
    if (result.success) {
      setImportMessage({
        type: 'success',
        text: `Imported ${result.imported} NPCs (${result.skipped} skipped)`,
      });
      refreshList();
    } else {
      setImportMessage({
        type: 'error',
        text: result.error || 'Import failed',
      });
    }

    setTimeout(() => setImportMessage(null), 5000);
    e.target.value = '';
  };

  const playbookColors: Record<string, string> = {
    cutter: 'border-bitd-ember',
    hound: 'border-bitd-poison',
    leech: 'border-bitd-cyan',
    lurk: 'border-bitd-violet',
    slide: 'border-bitd-copper',
    spider: 'border-bitd-amber',
    whisper: 'border-bitd-whisper',
  };

  return (
    <div className="min-h-screen bg-bitd-ink text-bitd-bone p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-display font-bold text-bitd-gold">
            NPC Manager
          </h1>
          <div className="space-x-2">
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleFileChange}
              className="hidden"
            />
            <button onClick={handleImportClick} className="btn-secondary">
              Import
            </button>
            <button
              onClick={handleExportAll}
              className="btn-secondary"
              disabled={npcs.length === 0}
            >
              Export All
            </button>
            {onCreate && (
              <button onClick={onCreate} className="btn-accent">
                + New NPC
              </button>
            )}
          </div>
        </div>

        {importMessage && (
          <div
            className={`mb-4 p-3 rounded border ${
              importMessage.type === 'success'
                ? 'bg-bitd-teal/20 border-bitd-teal text-bitd-whisper'
                : 'bg-bitd-blood/20 border-bitd-blood text-bitd-ember'
            }`}
          >
            {importMessage.text}
          </div>
        )}

        <div className="flex gap-4 mb-6">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search by name or alias..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field"
            />
          </div>
          <div className="w-48">
            <select
              value={filterPlaybook}
              onChange={(e) => setFilterPlaybook(e.target.value)}
              className="input-field cursor-pointer"
            >
              <option value="">All Playbooks</option>
              {PLAYBOOKS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {npcs.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-bitd-ghost mb-4">No NPCs yet</p>
            {onCreate && (
              <button onClick={onCreate} className="btn-accent">
                Create Your First NPC
              </button>
            )}
          </div>
        ) : filteredNpcs.length === 0 ? (
          <div className="text-center py-12 text-bitd-ash">
            <p className="text-xl">No NPCs match your search</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredNpcs.map((npc) => (
              <div
                key={npc.id}
                className={`card p-4 border-l-4 hover:border-bitd-gold transition-colors ${
                  playbookColors[npc.playbook] || 'border-bitd-iron'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-display font-bold text-bitd-bone">
                      {npc.name}
                    </h3>
                    {npc.alias && (
                      <p className="text-sm text-bitd-ash italic">
                        "{npc.alias}"
                      </p>
                    )}
                  </div>
                  <span className="text-xs bg-bitd-slate px-2 py-1 rounded text-bitd-ghost">
                    {PLAYBOOKS.find((p) => p.id === npc.playbook)?.name ||
                      npc.playbook}
                  </span>
                </div>

                <p className="text-sm text-bitd-ghost mb-3 line-clamp-2">
                  {npc.look}
                </p>

                <div className="flex items-center gap-2 mb-3 text-xs text-bitd-ash">
                  <span>{npc.heritage}</span>
                  <span className="text-bitd-iron">|</span>
                  <span>{npc.background}</span>
                  {npc.tier !== undefined && (
                    <>
                      <span className="text-bitd-iron">|</span>
                      <span className="text-bitd-amber">Tier {npc.tier}</span>
                    </>
                  )}
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex gap-2">
                    <button
                      onClick={() => onEdit && onEdit(npc.id)}
                      className="px-3 py-1 bg-bitd-teal/80 hover:bg-bitd-teal rounded text-sm transition-colors text-bitd-ink font-medium"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleExportSingle(npc)}
                      className="px-3 py-1 bg-bitd-slate hover:bg-bitd-iron rounded text-sm transition-colors text-bitd-ghost"
                    >
                      Export
                    </button>
                    <button
                      onClick={() => handleDelete(npc.id)}
                      className={`px-3 py-1 rounded text-sm transition-all ${
                        confirmDelete === npc.id
                          ? 'bg-bitd-ember text-bitd-bone shadow-blood'
                          : 'bg-bitd-slate text-bitd-ghost hover:bg-bitd-blood hover:text-bitd-bone'
                      }`}
                    >
                      {confirmDelete === npc.id ? 'Confirm?' : 'Delete'}
                    </button>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(9)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-2 h-2 rounded-sm ${
                          i < npc.stress ? 'bg-bitd-blood' : 'bg-bitd-iron'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 text-center text-bitd-ash text-sm">
          {npcs.length} NPC{npcs.length !== 1 ? 's' : ''} total
        </div>
      </div>
    </div>
  );
}

export default App;
