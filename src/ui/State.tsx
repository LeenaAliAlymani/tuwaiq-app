import type { ReactNode } from 'react';
import { say } from '../app/people';
import { useVar } from '../lib/store';

export function Show({ when, children }: { when: string; children: ReactNode }) {
  return useVar(when) ? <>{children}</> : null;
}
export function Value({ of }: { of: string }) {
  return <>{say(String(useVar(of)))}</>;
}
