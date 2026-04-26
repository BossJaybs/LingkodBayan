import { ok } from '@/lib/api-response';
import { mockDb } from '@/lib/mock-db';

export function GET() {
  return ok({
    residents: mockDb.residents.length,
    requests: mockDb.requests.length,
    complaints: mockDb.complaints.length,
    verifiedVoters: mockDb.residents.filter((resident) => resident.voter === 'YES').length,
  });
}
