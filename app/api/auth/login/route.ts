import { fail, ok, readJson } from '@/lib/api-response';
import { findUserByCredentials } from '@/lib/mock-db';

export async function POST(request: Request) {
  const body = await readJson(request);

  if (!body || typeof body.username !== 'string' || typeof body.password !== 'string') {
    return fail('username and password are required', 400);
  }

  const user = findUserByCredentials(body.username, body.password);

  if (!user) {
    return fail('Invalid credentials', 401);
  }

  return ok({
    token: `mock-${user.id}`,
    user: {
      id: user.id,
      username: user.username,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      status: user.status,
    },
  });
}
