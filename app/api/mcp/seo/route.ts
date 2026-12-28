import { NextResponse } from 'next/server';
import { getSeoMcpToken } from '@/lib/seo-mcp/config';
import { handleMcpHttpRequest, isAuthorizedRequest } from '@/lib/seo-mcp/http-handler';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

async function handle(request: Request): Promise<Response> {
  const token = getSeoMcpToken();
  if (!token) {
    return NextResponse.json(
      { error: 'SEO MCP server is not configured. Set SEO_MCP_TOKEN in the environment.' },
      { status: 503 },
    );
  }
  if (!isAuthorizedRequest(request, token)) {
    return NextResponse.json(
      { error: 'Unauthorized. Send Authorization: Bearer <SEO_MCP_TOKEN>.' },
      { status: 401, headers: { 'WWW-Authenticate': 'Bearer realm="formiq-seo-mcp"' } },
    );
  }
  return handleMcpHttpRequest(request);
}

export async function POST(request: Request): Promise<Response> {
  return handle(request);
}

export async function GET(request: Request): Promise<Response> {
  return handle(request);
}

export async function DELETE(request: Request): Promise<Response> {
  return handle(request);
}
