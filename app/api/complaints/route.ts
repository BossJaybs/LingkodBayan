import { fail, ok, readJson } from '@/lib/api-response';
import { mockDb, nextId } from '@/lib/mock-db';

export function GET() {
  return ok({ items: mockDb.complaints, total: mockDb.complaints.length });
}

export async function POST(request: Request) {
  const body = await readJson(request);

  if (!body || typeof body.residentName !== 'string' || typeof body.category !== 'string' || typeof body.description !== 'string') {
    return fail('residentName, category, and description are required', 400);
  }

  const complaint = {
    id: nextId('cmp', mockDb.complaints),
    residentName: body.residentName,
    category: body.category,
    address: typeof body.address === 'string' ? body.address : '',
    description: body.description,
    status: 'Under Review' as const,
  };

  mockDb.complaints.unshift(complaint);
  return ok({ item: complaint }, { status: 201 });
}
