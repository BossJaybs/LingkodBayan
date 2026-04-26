import { fail, ok, readJson } from '@/lib/api-response';
import { mockDb, nextId } from '@/lib/mock-db';

export function GET() {
  return ok({ items: mockDb.requests, total: mockDb.requests.length });
}

export async function POST(request: Request) {
  const body = await readJson(request);

  if (!body || typeof body.residentName !== 'string' || typeof body.type !== 'string') {
    return fail('residentName and type are required', 400);
  }

  const record = {
    id: nextId('REQ-2024', mockDb.requests),
    residentName: body.residentName,
    type: body.type,
    dateFiled: new Date().toISOString(),
    priority: body.priority === 'URGENT' || body.priority === 'MEDIUM' || body.priority === 'LOW' ? body.priority : 'STANDARD',
    status: 'Pending' as const,
    assignedTo: typeof body.assignedTo === 'string' ? body.assignedTo : 'Unassigned',
    purpose: typeof body.purpose === 'string' ? body.purpose : '',
  };

  mockDb.requests.unshift(record);
  return ok({ item: record }, { status: 201 });
}
