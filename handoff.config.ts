import { defineConfig } from 'handoff-app';

export default defineConfig({
  app: {
    title: 'Acme Design System',
    client: 'Acme',
    attribution: true,
  },
  catalog: {
    include: ['components'],
  },
  entries: { scss: './styles/main.scss' },
  runtime: {
    mode: 'workspace',
  },
});
