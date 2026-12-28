import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { resolveAiProvider } from './config';
import { buildSeoMcpServer } from './server';

/** Load the repo .env regardless of the directory OpenCode launches us from. */
function loadEnvFiles(): void {
  const candidates: string[] = [];
  const argv1 = process.argv[1];
  if (argv1) {
    const scriptDir = path.dirname(argv1);
    candidates.push(path.resolve(scriptDir, '..', '..', '.env'));
    candidates.push(path.resolve(scriptDir, '..', '.env'));
  }
  candidates.push(path.resolve(process.cwd(), '.env'));
  candidates.push(path.resolve(process.cwd(), 'AGENCY_FORMIQ', '.env'));
  const seen: Record<string, boolean> = {};
  for (const candidate of candidates) {
    if (seen[candidate]) continue;
    seen[candidate] = true;
    try {
      if (fs.existsSync(candidate)) dotenv.config({ path: candidate, override: false });
    } catch {
      // ignore unreadable env files
    }
  }
}

async function main(): Promise<void> {
  loadEnvFiles();
  const { server, config } = buildSeoMcpServer();
  const ai = resolveAiProvider(config);
  const transport = new StdioServerTransport();
  await server.connect(transport);
  // stdout is reserved for the MCP protocol — log to stderr only.
  console.error(
    `[formiq-seo-mcp] stdio server ready — site ${config.siteUrl}; AI ${ai ? `${ai.provider} (${ai.model})` : 'none (template fallback)'}; IndexNow ${config.indexNowKey ? 'configured' : 'missing'}`,
  );
}

main().catch((error) => {
  console.error('[formiq-seo-mcp] fatal:', error instanceof Error ? error.message : error);
  process.exit(1);
});
