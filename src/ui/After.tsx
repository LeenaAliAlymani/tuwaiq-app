import { useContext, useEffect, useRef } from 'react';
import { run } from '../app/runner';
import type { Action } from '../lib/actions';
import { SwapContext } from './Swap';

/** ينفّذ أفعالًا بعد مدة: انتقال السبلاش، إغلاق التنبيهات، عداد المؤقت */
export function After({ seconds, on }: { seconds: number; on: Action[] }) {
  const change = useContext(SwapContext);
  const latest = useRef({ on, change });
  latest.current = { on, change };
  useEffect(() => {
    const id = setTimeout(() => run(latest.current.on, latest.current.change?.silent), Math.max(seconds, 0.06) * 1000);
    return () => clearTimeout(id);
  }, [seconds]);
  return null;
}
