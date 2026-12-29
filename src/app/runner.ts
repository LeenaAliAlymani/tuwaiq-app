import type { Action } from '../lib/actions';
import { evaluate, setMode, setVar } from '../lib/store';
import { closeOverlay, goBack, goTo, openOverlay, swapOverlay } from './navigation';
import { toggleTheme } from './theme';

export type ChangeVariant = (set: string, variant: string) => void;

/** ينفّذ الأفعال بالترتيب، وينتقل مرة واحدة فقط حتى لو تحقق أكثر من شرط */
export function run(actions: Action[], change?: ChangeVariant): void {
  let moved = false;
  let stopped = false;
  const exec = (list: Action[]) => {
    for (const [i, a] of list.entries()) {
      if (stopped) return;
      switch (a.type) {
        case 'set':
          setVar(a.name, evaluate(a.value));
          break;
        case 'mode':
          setMode(a.group, a.value);
          break;
        case 'change':
          change?.(a.set, a.variant);
          break;
        case 'theme':
          toggleTheme();
          break;
        case 'call':
          if (a.fn() === false) stopped = true;
          break;
        case 'url':
          window.open(a.href, '_blank', 'noopener');
          break;
        case 'when': {
          const hit = a.branches.find(([condition]) => evaluate(condition));
          if (hit) exec(hit[1]);
          break;
        }
        default:
          // إشعار بعد الانتقال يظهر فوق الشاشة الجديدة
          if (moved && !(a.type === 'open' && list[i - 1]?.type === 'go')) break;
          moved = true;
          if (a.type === 'go') goTo(a.to, a.transition);
          else if (a.type === 'open') openOverlay(a.to);
          else if (a.type === 'swap') swapOverlay(a.to);
          else if (a.type === 'back') goBack();
          else closeOverlay();
      }
    }
  };
  exec(actions);
}
