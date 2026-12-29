import type { ReactNode } from 'react';
import { useVar } from '../lib/store';

export function Show({ when, children }: { when: string; children: ReactNode }) {
  return useVar(when) ? <>{children}</> : null;
}
export function Value({ of }: { of: string }) {
  return <>{String(useVar(of))}</>;
}
