const files = import.meta.glob<string>('../assets/images/*.webp', { eager: true, query: '?url', import: 'default' });
const byName = Object.fromEntries(Object.entries(files).map(([p, u]) => [p.split('/').pop()!.replace('.webp', ''), u]));
/** رابط الصورة باسمها من assets/images */
export const img = (name: string) => byName[name] ?? '';
