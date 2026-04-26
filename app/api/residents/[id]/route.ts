import { fail, ok, readJson } from '@/lib/api-response';
import { mockDb } from '@/lib/mock-db';

function getResident(id: string) {
  return mockDb.residents.find((resident) => resident.id === id) ?? null;
}

export function GET(_: Request, { params }: { params: { id: string } }) {
  const resident = getResident(params.id);

  if (!resident) {
    return fail('Resident not found', 404);
  }

  return ok({ item: resident });
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const resident = getResident(params.id);
  const body = await readJson(request);

  if (!resident) {
    return fail('Resident not found', 404);
  }

  if (!body || typeof body !== 'object') {
    return fail('Invalid request body', 400);
  }

  Object.assign(resident, body);
  return ok({ item: resident });
}

export function DELETE(_: Request, { params }: { params: { id: string } }) {
  const index = mockDb.residents.findIndex((resident) => resident.id === params.id);

  if (index === -1) {
    return fail('Resident not found', 404);
  }

  const [removed] = mockDb.residents.splice(index, 1);
  return ok({ item: removed });
}
