/** 63k-Profile-CV-Shahad — Figma 650:31198 */
import { usePerson } from '../app/people';
import { cvs } from '../data/cv';
import { useVar } from '../lib/store';
import { EmptyNote, useIsNew } from '../ui/EmptyNote';
import { Art, Screen, StatusBarSpace, Tap } from '../ui';
import { go, when, url, ref, eq } from '../lib/actions';
import { AvatarCharacter, StatusTag, TopBar } from '../design-system/components';

export default function Screen63kProfileCvShahad() {
  const isNew = useIsNew();
  const who = usePerson();
  const cv = cvs[String(useVar('user/home'))] ?? cvs.trainee;
  return (
    <Screen name="63k-profile-cv-shahad" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[59px] bottom-[calc(36px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-44px] top-[calc(60px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['السيرة الذاتية']}
        a={[
          [
            when(
              [eq(ref('user/home'), 'trainee'), [go('63a-trainee-profile-star', 'back')]],
              [true, [go('63-shared-profile-roleswitcher', 'back')]],
            ),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[12px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        {isNew ? (
          <EmptyNote title="سيرتك فاضية حتى الآن" text="تكتمل تلقائيًا مع كل معسكر أو برنامج تنهيه، وتقدر تعدلها على الموقع." />
        ) : (
          <>
            <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
              <AvatarCharacter
                v="default-8"
                className="relative w-[96px] shrink-0 h-[96px]"
                t={[
                  '63k-profile-cv-shahad/I650:31438;626:2451',
                  '63k-profile-cv-shahad/I650:31438;626:2453',
                  '63k-profile-cv-shahad/I650:31438;626:2455',
                  '63k-profile-cv-shahad/I650:31438;626:2457',
                ]}
              />
              <div className="relative flex-1 min-w-0 flex flex-col items-start">
                <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">{who.name}</p>
                <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{cv.title}</p>
              </div>
            </div>
            <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">نبذة</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{cv.about}</p>
            </div>
            <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">المهارات</p>
              <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
                {cv.skills.map((k) => (
                  <StatusTag key={k} v="brand" className="relative shrink-0 h-[24px]" t={[k]} />
                ))}
              </div>
            </div>
            <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{cv.section}</p>
              {cv.items.map(([title, text]) => (
                <div key={title} className="relative w-full shrink-0">
                  <p className="w-full text-right text-[16px] font-semibold leading-[24px] text-text-primary">{title}</p>
                  <p className="w-full text-right text-[14px] font-normal leading-[20px] text-text-secondary">{text}</p>
                </div>
              ))}
            </div>
            {cv.study && (
              <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start pt-[16px] pb-[16px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
                <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">التعليم</p>
                <div className="relative w-full shrink-0 flex flex-col items-end overflow-hidden">
                  <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">{cv.study[0]}</p>
                  <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{cv.study[1]}</p>
                </div>
              </div>
            )}
          </>
        )}
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
      <div className="relative w-full shrink-0 bleed-bar pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <Tap
          className="relative w-full min-h-[48px] flex gap-[8px] justify-center items-center bg-action-primary rounded-[12px]"
          on={[url('https://tuwaiq.edu.sa/')]}
        >
          <Art name="globe-20" className="relative text-text-on-action" />
          <p className="whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-on-action">تعديل السيرة على الموقع</p>
        </Tap>
      </div>
    </Screen>
  );
}
