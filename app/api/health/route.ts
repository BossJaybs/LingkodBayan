import { ok } from '@/lib/api-response';

export function GET() {
  return ok({ status: 'ok', service: 'lingkodbayan-api', timestamp: new Date().toISOString() });
}
