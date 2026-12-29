/** 63c-Avatar-0-UploadMenu — Figma 627:29791 */
import { Art, Screen, StatusBarSpace, Symbol, Tap } from '../ui';
import { go, ref, when, eq } from '../lib/actions';
import { AvatarCharacter, ListRow, TopBar } from '../design-system/components';

export default function Screen63cAvatar0Uploadmenu() {
  return (
    <Screen name="63c-avatar-0-uploadmenu" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[-11px] bottom-0 text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar v="none" className="relative w-full min-h-[56px] shrink-0" t={['شخصيتي']} a={[[go('63c-avatar-0-start', 'back')]]} />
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
                '63c-avatar-0-uploadmenu/I627:29803;626:2451',
                '63c-avatar-0-uploadmenu/I627:29803;626:2453',
                '63c-avatar-0-uploadmenu/I627:29803;626:2455',
                '63c-avatar-0-uploadmenu/I627:29803;626:2457',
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
                '63c-avatar-0-uploadmenu/I627:29800;626:2462',
                '63c-avatar-0-uploadmenu/I627:29800;675:3676',
                '63c-avatar-0-uploadmenu/I627:29800;626:2466',
                '63c-avatar-0-uploadmenu/I627:29800;626:2468',
              ]}
            />
            <p className="shrink-0 text-right whitespace-nowrap text-[16px] font-semibold leading-[24px] text-text-primary">ذكر</p>
          </Tap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-end pt-[6px] pb-[6px] pr-[16px] pl-[16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <ListRow v="chevron-21" className="relative w-full shrink-0" t={['أو ارفع صورتك', 'من ألبومك أو صوّرها الآن']} />
        </div>
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
      <Tap
        className="absolute left-[calc(50%-119px)] w-[238px] top-[calc(440px+var(--dt))] flex flex-col items-center pt-[10px] pb-[10px]"
        dir="ltr"
        on={[
          when(
            [eq(ref('user/home'), 'trainee'), [go('63a3-trainee-profile-avatarsaved', 'fade')]],
            [true, [go('63e2-parent-profile-avatarsaved', 'fade')]],
          ),
        ]}
      >
        <div className="absolute left-[0px] w-[238px] top-[0px] bottom-[0px]">
          <div
            className="absolute left-[0px] w-[238px] top-[0px] bottom-[0px] bg-ios-material/86 rounded-[34px] backdrop-blur-[12px] overflow-hidden"
            style={{ boxShadow: '0px 8px 48px 0px #00000040' }}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-center pr-[16px] pl-[16px]">
          <div className="relative w-full shrink-0 flex gap-[6px] items-center pr-[8px] pl-[6px]">
            <div className="relative flex-1 min-w-0 flex gap-[8px] items-center">
              <span className="w-[28px] shrink-0 grid place-items-center text-ios-label">
                <Symbol name="image" size={18.36} />
              </span>
              <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] justify-center items-start pt-[10px] pb-[10px]">
                <p className="w-full shrink-0 text-left font-system text-[17px] font-normal leading-[20px] text-ios-label tracking-[-0.43px]">
                  Photo Library
                </p>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[6px] items-center pr-[8px] pl-[6px]">
            <div className="relative flex-1 min-w-0 flex gap-[8px] items-center">
              <span className="w-[28px] shrink-0 grid place-items-center text-ios-label">
                <Symbol name="camera" size={18.36} />
              </span>
              <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] justify-center items-start pt-[10px] pb-[10px]">
                <p className="w-full shrink-0 text-left font-system text-[17px] font-normal leading-[20px] text-ios-label tracking-[-0.43px]">
                  Take Photo or Video
                </p>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[6px] items-center pr-[8px] pl-[6px]">
            <div className="relative flex-1 min-w-0 flex gap-[8px] items-center">
              <span className="w-[28px] shrink-0 grid place-items-center text-ios-label">
                <Symbol name="folder" size={18.36} />
              </span>
              <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] justify-center items-start pt-[10px] pb-[10px]">
                <p className="w-full shrink-0 text-left font-system text-[17px] font-normal leading-[20px] text-ios-label tracking-[-0.43px]">
                  Choose Files
                </p>
              </div>
            </div>
          </div>
        </div>
      </Tap>
    </Screen>
  );
}
