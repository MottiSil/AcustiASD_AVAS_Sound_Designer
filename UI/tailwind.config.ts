import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Functional Futurism accent palette
        'asd-cyan':   '#00e5ff',
        'asd-amber':  '#ffab40',
        'asd-red':    '#ff1744',
        'asd-green':  '#69f0ae',
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config
