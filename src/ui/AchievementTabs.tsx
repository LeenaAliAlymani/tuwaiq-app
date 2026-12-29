import { go } from '../lib/actions';
import { cx } from '../lib/cx';
import { Tap } from './Tap';

const tabs = [
  { id: 'all', name: 'الكل', to: '63h-profile-achievements' },
  { id: 'certificates', name: 'الشهادات', to: '63h1-profile-achievements-certificates' },
  { id: 'badges', name: 'الشارات', to: '63h3-profile-achievements-badges' },
];

/** مبدّل صفحة الإنجازات: الكل والشهادات والشارات */
export function AchievementTabs({ active }: { active: 'all' | 'certificates' | 'badges' }) {
  return (
    <div className="relative w-full shrink-0 flex gap-[4px] items-center p-[5px] bg-surface-sheet rounded-full outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
      {tabs.map((t) => (
        <Tap
          key={t.id}
          className={cx(
            'relative flex-1 min-w-0 min-h-[44px] flex justify-center items-center rounded-full text-[14px] font-semibold leading-[20px]',
            t.id === active ? 'bg-action-primary text-text-on-action' : 'text-text-secondary',
          )}
          on={t.id === active ? undefined : [go(t.to, 'fade')]}
        >
          <p className="whitespace-nowrap">{t.name}</p>
        </Tap>
      ))}
    </div>
  );
}
