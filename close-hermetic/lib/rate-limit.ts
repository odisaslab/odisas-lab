/**
 * Límite de envíos en memoria por IP. Frena abusos básicos; cada instancia serverless lleva su
 * propio contador. Si el volumen crece, sustituir por Upstash Redis o similar.
 */
export function createLimiter(max: number, windowMs: number) {
  const hits = new Map<string, number[]>();
  return function allowed(key: string): boolean {
    const now = Date.now();
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (recent.length >= max) {
      hits.set(key, recent);
      return false;
    }
    recent.push(now);
    hits.set(key, recent);
    if (hits.size > 1000) {
      for (const [k, times] of hits) if (times.every((t) => now - t > windowMs)) hits.delete(k);
    }
    return true;
  };
}

export function clientIp(request: Request): string {
  const fwd = request.headers.get('x-forwarded-for');
  return fwd?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'desconocida';
}
