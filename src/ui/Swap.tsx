import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { ChangeVariant } from '../app/runner';
import { variantSets } from '../design-system/variant-sets';
import type { Action } from '../lib/actions';
import { read, setVariant, useStore } from '../lib/store';

export interface VariantProps {
  className?: string;
  on?: Action[];
  /** نص الطبقة: التخصيص إن وُجد، وإلا النص الأصلي */
  t: (layer: string, fallback: string) => string;
  ic: (layer: string, fallback: string) => string;
}
export type VariantSet = Record<string, (p: VariantProps) => ReactNode>;

interface Changer {
  persist: ChangeVariant;
  silent: ChangeVariant;
}
export const SwapContext = createContext<Changer | null>(null);

interface Props {
  id: string;
  set: string;
  init: string;
  /** ربط خاصية بمتغير، مثل State ← filter/chip-all */
  bind?: Record<string, string>;
  t?: Record<string, string>;
  icons?: Record<string, string>;
  /** عرض وارتفاع المكوّن الأصلي ونسبة تكبيره هنا */
  scale?: [number, number, number, number];
  className?: string;
  on?: Action[];
  children: ReactNode;
}

/** مكوّن متعدد الحالات (Component Set): يبدّل حالته بالضغط أو بمتغير، ويتذكرها */
export function Swap({ id, set, init, bind, t, icons, className, on, scale, children }: Props) {
  const parent = useContext(SwapContext);
  const saved = useStore((s) => s.variants[id]);
  const [local, setLocal] = useState<string>();
  const bound = useStore((s) =>
    bind
      ? Object.entries(bind)
          .map(([k, v]) => `${k}=${read(v, s)}`)
          .join('|')
      : '',
  );

  const changer = useMemo<Changer>(
    () => ({
      persist: (s, v) => {
        if (s !== set) return parent?.persist(s, v);
        setLocal(undefined);
        setVariant(id, v);
      },
      silent: (s, v) => {
        if (s !== set) return parent?.silent(s, v);
        setLocal(v);
      },
    }),
    [id, set, parent],
  );

  let active = local ?? saved ?? init;
  if (bound) {
    const props = new Map(active.split(', ').map((p) => p.split('=') as [string, string]));
    for (const p of bound.split('|')) {
      const [k, v] = p.split('=');
      if (props.has(k)) props.set(k, v);
    }
    const next = [...props].map(([k, v]) => `${k}=${v}`).join(', ');
    if (variantSets[set]?.[next]) active = next;
  }
  const Variant = active === init ? null : variantSets[set]?.[active];
  return (
    <SwapContext.Provider value={changer}>
      {Variant && scale ? (
        <div className={className}>
          <div
            className="absolute left-0 top-0 origin-top-left"
            style={{ width: scale[0], height: scale[1], transform: `scale(${scale[2]}, ${scale[3]})` }}
          >
            <Variant key={active} className="relative size-full" on={on} t={(l, f) => t?.[l] ?? f} ic={(l, f) => icons?.[l] ?? f} />
          </div>
        </div>
      ) : Variant ? (
        <Variant key={active} className={className} on={on} t={(l, f) => t?.[l] ?? f} ic={(l, f) => icons?.[l] ?? f} />
      ) : (
        children
      )}
    </SwapContext.Provider>
  );
}
