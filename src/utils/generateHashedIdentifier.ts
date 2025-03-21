import { createHash } from 'crypto';

export function generateHashedIdentifier(data: string, prefix?: string): string {
  const hash = createHash('sha256').update(data).digest('hex');
  return `${prefix ? `${prefix}` : 'PRES'}-${hash.substring(0, 10)}`;
}
