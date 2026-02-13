import * as React from 'react';
import { Link, Route, Routes } from 'react-router-dom';

const NpcCreator = React.lazy(() => import('npc-creator/Module'));
const NpcList = React.lazy(() => import('npc-list/Module'));

export function App() {
  return (
    <div className="min-h-screen bg-bitd-ink text-bitd-bone bg-smoke-gradient">
      <nav className="bg-bitd-night/80 backdrop-blur-sm border-b border-bitd-slate sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link
                to="/"
                className="text-xl font-display font-bold text-bitd-gold hover:text-bitd-amber transition-colors"
              >
                BITD Manager
              </Link>
              <div className="ml-10 flex space-x-1">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/npcs">NPCs</NavLink>
                <NavLink to="/npcs/create">Create NPC</NavLink>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <React.Suspense
        fallback={
          <div className="flex items-center justify-center h-64">
            <div className="text-bitd-ghost animate-pulse">Loading...</div>
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/npcs" element={<NpcList />} />
          <Route path="/npcs/create" element={<NpcCreator />} />
          <Route path="/npcs/edit/:id" element={<NpcCreator />} />
        </Routes>
      </React.Suspense>
    </div>
  );
}

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="px-4 py-2 rounded text-sm font-medium text-bitd-ghost hover:text-bitd-bone hover:bg-bitd-slate transition-colors"
    >
      {children}
    </Link>
  );
}

function Home() {
  return (
    <div className="max-w-4xl mx-auto py-16 px-4 text-center">
      <div className="mb-8">
        <h1 className="text-5xl font-display font-bold text-bitd-gold mb-2 drop-shadow-lg">
          Blades in the Dark
        </h1>
        <div className="h-0.5 w-32 mx-auto bg-gradient-to-r from-transparent via-bitd-blood to-transparent" />
      </div>
      <h2 className="text-2xl text-bitd-ghost mb-8 font-display">
        NPC Manager
      </h2>
      <p className="text-bitd-ash mb-10 max-w-2xl mx-auto leading-relaxed">
        Create and manage NPCs for your Blades in the Dark campaign. Generate
        random scoundrels or build detailed characters with full character
        sheets including playbooks, action ratings, stress, trauma, and more.
      </p>
      <div className="flex justify-center gap-4">
        <Link to="/npcs/create" className="btn-primary text-lg">
          Create New NPC
        </Link>
        <Link to="/npcs" className="btn-secondary text-lg">
          View NPCs
        </Link>
      </div>
    </div>
  );
}

export default App;
