/** 13-Visitor-ActivityDetails-Open — Figma 164:1373 */
import { useActivity, useRegistered, mineKey, useMine } from '../app/activity';
import { run } from '../app/runner';
import { closesIn, startsIn, theKind } from '../data/catalog';
import { useVar } from '../lib/store';
import { DetailFacts, DetailHead, DetailList, DetailSection, DetailText, HeartButton } from '../ui/Details';
import { Art, Screen, StatusBarSpace, Tap, img } from '../ui';
import { go, open, set, when, ref, eq, and } from '../lib/actions';
import { Button, ListRow, StatusTag } from '../design-system/components';

const askLogin = () => run([set('nav/login-from', 'details'), open('sheet-09f-guest-loginrequired', 'sheet')]);

export default function Screen13VisitorActivitydetailsOpen() {
  const a = useActivity();
  const registered = useRegistered();
  const signed = useVar('user/home') !== 'guest';
  const joined = useMine(`joined/${a.id}`);
  const applied = useVar('user/home') === 'applicant' && registered.id === a.id;
  return (
    <Screen name="13-visitor-activitydetails-open" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[-99px] bottom-[calc(224px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-16px] top-[calc(48px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <div className="relative w-full min-h-[56px] shrink-0 flex gap-[4px] justify-start items-center pr-[12px] pl-[12px]">
        <Tap
          className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center"
          on={[
            when([eq(ref('nav/details-from'), 'bootcamp'), [go('28-trainee-bootcamp-overview', 'back')]], [true, []]),
            when([eq(ref('nav/details-from'), 'events'), [go('15-shared-keyevents-list', 'back')]], [true, []]),
            when([eq(ref('nav/details-from'), 'activities'), [go('10-visitor-activities-all', 'back')]], [true, []]),
            when([eq(ref('nav/details-from'), 'favorites'), [go('14-visitor-favorites-default', 'back')]], [true, []]),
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
            when([eq(ref('nav/details-from'), 'closed'), [go('13b-visitor-activitydetails-closed', 'back')]], [true, []]),
            when([eq(ref('nav/details-from'), 'excluded'), [go('22-applicant-status-autoexcluded', 'back')]], [true, []]),
            when([eq(ref('nav/details-from'), 'no-results'), [go('12-visitor-activities-noresults', 'back')]], [true, []]),
          ]}
          label="رجوع"
        >
          <Art name="chevron-right-24" className="relative text-text-primary" />
        </Tap>
        <p className="flex-1 min-w-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">{`تفاصيل ${theKind[a.kind]}`}</p>
        <HeartButton id={a.id} guest={signed ? undefined : askLogin} />
      </div>
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div
          className="relative w-full h-[168px] shrink-0 rounded-[20px]"
          style={{ background: `url(${img(a.photo)}) center / cover no-repeat` }}
        />
        <DetailHead
          kind={a.kind}
          tone={{ معسكر: 'bg-type-camp', برنامج: 'bg-type-program', لقاء: 'bg-type-meet', ويبينار: 'bg-type-meet' }[a.kind]}
          title={a.title}
          en={a.en}
          status={
            <StatusTag
              v={a.closing ? 'warning' : 'success'}
              className="relative shrink-0 h-[24px]"
              t={[a.closing ? 'يُغلق التسجيل قريبًا' : 'متاح التسجيل']}
            />
          }
        />
        <DetailFacts
          items={[
            ['layers-20', 'الفئة', a.group],
            ['users-2', 'نمط الحضور', a.mode],
            ['map-pin', 'المنطقة', a.mode === 'حضوري' ? 'الرياض، المقر الرئيسي' : 'عبر الإنترنت'],
            ['calendar', a.weeks ? 'يبدأ' : 'الموعد', startsIn(a)],
            ['clock-20', 'الفترة', a.time],
            ['timer', 'المدة', a.length],
          ]}
        />
        <DetailSection title="الوصف">
          <DetailText>{a.about}</DetailText>
        </DetailSection>
        <DetailSection title="الشروط">
          <DetailList icon="check-20" tone="text-text-success" items={a.terms} />
        </DetailSection>
        <DetailSection title={a.weeks ? 'الأهداف' : 'المحاور'}>
          <DetailList icon="flag" tone="text-text-success" items={a.goals} />
        </DetailSection>
        {a.weeks > 0 && (
          <>
            <DetailSection title="طبيعة التدريب">
              <DetailList
                icon="presentation-20"
                tone="text-icon-default"
                items={['تعلم قائم على التطبيق العملي، مع ورش عمل وحلقات نقاش.']}
              />
            </DetailSection>
            <DetailSection title="المميزات">
              <DetailList
                icon="star"
                tone="text-theme-blue-text"
                items={[
                  a.kind === 'معسكر' ? 'مشروع تخرج متكامل' : 'تطبيق عملي في كل يوم',
                  'توجيه من خبراء تقنيين',
                  'ورش تفاعلية مع مختصين',
                ]}
              />
            </DetailSection>
          </>
        )}
        {a.jobs && (
          <DetailSection title="المسميات الوظيفية">
            <div className="flex flex-wrap gap-[8px]">
              {a.jobs.map((j) => (
                <StatusTag key={j} v="neutral" className="relative shrink-0 h-[24px]" t={[j]} />
              ))}
            </div>
          </DetailSection>
        )}
        {a.weeks > 0 && (
          <DetailSection title="الشهادة">
            <DetailText>شهادة حضور من أكاديمية طويق عند إنهاء {theKind[a.kind]}.</DetailText>
          </DetailSection>
        )}
        <div className="relative w-full shrink-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">هل لديك سؤال؟</p>
          <ListRow
            v="chevron-2"
            className="relative w-full shrink-0"
            t={['الأسئلة الشائعة', 'القبول والحضور والشهادات']}
            a={[[set('nav/faq-from', 'details'), go('64b-shared-faq', 'forward')]]}
          />
        </div>
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        {!joined && !applied && (
          <p className="w-full text-center text-[14px] font-normal leading-[20px] text-text-primary">{closesIn(a)}</p>
        )}
        <Button
          v="primary-default-full"
          className="relative w-full min-h-[48px] shrink-0"
          t={[joined ? 'تم التسجيل، عرض مواعيدي' : applied ? 'متابعة الطلب' : 'ابدأ التسجيل']}
          a={[
            [
              set('nav/form-from', 'details'),
              when(
                [joined, [go('63j-profile-appointments', 'forward')]],
                [applied, [go('20-applicant-tracker-nominated', 'forward')]],
                [
                  !!signed && !a.weeks,
                  [
                    set(mineKey(`joined/${a.id}`), true),
                    set('toast/title', 'تم تسجيلك'),
                    set('toast/body', `${a.date}، وتلقى الموعد في مواعيدك.`),
                    open('00c-shared-toastoverlay', 'fade'),
                  ],
                ],
                [eq(ref('user/home'), 'parent'), [go('48-parent-registerchild-default', 'forward')]],
                [eq(ref('user/home'), 'guest'), [set('nav/login-from', 'details'), open('sheet-09f-guest-loginrequired', 'sheet')]],
                [eq(ref('user/home'), 'new'), [go('16-applicant-profile-incomplete', 'forward')]],
                [true, [go('18-applicant-review-default', 'forward')]],
              ),
            ],
          ]}
        />
      </div>
    </Screen>
  );
}
