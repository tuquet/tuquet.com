import {
  createLocalFontProcessor,
} from '@unocss/preset-web-fonts/local'
import {
  defineConfig,
  presetAttributify,
  presetIcons,
  presetWebFonts,
  presetWind3,
  transformerDirectives,
} from 'unocss'

export default defineConfig({
  content: {
    pipeline: {
      include: [
        /\.(vue|svelte|[jt]sx|mdx?|astro|elm|php|phtml|html)($|\?)/,
        'src/components/ui/**/*.ts',
      ],
    },
  },
  theme: {
    colors: {
      border: 'hsl(var(--border))',
      input: 'hsl(var(--input))',
      ring: 'hsl(var(--ring))',
      background: 'hsl(var(--background))',
      foreground: 'hsl(var(--foreground))',
      primary: {
        DEFAULT: 'hsl(var(--primary))',
        foreground: 'hsl(var(--primary-foreground))',
      },
      secondary: {
        DEFAULT: 'hsl(var(--secondary))',
        foreground: 'hsl(var(--secondary-foreground))',
      },
      destructive: {
        DEFAULT: 'hsl(var(--destructive))',
        foreground: 'hsl(var(--destructive-foreground))',
      },
      muted: {
        DEFAULT: 'hsl(var(--muted))',
        foreground: 'hsl(var(--muted-foreground))',
      },
      accent: {
        DEFAULT: 'hsl(var(--accent))',
        foreground: 'hsl(var(--accent-foreground))',
      },
      popover: {
        DEFAULT: 'hsl(var(--popover))',
        foreground: 'hsl(var(--popover-foreground))',
      },
      card: {
        DEFAULT: 'hsl(var(--card))',
        foreground: 'hsl(var(--card-foreground))',
      },
    },
    borderRadius: {
      xl: 'calc(var(--radius) + 4px)',
      lg: 'var(--radius)',
      md: 'calc(var(--radius) - 2px)',
      sm: 'calc(var(--radius) - 4px)',
    },
    boxShadow: {
      'xs': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
      '2xs': '0 1px rgb(0 0 0 / 0.05)',
    },
    ringWidth: {
      3: '3px',
    },
  },
  shortcuts: [
    {
      'bg-base': 'bg-white dark:bg-black',
      'color-base': 'text-black dark:text-white',
      'border-base': 'border-[#8884]',
      'outline-1': 'outline-[1px]',
    },
  ],
  rules: [
    ['grid-cols-[calc(var(--spacing)*4)_1fr]', { 'grid-template-columns': '1rem 1fr' }],
    [/^slide-enter-(\d+)$/, ([_, n]) => ({
      '--enter-stage': n,
    })],
  ],
  presets: [
    presetIcons({
      extraProperties: {
        'display': 'inline-block',
        'height': '1.2em',
        'width': '1.2em',
        'vertical-align': 'text-bottom',
      },
    }),
    presetAttributify(),
    presetWind3(),
    presetWebFonts({
      fonts: {
        sans: [
          {
            name: 'Roboto',
            weights: ['400', '500', '700'],
            italic: true,
          },
        ],
        mono: [
          {
            name: 'JetBrains Mono',
            weights: ['400', '500'],
          },
        ],
        serif: [
          {
            name: 'Lora',
            weights: ['400', '500'],
            italic: true,
          },
        ],
        condensed: [
          {
            name: 'Roboto Condensed',
            weights: ['400', '500'],
          },
          {
            name: 'Roboto',
            provider: 'none',
          },
          {
            name: 'sans-serif',
            provider: 'none',
          },
        ],
      },
      processors: createLocalFontProcessor(),
    }),
  ],
  transformers: [
    transformerDirectives(),
  ],
  safelist: [
    'i-ri-menu-2-fill',
    'i-carbon-checkbox',
    'i-carbon-checkbox-checked',
    'i-ph-hand-heart-duotone',
    'i-ph-hand-heart-fill',
    'i-ph-heart-duotone',
    'i-ph-heart-fill',
    'i-simple-icons-facebook',
    'i-ri-facebook-fill',
    'i-carbon-flow-data',
    'i-simple-icons-rust',
    'i-carbon-application-web',
    'i-carbon-cloud',
    'i-carbon-data-base',
    'i-carbon-terminal',
    'i-simple-icons-anthropic',
    'i-carbon-tools',
    'i-carbon-id-management',
    'i-simple-icons-telegram',
    'i-simple-icons-vuedotjs',
    'i-carbon-data-table',
    'i-carbon-document-pdf',
    'i-carbon-extensions',
    'i-carbon-moon',
    'i-carbon-package',
    'i-carbon-network-4',
    'i-carbon-code',
    'i-carbon-notebook',
    'i-carbon-shopping-cart',
    'i-simple-icons-supabase',
    'i-simple-icons-tauri',
    'i-carbon-rocket',
    'i-simple-icons-typescript',
    'i-simple-icons-javascript',
    'i-carbon-unknown',
  ],
})
