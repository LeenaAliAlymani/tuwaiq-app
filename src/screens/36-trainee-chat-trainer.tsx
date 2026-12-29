/** 36-Trainee-Chat-Trainer — Figma 167:2704 */
import { Art, Screen, ComposerField, ComposerSend, SentMessages, StatusBarSpace, Swap, Tap, img } from '../ui';
import { go, ref, when, eq } from '../lib/actions';

export default function Screen36TraineeChatTrainer() {
  return (
    <Screen name="36-trainee-chat-trainer" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute left-[-50px] bottom-[calc(124px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[60px] top-[calc(30px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center pt-[8px] pb-[8px] pr-[12px] pl-[12px]">
        <Tap
          className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center"
          on={[
            when([eq(ref('nav/chat-from'), 'contact'), [go('35-trainee-channels-default', 'back')]], [true, []]),
            when([eq(ref('nav/chat-from'), 'ticket'), [go('38-trainee-support-ticketreplied', 'back')]], [true, []]),
            when([eq(ref('nav/chat-from'), 'camp'), [go('28-trainee-bootcamp-overview', 'back')]], [true, []]),
            when([eq(ref('nav/chat-from'), 'parent-summary'), [go('47-parent-weeklysummary-default', 'back')]], [true, []]),
            when([eq(ref('nav/chat-from'), 'trainer'), [go('50-trainer-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/chat-from'), 'trainer-camp'), [go('50b-trainer-bootcamp-default', 'back')]], [true, []]),
          ]}
          label="رجوع"
        >
          <Art name="chevron-right-24" className="relative text-text-primary" />
        </Tap>
        <div className="relative w-[40px] shrink-0 h-[40px] bg-surface-motif rounded-full overflow-hidden">
          <Swap
            id={'36-trainee-chat-trainer/I167:2663;626:2462'}
            scale={[160, 160, 0.315, 0.315]}
            set="avatar-hair-male"
            init="الخيار=2"
            bind={{ الخيار: 'avatar2/hair-m' }}
            className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]"
          >
            <div className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]">
              <div
                className="absolute left-[0px] w-[50.4px] top-[0px] bottom-[0px]"
                style={{ background: `url(${img('hair-m-2')}) center / contain no-repeat` }}
              />
            </div>
          </Swap>
          <Swap
            id={'36-trainee-chat-trainer/I167:2663;675:3676'}
            scale={[160, 160, 0.315, 0.315]}
            set="avatar-eyes-plain"
            init="الخيار=5"
            bind={{ الخيار: 'avatar2/eyes' }}
            className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]"
          >
            <div className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]">
              <div className="absolute left-[0px] w-[50.4px] top-[0px] bottom-[0px]">
                <div className="absolute left-[27.5px] w-[3.31px] top-[30.8px] h-[1.84px] bg-[#ffffff] rounded-full" />
                <div className="absolute left-[20.11px] w-[2.98px] top-[30.8px] h-[1.84px] bg-[#ffffff] rounded-full" />
                <div
                  className="absolute left-[16.38px] w-[17.64px] top-[26.41px] h-[7.2px]"
                  style={{ background: `url(${img('face-eyes')}) 49.99% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
                />
              </div>
            </div>
          </Swap>
          <Swap
            id={'36-trainee-chat-trainer/I167:2663;626:2466'}
            scale={[160, 160, 0.315, 0.315]}
            set="avatar-mouth"
            init="الخيار=1"
            bind={{ الخيار: 'avatar2/mouth' }}
            className="absolute left-[-5.2px] w-[50.4px] top-[-5.18px] h-[50.4px]"
          >
            <div className="absolute left-[-5.2px] w-[50.4px] top-[-5.18px] h-[50.4px]">
              <div className="absolute left-[0px] w-[50.4px] top-[0px] bottom-[0px]">
                <div
                  className="absolute left-[19.85px] w-[10.71px] top-[32.04px] h-[3.97px]"
                  style={{ background: `url(${img('face-mouths')}) 0% 31.25% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
                />
              </div>
            </div>
          </Swap>
          <Swap
            id={'36-trainee-chat-trainer/I167:2663;626:2468'}
            scale={[160, 160, 0.315, 0.315]}
            set="avatar-accessory"
            init="الخيار=0"
            bind={{ الخيار: 'avatar2/accessory' }}
            className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]"
          >
            <div className="absolute left-[-5.2px] w-[50.4px] top-[-6.75px] h-[50.4px]">
              <div className="absolute left-[0px] w-[50.4px] top-[0px] bottom-[0px]" />
            </div>
          </Swap>
        </div>
        <div className="relative flex-1 min-w-0 flex flex-col items-start">
          <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">المدرب عبدالله</p>
          <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">آخر ظهور اليوم، 9:24 ص</p>
        </div>
      </div>
      <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[12px] items-start pt-[16px] pb-[24px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <p className="w-full shrink-0 text-center text-[12px] font-medium leading-[16px] text-text-secondary">اليوم</p>
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
          <div className="relative w-[264px] shrink-0 flex flex-col gap-[4px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-action-primary rounded-[16px]">
            <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-on-action">
              السلام عليكم، عندي سؤال عن المشروع 3.
            </p>
          </div>
          <p className="w-[264px] shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">9:12 ص</p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-end">
          <div className="relative w-[264px] shrink-0 flex flex-col gap-[4px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-primary">
              وعليكم السلام يا شهد، تفضلي.
            </p>
          </div>
          <p className="w-[264px] shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">9:20 ص</p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
          <div className="relative w-[264px] shrink-0 flex flex-col gap-[4px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-action-primary rounded-[16px]">
            <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-on-action">
              هل يكفي اختبار النموذج مع ثلاثة مشاركين؟
            </p>
          </div>
          <p className="w-[264px] shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">9:21 ص</p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-end">
          <div className="relative w-[264px] shrink-0 flex flex-col gap-[4px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-primary">
              نعم، ثلاثة تكفي للجولة الأولى. ركّزي على المهمة الأساسية.
            </p>
          </div>
          <p className="w-[264px] shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">9:24 ص</p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[4px] items-start">
          <div className="relative w-[264px] shrink-0 flex flex-col gap-[4px] items-start pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-action-primary rounded-[16px]">
            <p className="w-full shrink-0 text-right text-[16px] font-normal leading-[24px] text-text-on-action">شكرًا لك.</p>
          </div>
          <p className="w-[264px] shrink-0 text-right text-[12px] font-medium leading-[16px] text-text-secondary">9:25 ص</p>
        </div>
        <SentMessages />
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex gap-[8px] justify-start items-center pt-[12px] pb-[calc(12px+max(env(safe-area-inset-bottom),12px))] pr-[16px] pl-[16px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <Art name="clip" className="relative text-icon-default" />
        <div className="relative flex-1 min-w-0 min-h-[48px] flex justify-start items-center pr-[16px] pl-[16px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-strong">
          <ComposerField kind="chat" placeholder="اكتب رسالتك" />
        </div>
        <ComposerSend kind="chat" icon="send-48" />
      </div>
    </Screen>
  );
}
