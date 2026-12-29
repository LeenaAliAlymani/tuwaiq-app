/** 63c-Avatar-0-Start — Figma 627:29662 */
import { Art, Screen, StatusBarSpace, Tap } from '../ui';
import { go, ref, when, eq } from '../lib/actions';
import { AvatarCharacter, ListRow, TopBar } from '../design-system/components';

export default function Screen63cAvatar0Start() {
  return (
    <Screen name="63c-avatar-0-start" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[-11px] bottom-0 text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['شخصيتي']}
        a={[
          [
            when(
              [eq(ref('user/home'), 'trainee'), [go('63a-trainee-profile-star', 'back')]],
              [true, [go('63-shared-profile-roleswitcher', 'back')]],
            ),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[16px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">كيف تحب تظهر؟</p>
        <div className="relative w-full shrink-0 flex gap-[12px] justify-end items-start overflow-hidden">
          <Tap
            className="relative flex-1 min-w-0 flex flex-col gap-[12px] items-center pt-[20px] pb-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[go('63c-avatar-female-1-hair', 'fade')]}
          >
            <AvatarCharacter
              v="default-4"
              className="relative w-[120px] h-[120px] shrink-0"
              t={[
                '63c-avatar-0-start/I627:29767;626:2451',
                '63c-avatar-0-start/I627:29767;626:2453',
                '63c-avatar-0-start/I627:29767;626:2455',
                '63c-avatar-0-start/I627:29767;626:2457',
              ]}
            />
            <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">أنثى</p>
          </Tap>
          <Tap
            className="relative flex-1 min-w-0 flex flex-col gap-[12px] items-center pt-[20px] pb-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[go('63c-avatar-male-1-hair', 'fade')]}
          >
            <AvatarCharacter
              v="default-5"
              className="relative w-[120px] h-[120px] shrink-0"
              t={[
                '63c-avatar-0-start/I627:29753;626:2462',
                '63c-avatar-0-start/I627:29753;675:3676',
                '63c-avatar-0-start/I627:29753;626:2466',
                '63c-avatar-0-start/I627:29753;626:2468',
              ]}
            />
            <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">ذكر</p>
          </Tap>
        </div>
        <Tap
          className="relative w-full shrink-0 flex flex-col items-end pt-[6px] pb-[6px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
          on={[go('63c-avatar-0-uploadmenu', 'fade')]}
        >
          <ListRow v="chevron-21" className="relative w-full shrink-0" t={['أو ارفع صورتك', 'من ألبومك أو صوّرها الآن']} />
        </Tap>
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
