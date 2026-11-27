import { Global, type Theme } from '@emotion/react';

export default function GlobalStyles() {
  return (
    <Global
      styles={(theme: Theme) => ({
        '*, *::before, *::after': { boxSizing: 'border-box' },
        body: {
          margin: 0,
          background: theme.colors.background,
          color: theme.colors.text,
          fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
        },
      })}
    />
  );
}