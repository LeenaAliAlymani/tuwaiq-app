/** 63l-Trainer-Profile-NoDependents — Figma 680:18106 */
import { useVar } from '../lib/store';
import { usePerson } from '../app/people';
import { Art, Screen, StatusBarSpace, TabBar, Tap } from '../ui';
import { go, set } from '../lib/actions';
import { AssistantButton, AvatarCharacter, Button, ListRow, SectionHeader } from '../design-system/components';

export default function Screen63lTrainerProfileNodependents() {
  const exec = useVar('user/home') === 'exec'; // التنفيذي ما عنده طلبات إجازة
  const who = usePerson();
  return (
    <Screen name="63l-trainer-profile-nodependents" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute right-[59px] bottom-[calc(36px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-44px] top-[calc(60px+var(--dt))] text-art-sky opacity-[0.7]" />
      <div className="relative w-full shrink-0 flex flex-col items-start">
        <StatusBarSpace />
        <div className="relative w-full min-h-[56px] shrink-0 flex gap-[8px] justify-start items-center pr-[20px] pl-[20px]">
          <p className="flex-1 min-w-0 text-right text-[24px] font-bold leading-[32px] text-text-primary">حسابي</p>
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center"
            on={[set('nav/settings-from', 'profile'), go('64-shared-settings-default', 'forward')]}
            label="الإعدادات"
          >
            <Art name="settings-2" className="relative text-text-primary" />
          </Tap>
        </div>
      </div>
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[8px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
          <AvatarCharacter
            v="default"
            className="relative w-[96px] shrink-0 h-[96px]"
            t={[
              '63l-trainer-profile-nodependents/I680:18122;626:2462',
              '63l-trainer-profile-nodependents/I680:18122;675:3676',
              '63l-trainer-profile-nodependents/I680:18122;626:2466',
              '63l-trainer-profile-nodependents/I680:18122;626:2468',
            ]}
          />
          <div className="relative flex-1 min-w-0 flex flex-col items-start">
            <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">{who.name}</p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">{who.email}</p>
            <div className="relative w-[8px] h-[8px] shrink-0 overflow-hidden" />
            <Button
              v="soft-default-compact"
              className="relative w-[160px] min-h-[44px] shrink-0"
              t={['خصّص شخصيتك']}
              a={[[go('63c-avatar-0-start', 'fade')]]}
            />
          </div>
          <Art name="pencil-2" className="absolute right-[66px] top-[68px]" />
          <Tap
            className="absolute right-[60px] w-[44px] top-[62px] h-[44px] overflow-hidden"
            on={[go('63c-avatar-0-start', 'fade')]}
            label="تعديل الشخصية"
          ></Tap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['ملفي الشخصي']} />
          <ListRow
            v="chevron-13"
            className="relative w-full shrink-0"
            t={['الإنجازات']}
            a={[[go('63h-profile-achievements', 'forward')]]}
          />
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <ListRow v="chevron-14" className="relative w-full shrink-0" t={['التحديثات']} a={[[go('63i-profile-updates', 'forward')]]} />
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <ListRow v="chevron-15" className="relative w-full shrink-0" t={['المواعيد']} a={[[go('63j-profile-appointments', 'forward')]]} />
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <ListRow
            v="chevron-16"
            className="relative w-full shrink-0"
            t={['المفضلة']}
            a={[[set('nav/favorites-from', 'profile'), go('14-visitor-favorites-default', 'forward')]]}
          />
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <ListRow
            v="chevron-17"
            className="relative w-full shrink-0"
            t={['السيرة الذاتية']}
            a={[[go('63k-profile-cv-shahad', 'forward')]]}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['الحساب']} />
          <ListRow
            v="chevron-19"
            className="relative w-full shrink-0"
            t={['البيانات الشخصية']}
            a={[[go('63d-shared-personaldata-abdullah', 'forward')]]}
          />
          {!exec && (
            <>
              <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
              <ListRow
                v="chevron-20"
                className="relative w-full shrink-0"
                t={['طلبات الإجازة']}
                a={[[set('nav/leave-from', 'profile'), go('57-trainer-leaverequest-tracking', 'forward')]]}
              />
            </>
          )}
        </div>
        <div className="relative w-full h-[168px] shrink-0 overflow-hidden" />
      </div>
      <AssistantButton
        v="default"
        className="absolute left-[20px] w-[56px] bottom-[calc(96px+var(--sab))] h-[56px]"
        a={[[set('nav/assistant-from', 'profile'), go('70-trainer-assistant-start', 'forward')]]}
      />
      <TabBar
        active={3}
        items={[
          { label: 'الرئيسية', icon: 'house', on: [] },
          { label: 'اكتشف', icon: 'compass', on: [] },
          { label: 'مبادراتي', icon: 'route', on: [] },
          { label: 'حسابي', icon: 'user', on: [] },
        ]}
      />
    </Screen>
  );
}
