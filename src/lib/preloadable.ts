import { lazy, type ComponentType, type LazyExoticComponent } from 'react';

type Module = { default: ComponentType };
export type Preloadable = LazyExoticComponent<ComponentType> & { preload: () => Promise<unknown> };

/** واجهة تُحمَّل عند الحاجة، ويمكن تجهيزها مسبقًا لتظهر فورًا دون شاشة فارغة قبلها */
export function preloadable(load: () => Promise<Module>): Preloadable {
  let ready: Module | undefined;
  let loading: Promise<Module> | undefined;
  const preload = () => (loading ??= load().then((m) => (ready = m)));
  const component = lazy(() => {
    const m = ready;
    // إن كانت جاهزة نسلّمها لـReact في اللحظة نفسها بدل انتظار Promise
    return m ? ({ then: (done: (value: Module) => void) => done(m) } as unknown as Promise<Module>) : preload();
  });
  return Object.assign(component, { preload });
}
