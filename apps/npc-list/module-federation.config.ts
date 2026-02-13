import { ModuleFederationConfig } from '@nx/rspack/module-federation';

const config: ModuleFederationConfig = {
  name: 'npc-list',
  exposes: { './Module': './src/remote-entry.ts' },
};

export default config;
