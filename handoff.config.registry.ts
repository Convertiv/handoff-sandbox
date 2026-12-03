import { defineConfig, fromEnv } from 'handoff-app';

// The public sandbox at demo.handoff.com. Anyone can read it over MCP without a token.
// Pause anonymous access with HANDOFF_ANONYMOUS_DISABLED=true on the host.
export default defineConfig({
  runtime: {
    mode: 'registry',
    anonymous: { mcp: true, requestsPerMinute: 60, requestsPerDay: 10000 },
    registry: {
      database: { url: fromEnv('SANDBOX_DATABASE_URL'), driver: 'neon' },
    },
  },
});
