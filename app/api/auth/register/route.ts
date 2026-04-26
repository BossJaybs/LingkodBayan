import { fail, ok, readJson } from '@/lib/api-response';
import { findUserByUsername, mockDb } from '@/lib/mock-db';

export async function POST(request: Request) {
  const body = await readJson(request);

  if (!body || typeof body.username !== 'string' || typeof body.password !== 'string') {
    return fail('username and password are required', 400);
  }

  if (findUserByUsername(body.username)) {
    return fail('Username already exists', 409);
  }

  const user = {
    id: `usr-${String(mockDb.users.length + 1).padStart(3, '0')}`,
    username: body.username,
    password: body.password,
    firstName: typeof body.firstName === 'string' ? body.firstName : '',
    lastName: typeof body.lastName === 'string' ? body.lastName : '',
    role: 'resident' as const,
    status: 'pending' as const,
  };

  mockDb.users.push(user);

  return ok({
    message: 'Registration submitted for review',
    user: {
      id: user.id,
      username: user.username,
      role: user.role,
      status: user.status,
    },
  }, { status: 201 });
}
