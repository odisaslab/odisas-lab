/** Lee una variable de entorno del servidor, sin espacios ni comillas accidentales. */
export function env(name: string): string {
  const v = process.env[name];
  return v ? v.trim().replace(/^["']|["']$/g, '') : '';
}
