import { createHash, timingSafeEqual } from 'node:crypto';
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { buildSeoMcpServer } from './server';

const JSON_HEADERS = { 'content-type': 'application/json; charset=utf-8' };

/** Constant-time bearer token check for `Authorization: Bearer <token>`. */
export function isAuthorizedRequest(request: Request, expectedToken: string): boolean {
  const expected = (expectedToken || '').trim();
  if (!expected) return false;
  const header = (request.headers.get('authorization') || '').trim();
  const match = /^Bearer\s+(.+)$/i.exec(header);
  if (!match) return false;
  const provided = match[1].trim();
  const providedHash = createHash('sha256').update(provided, 'utf8').digest();
  const expectedHash = createHash('sha256').update(expected, 'utf8').digest();
  return timingSafeEqual(providedHash, expectedHash);
}

function jsonRpcError(status: number, code: number, message: string, extraHeaders: Record<string, string> = {}): Response {
  return new Response(
    JSON.stringify({ jsonrpc: '2.0', error: { code, message }, id: null }),
    { status, headers: { ...JSON_HEADERS, ...extraHeaders } },
  );
}

/**
 * Stateless Streamable HTTP MCP handler (JSON responses, no sessions).
 * A fresh server + transport pair is created per request, so it is safe on
 * Vercel serverless functions and other short-lived runtimes.
 */
export async function handleMcpHttpRequest(request: Request): Promise<Response> {
  if (request.method !== 'POST') {
    return jsonRpcError(
      405,
      -32000,
      'Method not allowed. This stateless MCP endpoint only accepts POST requests (Streamable HTTP with JSON responses).',
      { allow: 'POST' },
    );
  }

  const { server } = buildSeoMcpServer();
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });

  try {
    await server.connect(transport);
    return await transport.handleRequest(request);
  } catch (error) {
    return jsonRpcError(500, -32603, `Internal MCP server error: ${error instanceof Error ? error.message : String(error)}`);
  } finally {
    try {
      await transport.close();
    } catch {
      // transport may already be closed
    }
    try {
      await server.close();
    } catch {
      // server may already be closed
    }
  }
}
