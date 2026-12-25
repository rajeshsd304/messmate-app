// Builds styles.css from the classes used in index.html.
// After changing any class="..." there, run:  npx tailwindcss@3.4.17 -o styles.css --minify
// The colour values themselves live in the <style> block at the top of index.html.
const colour = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;
const colours = ['page', 'card', 'edge', 'ink', 'muted', 'primary', 'primary-strong', 'on-primary',
  'on-tint', 'ok', 'warn', 'bad', 'on-hero', 'hero-muted'];

module.exports = {
  content: ['./index.html'],
  darkMode: 'class',
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        ...Object.fromEntries(colours.map((name) => [name, colour(name)])),
        line: 'var(--line)',   // already see-through, so these can't take an opacity such as border-line/50
        subtle: 'var(--subtle)',
        tint: 'var(--tint)',
      },
      fontFamily: {
        // Hind Siliguri only supplies the taka sign
        display: ['"Plus Jakarta Sans"', '"Hind Siliguri"', 'system-ui', 'sans-serif'],
        body: ['Inter', '"Hind Siliguri"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        figure: ['44px', { lineHeight: '50px', letterSpacing: '-1px', fontWeight: '700' }],
        stat: ['20px', { lineHeight: '26px', letterSpacing: '-0.3px', fontWeight: '700' }],
        'stat-lg': ['28px', { lineHeight: '36px', letterSpacing: '-0.5px', fontWeight: '700' }],
        h1: ['26px', { lineHeight: '34px', letterSpacing: '-0.4px', fontWeight: '700' }],
        h2: ['17px', { lineHeight: '24px', letterSpacing: '-0.1px', fontWeight: '600' }],
        row: ['15px', { lineHeight: '20px' }],
        body: ['14px', { lineHeight: '20px' }],
        sub: ['13px', { lineHeight: '18px' }],
        tiny: ['12px', { lineHeight: '16px' }],
      },
    },
  },
};
