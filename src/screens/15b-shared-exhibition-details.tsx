import { mineKey, useMine } from '../app/activity';
/** 15b-Shared-Exhibition-Details — Figma 619:29001 */
import { run } from '../app/runner';
import { findExpo } from '../data/expos';
import { useVar } from '../lib/store';
import { DetailFacts, DetailHead, DetailList, DetailSection, DetailText, HeartButton } from '../ui/Details';
import { Art, Screen, StatusBarSpace, Tap, img } from '../ui';
import { go, open, ref, set, when, eq, and } from '../lib/actions';
import { Button, StatusTag } from '../design-system/components';

const askLogin = () => run([set('nav/login-from', 'exhibition'), open('sheet-09f-guest-loginrequired', 'sheet')]);

export default function Screen15bSharedExhibitionDetails() {
  const x = findExpo(useVar('expo/current'));
  const booked = useMine('expo');
  const signed = useVar('user/home') !== 'guest';
  return (
    <Screen name="15b-shared-exhibition-details" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[-99px] bottom-[calc(224px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-16px] top-[calc(48px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <div className="relative w-full min-h-[56px] shrink-0 flex gap-[4px] justify-start items-center pr-[12px] pl-[12px]">
        <Tap
          className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center"
          on={[
            when([eq(ref('nav/details-from'), 'events'), [go('15-shared-keyevents-list', 'back')]], [true, []]),
            when([eq(ref('nav/details-from'), 'search'), [go('10d-shared-search-results', 'back')]], [true, []]),
            when([and(eq(ref('nav/details-from'), 'home'), eq(ref('user/home'), 'guest')), [go('09-guest-home', 'back')]], [true, []]),
            when(
              [and(eq(ref('nav/details-from'), 'home'), eq(ref('user/home'), 'trainee')), [go('23-trainee-home-default', 'back')]],
              [true, []],
            ),
            when(
              [and(eq(ref('nav/details-from'), 'home'), eq(ref('user/home'), 'parent')), [go('44-shared-home-default', 'back')]],
              [true, []],
            ),
            when(
              [and(eq(ref('nav/details-from'), 'home'), eq(ref('user/home'), 'trainer')), [go('50-trainer-home-default', 'back')]],
              [true, []],
            ),
            when(
              [and(eq(ref('nav/details-from'), 'home'), eq(ref('user/home'), 'graduate')), [go('39-graduate-home-default', 'back')]],
              [true, []],
            ),
            when(
              [and(eq(ref('nav/details-from'), 'home'), eq(ref('user/home'), 'exec')), [go('59-executive-home-default', 'back')]],
              [true, []],
            ),
            when(
              [and(eq(ref('nav/details-from'), 'home'), eq(ref('user/home'), 'applicant')), [go('20b-applicant-home-status', 'back')]],
              [true, []],
            ),
            when(
              [and(eq(ref('nav/details-from'), 'home'), eq(ref('user/home'), 'new')), [go('23n-newuser-home-firstday', 'back')]],
              [true, []],
            ),
            when(
              [
                and(eq(ref('nav/details-from'), 'home'), eq(ref('user/home'), 'dependent')),
                [go('49-dependent-home-under18-assumption', 'back')],
              ],
              [true, []],
            ),
            when([eq(ref('nav/details-from'), 'personal'), [go('09c-visitor-home-personalized', 'back')]], [true, []]),
            when([eq(ref('nav/details-from'), 'timer'), [go('23b-trainee-home-sessiontimer', 'back')]], [true, []]),
          ]}
          label="رجوع"
        >
          <Art name="chevron-right-24" className="relative text-text-primary" />
        </Tap>
        <p className="flex-1 min-w-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">
          {x.id === 'saif' ? 'تفاصيل المعرض' : `تفاصيل ${x.kind === 'هاكاثون' ? 'الهاكاثون' : 'الفعالية'}`}
        </p>
        <HeartButton id={x.id} guest={signed ? undefined : askLogin} />
      </div>
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div
          className="relative w-full h-[198px] shrink-0 rounded-[20px]"
          style={{ background: `url(${img(x.photo)}) center / cover no-repeat` }}
        />
        <DetailHead
          kind={x.kind}
          tone="bg-type-camp"
          title={x.title}
          en={x.en}
          status={<StatusTag v={x.soon ? 'neutral' : 'success'} className="relative shrink-0 h-[24px]" t={[x.status]} />}
        />
        <DetailFacts
          items={[
            ['layers-20', 'الفئة', 'الكل'],
            ['users-2', 'نمط الحضور', 'حضوري'],
            ['map-pin', 'المنطقة', x.place],
            ['calendar', 'يبدأ', x.start],
            ['clock-20', 'الفترة', x.time],
            ['timer', 'المدة', x.length],
          ]}
        />
        <DetailSection title="الوصف">
          <DetailText>{x.about}</DetailText>
        </DetailSection>
        <DetailSection title="وش تلقى فيه؟">
          <DetailList icon="star-20" tone="text-text-success" items={x.goals} />
        </DetailSection>
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <Button
          v="primary-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={[x.soon ? 'ذكّرني عند فتح التسجيل' : booked ? 'عرض التذكرة' : 'سجّل في المعرض']}
          a={[
            [
              set('nav/login-from', 'exhibition'),
              when(
                [!signed, [open('sheet-09f-guest-loginrequired', 'sheet')]],
                [
                  !!x.soon,
                  [
                    set('toast/title', 'بنذكّرك'),
                    set('toast/body', 'يوصلك إشعار أول ما يفتح التسجيل.'),
                    open('00c-shared-toastoverlay', 'fade'),
                  ],
                ],
                [true, [set(mineKey('expo'), true), go('15c-shared-exhibition-ticket', 'forward')]],
              ),
            ],
          ]}
        />
      </div>
    </Screen>
  );
}
