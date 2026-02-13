import { ModuleFederationConfig } from '@nx/rspack/module-federation';

const config: ModuleFederationConfig = {
  name: 'npc-creator',

  exposes: {
    './Module': './src/remote-entry.ts',
  },
};

export default config;
