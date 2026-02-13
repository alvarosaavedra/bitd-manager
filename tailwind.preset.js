module.exports = {
  theme: {
    extend: {
      colors: {
        bitd: {
          ink: '#0a0a0a',
          night: '#16161a',
          shadow: '#1e1e24',
          slate: '#2a2a32',
          iron: '#4a4a54',
          ash: '#8888a0',
          ghost: '#b8b8c8',
          bone: '#e8e8f0',
          blood: '#8b1a1a',
          crimson: '#b91c1c',
          ember: '#dc2626',
          amber: '#d97706',
          gold: '#f59e0b',
          copper: '#c97332',
          rust: '#a35a2c',
          teal: '#0d9488',
          cyan: '#22d3ee',
          whisper: '#5eead4',
          poison: '#84cc16',
          violet: '#7c3aed',
        },
      },
      fontFamily: {
        display: ['Georgia', 'serif'],
        body: ['system-ui', 'sans-serif'],
      },
      boxShadow: {
        blood: '0 0 20px rgba(139, 26, 26, 0.4)',
        ghost: '0 0 20px rgba(94, 234, 212, 0.3)',
        ember: '0 0 15px rgba(217, 119, 6, 0.4)',
      },
      backgroundImage: {
        'blood-gradient': 'linear-gradient(135deg, #8b1a1a 0%, #5c0e0e 100%)',
        'night-gradient':
          'linear-gradient(180deg, #0a0a0a 0%, #1a1a1e 50%, #121214 100%)',
        'smoke-gradient':
          'radial-gradient(ellipse at top, #1a1a1e 0%, #0a0a0a 100%)',
      },
    },
  },
  plugins: [],
};
