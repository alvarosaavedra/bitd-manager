const { createGlobPatternsForDependencies } = require('@nx/react/tailwind');
const { join } = require('path');

module.exports = {
  content: [
    join(
      __dirname,
      '{src,pages,components,app}/**/*!(*.stories|*.spec).{ts,tsx,html}'
    ),
    ...createGlobPatternsForDependencies(__dirname),
    join(__dirname, '../npc-creator/src/**/*!(*.stories|*.spec).{ts,tsx,html}'),
    join(__dirname, '../npc-list/src/**/*!(*.stories|*.spec).{ts,tsx,html}'),
  ],
  presets: [require('../../tailwind.preset.js')],
  plugins: [],
};
