/** 14-Visitor-Favorites-Default — Figma 164:1590 */
import { useFavorites } from '../app/activity';
import { cardOf, expoCard } from '../data/activities';
import { findActivity } from '../data/catalog';
import { expos, findExpo } from '../data/expos';
import { ActivityCard } from '../ui/ActivityCard';
import Screen14VisitorFavoritesEmpty from './14-visitor-favorites-empty';
import { Art, Screen, StatusBarSpace, Tap } from '../ui';
import { go, set, when, ref, eq } from '../lib/actions';
import { Button } from '../design-system/components';

export default function Screen14VisitorFavoritesDefault() {
  const items = useFavorites().map((id) => (expos.some((e) => e.id === id) ? expoCard(findExpo(id)) : cardOf(findActivity(id))));
  if (!items.length) return <Screen14VisitorFavoritesEmpty />;
  return (
    <Screen name="14-visitor-favorites-default" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[59px] bottom-[calc(36px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-44px] top-[calc(60px+var(--dt))] text-art-sky opacity-[0.7]" />
      <div className="relative w-full shrink-0 flex flex-col items-start">
        <StatusBarSpace />
        <div className="relative w-full min-h-[56px] shrink-0 flex gap-[4px] justify-start items-center pr-[12px] pl-[20px]">
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center overflow-hidden"
            on={[
              when([eq(ref('nav/favorites-from'), 'applicant'), [go('20b-applicant-home-status', 'back')]], [true, []]),
              when([eq(ref('nav/favorites-from'), 'profile'), [go('63-shared-profile-roleswitcher', 'back')]], [true, []]),
              when([eq(ref('nav/favorites-from'), 'trainee'), [go('63a-trainee-profile-star', 'back')]], [true, []]),
              when([eq(ref('nav/favorites-from'), 'saved'), [go('63e2-parent-profile-avatarsaved', 'back')]], [true, []]),
            ]}
            label="رجوع"
          >
            <Art name="chevron-right-24" className="relative text-text-primary" />
          </Tap>
          <p className="flex-1 min-w-0 text-right text-[24px] font-bold leading-[32px] text-text-primary">المفضلة</p>
        </div>
      </div>
      <div className="relative w-full flex-1 min-h-0 card-grid flex flex-col gap-[16px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        {items.map((item) => (
          <ActivityCard
            key={item.id}
            item={item}
            className="w-full card-cell"
            on={[set('nav/details-from', 'favorites'), go('13-visitor-activitydetails-open', 'forward')]}
          />
        ))}
        <Button
          v="text-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={['استكشف أنشطة أخرى']}
          a={[[go('10-visitor-activities-all', 'forward')]]}
        />
        <div className="relative w-full h-[112px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
