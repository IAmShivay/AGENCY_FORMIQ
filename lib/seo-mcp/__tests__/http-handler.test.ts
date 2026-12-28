import { describe, expect, it } from 'vitest';
import { handleMcpHttpRequest, isAuthorizedRequest } from '../http-handler';

function rpcRequest(method: string, params: Record<string, unknown> = {}, id: number | null = 1): Request {
  const body: Record<string, unknown> = { jsonrpc: '2.0', method, params };
  if (id !== null) body.id = id;
  return new Request('https://www.formiqstudio.in/api/mcp/seo', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      accept: 'application/json, text/event-stream',
      authorization: 'Bearer test-token-123',
    },
    body: JSON.stringify(body),
  });
}

function jsonResult(response: Response): Promise<Record<string, unknown>> {
  return response.json() as Promise<Record<string, unknown>>;
}

describe('isAuthorizedRequest', () => {
  it('accepts the matching bearer token regardless of scheme casing', () => {
    const request = new Request('https://x.test/api/mcp/seo', { headers: { authorization: 'Bearer secret-token' } });
    expect(isAuthorizedRequest(request, 'secret-token')).toBe(true);
    const lower = new Request('https://x.test/api/mcp/seo', { headers: { authorization: 'bearer secret-token' } });
    expect(isAuthorizedRequest(lower, 'secret-token')).toBe(true);
  });

  it('rejects missing, malformed or wrong tokens', () => {
    const none = new Request('https://x.test/api/mcp/seo');
    expect(isAuthorizedRequest(none, 'secret-token')).toBe(false);
    const wrong = new Request('https://x.test/api/mcp/seo', { headers: { authorization: 'Bearer wrong-token' } });
    expect(isAuthorizedRequest(wrong, 'secret-token')).toBe(false);
    const basic = new Request('https://x.test/api/mcp/seo', { headers: { authorization: 'Basic secret-token' } });
    expect(isAuthorizedRequest(basic, 'secret-token')).toBe(false);
    const emptyExpected = new Request('https://x.test/api/mcp/seo', { headers: { authorization: 'Bearer ' } });
    expect(isAuthorizedRequest(emptyExpected, '')).toBe(false);
  });
});

describe('handleMcpHttpRequest (stateless Streamable HTTP, JSON mode)', () => {
  it('answers initialize over plain JSON', async () => {
    const response = await handleMcpHttpRequest(
      rpcRequest('initialize', {
        protocolVersion: '2025-06-18',
        capabilities: {},
        clientInfo: { name: 'vitest', version: '1.0.0' },
      }),
    );
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toContain('application/json');
    expect(response.headers.get('mcp-session-id')).toBeNull();
    const json = await jsonResult(response);
    const result = json.result as Record<string, unknown>;
    const serverInfo = result.serverInfo as Record<string, unknown>;
    expect(serverInfo.name).toBe('formiq-seo');
    expect(serverInfo.version).toBe('1.0.0');
    expect(result.capabilities).toBeTruthy();
  });

  it('lists all 8 tools and 1 prompt', async () => {
    const toolsResponse = await handleMcpHttpRequest(rpcRequest('tools/list', {}, 2));
    expect(toolsResponse.status).toBe(200);
    const toolsJson = await jsonResult(toolsResponse);
    const tools = ((toolsJson.result as Record<string, unknown>).tools as Array<{ name: string }>).map((tool) => tool.name);
    expect(tools).toHaveLength(8);
    expect(tools).toContain('europe_keyword_ideas');
    expect(tools).toContain('draft_llms_txt');

    const promptsResponse = await handleMcpHttpRequest(rpcRequest('prompts/list', {}, 3));
    expect(promptsResponse.status).toBe(200);
    const promptsJson = await jsonResult(promptsResponse);
    const prompts = ((promptsJson.result as Record<string, unknown>).prompts as Array<{ name: string }>).map((prompt) => prompt.name);
    expect(prompts).toEqual(['europe_traffic_sprint']);
  });

  it('calls a tool through JSON-RPC', async () => {
    const response = await handleMcpHttpRequest(
      rpcRequest('tools/call', {
        name: 'generate_jsonld',
        arguments: { type: 'organization', siteUrl: 'https://example.com' },
      }, 4),
    );
    expect(response.status).toBe(200);
    const json = await jsonResult(response);
    const result = json.result as { content: Array<{ type: string; text: string }>; isError?: boolean };
    expect(result.isError).not.toBe(true);
    expect(result.content[0].text).toContain('"@type": "Organization"');
    expect(result.content[0].text).toContain('<script type="application/ld+json">');
  });

  it('accepts notifications with 202 and no session state carried over', async () => {
    const response = await handleMcpHttpRequest(rpcRequest('notifications/initialized', {}, null));
    expect(response.status).toBe(202);
    // A second request uses a brand-new transport/server — no session header required.
    const next = await handleMcpHttpRequest(rpcRequest('ping', {}, 5));
    expect(next.status).toBe(200);
    const json = await jsonResult(next);
    expect(json.result).toEqual({});
  });

  it('returns 405 JSON-RPC errors for GET and DELETE', async () => {
    for (const method of ['GET', 'DELETE']) {
      const response = await handleMcpHttpRequest(
        new Request('https://www.formiqstudio.in/api/mcp/seo', {
          method,
          headers: { accept: 'application/json, text/event-stream' },
        }),
      );
      expect(response.status).toBe(405);
      expect(response.headers.get('allow')).toBe('POST');
      const json = await jsonResult(response);
      const error = json.error as { code: number; message: string };
      expect(error.code).toBe(-32000);
      expect(error.message).toContain('only accepts POST');
    }
  });

  it('rejects requests without the MCP Accept header', async () => {
    const response = await handleMcpHttpRequest(
      new Request('https://www.formiqstudio.in/api/mcp/seo', {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'ping' }),
      }),
    );
    expect(response.status).toBe(406);
  });
});
