import type { ReactElement } from 'react';
import type { Action } from '../lib/actions';

export interface DSProps {
  /** الحالة أو الشكل، مثل primary-default-full */
  v: string;
  className?: string;
  /** نصوص المكوّن بترتيب ظهورها */
  t?: string[];
  /** أفعال المكوّن بترتيب ظهورها */
  a?: Action[][];
}
type Render = (p: { className?: string; t: string[]; a: Action[][] }) => ReactElement;

/** يبني مكوّن Design System من مجموعة أشكال مستخرجة من Figma */
export function variants(name: string, map: Record<string, Render>) {
  const Component = ({ v, className, t = [], a = [] }: DSProps) => map[v]?.({ className, t, a }) ?? null;
  Component.displayName = name;
  return Component;
}
