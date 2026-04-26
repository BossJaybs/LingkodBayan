import { fail, ok, readJson } from '@/lib/api-response';
import { mockDb, nextId } from '@/lib/mock-db';

export async function GET() {
  return ok({ items: mockDb.residents, total: mockDb.residents.length });
}

export async function POST(request: Request) {
  const body = await readJson(request);

  if (!body || typeof body.firstName !== 'string' || typeof body.lastName !== 'string') {
    return fail('firstName and lastName are required', 400);
  }

  const resident = {
    id: nextId('res', mockDb.residents),
    firstName: body.firstName,
    middleName: typeof body.middleName === 'string' ? body.middleName : '',
    lastName: body.lastName,
    subdivision: typeof body.subdivision === 'string' ? body.subdivision : '',
    block: typeof body.block === 'string' ? body.block : '',
    lot: typeof body.lot === 'string' ? body.lot : '',
    yearsLived: Number(body.yearsLived ?? 0),
    occupation: typeof body.occupation === 'string' ? body.occupation : '',
    voter: (body.voter === 'NO' ? 'NO' : 'YES') as 'YES' | 'NO',
    status: (body.status === 'TRANSIENT' ? 'TRANSIENT' : 'PERMANENT') as 'PERMANENT' | 'TRANSIENT',
  };

  mockDb.residents.unshift(resident);

  return ok({ item: resident }, { status: 201 });
}
