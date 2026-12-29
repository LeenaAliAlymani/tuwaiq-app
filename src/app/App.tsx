import { AnimatePresence, motion, useReducedMotion, type Variants } from 'motion/react';
import { Suspense, useEffect } from 'react';
import { screens } from '../data/screens';
import type { Transition } from '../lib/actions';
import { DemoNotice } from './DemoNotice';
import { closeOverlay, useNav } from './navigation';
import { paintStatusBar, useDependentTheme, useTheme } from './theme';

const ease = [0.32, 0.72, 0, 1] as const; // منحنى تنقّل iOS
const page: Variants = {
  enter: (t: Transition) =>
    t === 'forward'
      ? { x: '-100%', zIndex: 2 }
      : t === 'back'
        ? { x: '30%', zIndex: 0 }
        : t === 'sheet'
          ? { y: '100%', zIndex: 2 }
          : t === 'fade'
            ? { opacity: 0, zIndex: 2 }
            : { zIndex: 2 },
  rest: { x: 0, y: 0, opacity: 1, zIndex: 1 },
  exit: (t: Transition) =>
    t === 'forward' ? { x: '30%', zIndex: 0 } : t === 'back' ? { x: '-100%', zIndex: 2 } : { opacity: t === 'none' ? 0 : 1, zIndex: 0 },
};

export function App() {
  const { stack, overlays, transition } = useNav();
  const still = useReducedMotion();
  useTheme();
  useDependentTheme();
  const top = stack[stack.length - 1];
  useEffect(() => {
    paintStatusBar();
  }, [top?.key]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && closeOverlay();
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, []);
  if (!top) return null;
  const T = still ? 'none' : transition;
  const Page = screens[top.slug].component;
  const duration = T === 'none' ? 0 : T === 'fade' ? 0.2 : 0.42;
  return (
    <div className="app-shell">
      <AnimatePresence custom={T}>
        <motion.div
          key={top.key}
          custom={T}
          variants={page}
          initial="enter"
          animate="rest"
          exit="exit"
          transition={{ duration, ease }}
          className="absolute inset-0 overflow-hidden"
        >
          <Suspense fallback={<div className="absolute inset-0 bg-surface-canvas" />}>
            <Page />
          </Suspense>
        </motion.div>
      </AnimatePresence>
      <AnimatePresence>
        {overlays.map((o) => {
          const Sheet = screens[o.slug].component;
          return (
            <motion.div
              key={o.key}
              className="overlay absolute inset-0 z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              role="dialog"
              aria-modal="true"
            >
              <Suspense fallback={null}>
                <Sheet />
              </Suspense>
            </motion.div>
          );
        })}
      </AnimatePresence>
      <DemoNotice slug={top.slug} />
    </div>
  );
}
