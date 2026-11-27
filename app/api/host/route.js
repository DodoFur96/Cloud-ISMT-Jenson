import os from 'os';

export const dynamic = 'force-dynamic';

export async function GET() {
  return Response.json({ host: os.hostname() });
}
