import { createHash } from 'crypto';

export async function generateHashedOrderId(data: string): Promise<string> {
  const hash = createHash('sha256').update(data).digest('hex');
  return `CUR-${hash.substring(0, 10)}`;
}
