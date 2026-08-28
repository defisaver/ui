import type { Preview } from '@storybook/react-vite';

const preview: Preview = {
  parameters: {
    backgrounds: {
      // The page the components sit on. Literal hex rather than the colors
      // tokens: StyleX vars resolve to var(--x) at runtime, which Storybook's
      // background picker can't paint with.
      options: {
        // surfaceShadeStrong / --color-blue-gray-900 in defisaver-app.
        app: { name: 'App', value: '#151A1E' },
        // surface / --color-blue-gray-850. The standout panel is filled with
        // this exact value, so it's the case where a panel disappears into
        // the page — kept selectable to check that on purpose.
        surface: { name: 'Surface', value: '#1F272E' },
        light: { name: 'Light', value: '#FFFFFF' },
      },
    },
  },
  initialGlobals: {
    backgrounds: { value: 'app' },
  },
  decorators: [
    (Story) => (
      <div
        style={{
          color: '#F0F3F5',
          fontFamily: 'system-ui, sans-serif',
          fontSize: 14,
          // Root-level concern (the app sets this globally), so it lives in
          // the Storybook shell rather than inside components.
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export default preview;
