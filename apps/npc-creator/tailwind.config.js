const { join } = require('path');

module.exports = {
  content: [
    join(__dirname, 'src/**/*!(*.stories|*.spec).{ts,js,jsx,tsx,html}'),
  ],
  presets: [require('../../tailwind.preset.js')],
  plugins: [],
};
