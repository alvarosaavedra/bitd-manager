const { createGlobPatternsForDependencies } = require('@nx/react/tailwind');
const { join } = require('path');

module.exports = {
  content: [
    join(__dirname, '{src,pages,components,app}/**/*.{ts,tsx,html}'),
    '!**/*.stories.{ts,tsx}',
    '!**/*.spec.{ts,tsx}',
    ...createGlobPatternsForDependencies(__dirname),
    join(__dirname, '../npc-creator/src/**/*.{ts,tsx,html}'),
    join(__dirname, '../npc-list/src/**/*.{ts,tsx,html}'),
  ],
  presets: [require('../../tailwind.preset.js')],
  plugins: [],
};
