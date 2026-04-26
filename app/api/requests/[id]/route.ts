import { fail, ok, readJson } from '@/lib/api-response';
import { mockDb } from '@/lib/mock-db';

function getRequest(id: string) {
  return mockDb.requests.find((record) => record.id === id) ?? null;
}

export function GET(_: Request, { params }: { params: { id: string } }) {
  const record = getRequest(params.id);

  if (!record) {
    return fail('Request not found', 404);
  }

  return ok({ item: record });
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const record = getRequest(params.id);
  const body = await readJson(request);

  if (!record) {
    return fail('Request not found', 404);
  }

  if (!body || typeof body !== 'object') {
    return fail('Invalid request body', 400);
  }

  Object.assign(record, body);
  return ok({ item: record });
}

export function DELETE(_: Request, { params }: { params: { id: string } }) {
  const index = mockDb.requests.findIndex((record) => record.id === params.id);

  if (index === -1) {
    return fail('Request not found', 404);
  }

  const [removed] = mockDb.requests.splice(index, 1);
  return ok({ item: removed });
}
