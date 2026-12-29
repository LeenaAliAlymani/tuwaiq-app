/** 51-Trainer-TraineeRecord-Default — Figma 169:3484 */
import { Art, MountainProgress, Screen, StatusBarSpace, Swap, Tap, img } from '../ui';
import { go, set } from '../lib/actions';
import { Button, ListRow, SectionHeader, StatusTag, TopBar } from '../design-system/components';

export default function Screen51TrainerTraineerecordDefault() {
  return (
    <Screen name="51-trainer-traineerecord-default" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[-49px] bottom-[calc(184px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-24px] top-[calc(44px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['سجل المتدرب']}
        a={[[go('52c-trainer-search-results', 'back')]]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
          <div className="relative w-[64px] shrink-0 h-[64px] bg-surface-motif rounded-full overflow-hidden">
            <Swap
              id={'51-trainer-traineerecord-default/I169:3405;626:2451'}
              scale={[160, 160, 0.4, 0.4]}
              set="avatar-hair-female"
              init="الخيار=1"
              bind={{ الخيار: 'avatar2/hair-f' }}
              className="absolute left-[0px] w-[64px] top-[-2.8px] h-[64px]"
            >
              <div className="absolute left-[0px] w-[64px] top-[-2.8px] h-[64px]">
                <div
                  className="absolute left-[0px] w-[64px] top-[0px] bottom-[0px]"
                  style={{ background: `url(${img('hair-f-1')}) center / contain no-repeat` }}
                />
              </div>
            </Swap>
            <Swap
              id={'51-trainer-traineerecord-default/I169:3405;626:2453'}
              scale={[160, 160, 0.4, 0.4]}
              set="avatar-eyes"
              init="الخيار=5"
              bind={{ الخيار: 'avatar2/eyes' }}
              className="absolute left-[0px] w-[64px] top-[-2.8px] h-[64px]"
            >
              <div className="absolute left-[0px] w-[64px] top-[-2.8px] h-[64px]">
                <div className="absolute left-[0px] w-[64px] top-[0px] bottom-[0px]">
                  <div className="absolute left-[34.93px] w-[4.21px] top-[38.31px] h-[2.33px] bg-[#ffffff] rounded-full" />
                  <div className="absolute left-[25.54px] w-[3.79px] top-[38.31px] h-[2.33px] bg-[#ffffff] rounded-full" />
                  <div
                    className="absolute left-[20.8px] w-[22.4px] top-[32.73px] h-[9.14px]"
                    style={{ background: `url(${img('face-eyes')}) 49.99% 69.19% / 300.03% 714.29% no-repeat`, mixBlendMode: 'multiply' }}
                  />
                </div>
              </div>
            </Swap>
            <Swap
              id={'51-trainer-traineerecord-default/I169:3405;626:2455'}
              scale={[160, 160, 0.4, 0.4]}
              set="avatar-mouth"
              init="الخيار=1"
              bind={{ الخيار: 'avatar2/mouth' }}
              className="absolute left-[0px] w-[64px] top-[-0.8px] h-[64px]"
            >
              <div className="absolute left-[0px] w-[64px] top-[-0.8px] h-[64px]">
                <div className="absolute left-[0px] w-[64px] top-[0px] bottom-[0px]">
                  <div
                    className="absolute left-[25.2px] w-[13.6px] top-[40.68px] h-[5.04px]"
                    style={{ background: `url(${img('face-mouths')}) 0% 31.25% / 300.03% 833.33% no-repeat`, mixBlendMode: 'multiply' }}
                  />
                </div>
              </div>
            </Swap>
            <Swap
              id={'51-trainer-traineerecord-default/I169:3405;626:2457'}
              scale={[160, 160, 0.4, 0.4]}
              set="avatar-accessory"
              init="الخيار=0"
              bind={{ الخيار: 'avatar2/accessory' }}
              className="absolute left-[0px] w-[64px] top-[-2.8px] h-[64px]"
            >
              <div className="absolute left-[0px] w-[64px] top-[-2.8px] h-[64px]">
                <div className="absolute left-[0px] w-[64px] top-[0px] bottom-[0px]" />
              </div>
            </Swap>
          </div>
          <div className="relative flex-1 min-w-0 flex flex-col gap-[4px] items-start">
            <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">شهد العتيبي</p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">رقم المتدرب TW-2048</p>
            <div className="relative w-full shrink-0 flex justify-start items-center">
              <StatusTag v="success" className="relative shrink-0 h-[24px]" t={['منضم']} />
            </div>
          </div>
        </div>
        <MountainProgress
          className="relative w-full h-[214px] shrink-0"
          percent={80}
          title={'قرّبت تكمّل'}
          subtitle={'باقي قطعة ويكتمل الجبل'}
        />
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center">
          <div className="relative flex-1 min-w-0 flex flex-col items-center pt-[12px] pb-[12px] pr-[8px] pl-[8px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">3%</p>
            <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">نسبة الغياب</p>
          </div>
          <div className="relative flex-1 min-w-0 flex flex-col items-center pt-[12px] pb-[12px] pr-[8px] pl-[8px] bg-surface-sheet rounded-[12px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
            <p className="w-full shrink-0 text-center text-[20px] font-bold leading-[28px] text-text-primary">2 من 3</p>
            <p className="w-full shrink-0 text-center text-[14px] font-normal leading-[20px] text-text-secondary">المشاريع</p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start pt-[8px] pb-[8px] pr-[16px] pl-[16px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
          <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">السجل المدني</p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">1098765432</p>
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">المعسكر</p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">تصميم تجربة المستخدم</p>
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">الجوال</p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">0550123456</p>
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">البريد</p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">shahad@example.com</p>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['واجب جديد']} />
          <Tap
            className="relative w-full shrink-0 flex gap-[8px] justify-start items-center pt-[12px] pb-[12px] pr-[16px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden"
            on={[set('nav/grading-from', 'record'), go('54-trainer-grading-inprogress', 'forward')]}
          >
            <div className="relative flex-1 min-w-0 flex flex-col items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">النموذج الأولي</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">
                المشروع 3، سُلّم اليوم 8:20 ص
              </p>
            </div>
            <div className="relative shrink-0 flex gap-[4px] justify-start items-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] bg-surface-warning rounded-full overflow-hidden">
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-warning">
                يحتاج تقييم
              </p>
            </div>
          </Tap>
          <Button
            v="primary-default-full"
            className="relative w-full min-h-[48px] shrink-0"
            t={['قيّم الواجب']}
            a={[[set('nav/grading-from', 'record'), go('54-trainer-grading-inprogress', 'forward')]]}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col gap-[8px] items-start">
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['الحضور']} />
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center pt-[12px] pb-[12px] pr-[16px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <div className="relative flex-1 min-w-0 flex flex-col items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الخميس 17 ديسمبر</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">8:55 ص إلى 3:05 م</p>
            </div>
            <div className="relative shrink-0 flex gap-[4px] justify-start items-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] bg-surface-success rounded-full overflow-hidden">
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-success">6 ساعات</p>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center pt-[12px] pb-[12px] pr-[16px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <div className="relative flex-1 min-w-0 flex flex-col items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الأربعاء 16 ديسمبر</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">8:50 ص إلى 3:00 م</p>
            </div>
            <div className="relative shrink-0 flex gap-[4px] justify-start items-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] bg-surface-success rounded-full overflow-hidden">
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-success">6 ساعات</p>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center pt-[12px] pb-[12px] pr-[16px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <div className="relative flex-1 min-w-0 flex flex-col items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الثلاثاء 15 ديسمبر</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">9:05 ص إلى 3:10 م</p>
            </div>
            <div className="relative shrink-0 flex gap-[4px] justify-start items-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] bg-surface-warning rounded-full overflow-hidden">
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-warning">
                تأخر 5 دقائق
              </p>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center pt-[12px] pb-[12px] pr-[16px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <div className="relative flex-1 min-w-0 flex flex-col items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الاثنين 14 ديسمبر</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">لم يُسجّل حضور</p>
            </div>
            <div className="relative shrink-0 flex gap-[4px] justify-start items-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] bg-surface-error rounded-full overflow-hidden">
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-error">غياب</p>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center pt-[12px] pb-[12px] pr-[16px] pl-[12px] bg-surface-sheet rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
            <div className="relative flex-1 min-w-0 flex flex-col items-start overflow-hidden">
              <p className="w-full shrink-0 text-right text-[16px] font-semibold leading-[24px] text-text-primary">الأحد 13 ديسمبر</p>
              <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">8:55 ص إلى 3:00 م</p>
            </div>
            <div className="relative shrink-0 flex gap-[4px] justify-start items-center pt-[6px] pb-[6px] pr-[10px] pl-[10px] bg-surface-success rounded-full overflow-hidden">
              <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-semibold leading-[20px] text-text-success">6 ساعات</p>
            </div>
          </div>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['المشاريع']} />
          <ListRow
            v="value-2"
            className="relative w-full shrink-0"
            t={['أبحاث المستخدم', 'سُلّم 1 ديسمبر', '95/100']}
            a={[[set('nav/grading-from', 'record'), go('54b-trainer-grading-graded', 'forward')]]}
          />
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <ListRow
            v="value-2"
            className="relative w-full shrink-0"
            t={['خريطة الرحلة', 'سُلّم 10 ديسمبر', '89/100']}
            a={[[set('nav/grading-from', 'record'), go('54b-trainer-grading-graded', 'forward')]]}
          />
        </div>
        <div className="relative w-full h-[24px] shrink-0 overflow-hidden" />
      </div>
    </Screen>
  );
}
