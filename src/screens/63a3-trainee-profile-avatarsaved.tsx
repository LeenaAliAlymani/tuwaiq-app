/** 63a3-Trainee-Profile-AvatarSaved — Figma 628:29172 */
import { Art, After, Screen, StatusBarSpace, TabBar, Tap } from '../ui';
import { go, ref, set, when, eq, neq, and } from '../lib/actions';
import { AssistantButton, AvatarCharacter, Button, ConfirmationToast, ListRow, SectionHeader } from '../design-system/components';

export default function Screen63a3TraineeProfileAvatarsaved() {
  return (
    <Screen name="63a3-trainee-profile-avatarsaved" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <After seconds={2.2} on={[go('63a-trainee-profile-star', 'fade')]} />
      <Art name="pixel-stairs" className="absolute right-[59px] bottom-[calc(36px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[-44px] top-[calc(60px+var(--dt))] text-art-sky opacity-[0.7]" />
      <div className="relative w-full shrink-0 flex flex-col items-start">
        <StatusBarSpace />
        <div className="relative w-full min-h-[56px] shrink-0 flex gap-[8px] justify-start items-center pr-[20px] pl-[20px]">
          <p className="flex-1 min-w-0 text-right text-[24px] font-bold leading-[32px] text-text-primary">حسابي</p>
          <Tap
            className="relative w-[44px] shrink-0 h-[44px] flex justify-center items-center"
            on={[set('user/home', 'trainee'), set('nav/settings-from', 'trainee'), go('64-shared-settings-default', 'forward')]}
            label="الإعدادات"
          >
            <Art name="settings-2" className="relative text-text-primary" />
          </Tap>
        </div>
      </div>
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[8px] pr-[20px] pl-[20px] overflow-y-auto overscroll-contain scrollbar-none">
        <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
          <AvatarCharacter
            v="default-3"
            className="relative w-[96px] shrink-0 h-[96px]"
            t={[
              '63a3-trainee-profile-avatarsaved/I628:29188;626:2451',
              '63a3-trainee-profile-avatarsaved/I628:29188;626:2453',
              '63a3-trainee-profile-avatarsaved/I628:29188;626:2455',
              '63a3-trainee-profile-avatarsaved/I628:29188;626:2457',
            ]}
            a={[[set('user/home', 'trainee'), go('63c-avatar-0-start', 'fade')]]}
          />
          <div className="relative flex-1 min-w-0 flex flex-col items-start">
            <p className="w-full shrink-0 text-right text-[20px] font-bold leading-[28px] text-text-primary">شهد العتيبي</p>
            <p className="w-full shrink-0 text-right text-[14px] font-normal leading-[20px] text-text-secondary">shahad@example.com</p>
            <div className="relative w-[8px] h-[8px] shrink-0 overflow-hidden" />
            <Button
              v="soft-default-compact"
              className="relative w-[160px] min-h-[44px] shrink-0"
              t={['خصّص شخصيتك']}
              a={[[set('user/home', 'trainee'), go('63c-avatar-0-start', 'fade')]]}
            />
          </div>
          <Art name="pencil-2" className="absolute right-[66px] top-[68px]" />
          <Tap
            className="absolute right-[60px] w-[44px] top-[62px] h-[44px] overflow-hidden"
            on={[set('user/home', 'trainee'), go('63c-avatar-0-start', 'fade')]}
            label="تعديل الشخصية"
          ></Tap>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['ملفي الشخصي']} />
          <ListRow
            v="chevron-13"
            className="relative w-full shrink-0"
            t={['الإنجازات']}
            a={[
              [
                set('user/home', 'trainee'),
                set('profile/name-ar', 'شهد العتيبي'),
                set('profile/name-en', 'Shahad Alotaibi'),
                go('63h4-trainee-achievements-starofweek', 'forward'),
              ],
            ]}
          />
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <ListRow
            v="chevron-14"
            className="relative w-full shrink-0"
            t={['التحديثات']}
            a={[[set('user/home', 'trainee'), go('63i-profile-updates', 'forward')]]}
          />
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <ListRow
            v="chevron-15"
            className="relative w-full shrink-0"
            t={['المواعيد']}
            a={[[set('user/home', 'trainee'), go('63j-profile-appointments', 'forward')]]}
          />
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <ListRow
            v="chevron-16"
            className="relative w-full shrink-0"
            t={['المفضلة']}
            a={[[set('user/home', 'trainee'), set('nav/favorites-from', 'trainee'), go('14-visitor-favorites-default', 'forward')]]}
          />
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <ListRow
            v="chevron-17"
            className="relative w-full shrink-0"
            t={['السيرة الذاتية']}
            a={[[set('user/home', 'trainee'), go('63k-profile-cv-shahad', 'forward')]]}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <SectionHeader v="off" className="relative w-full min-h-[44px] shrink-0" t={['الحساب']} />
          <ListRow
            v="chevron-19"
            className="relative w-full shrink-0"
            t={['البيانات الشخصية']}
            a={[[set('user/home', 'trainee'), go('63d-shared-personaldata-shahad', 'forward')]]}
          />
        </div>
        <div className="relative w-full h-[168px] shrink-0 overflow-hidden" />
      </div>
      <AssistantButton
        v="default"
        className="absolute left-[20px] w-[56px] bottom-[calc(96px+var(--sab))] h-[56px]"
        a={[[set('user/home', 'trainee'), set('nav/assistant-from', 'trainee-profile'), go('70-trainee-assistant-start', 'forward')]]}
      />
      <TabBar
        active={3}
        items={[
          {
            label: 'الرئيسية',
            icon: 'house',
            on: [
              when([eq(ref('user/home'), 'guest'), [go('09-guest-home', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainee'), [go('23-trainee-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'parent'), [go('44-shared-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainer'), [go('50-trainer-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'graduate'), [go('39-graduate-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'exec'), [go('59-executive-home-default', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'applicant'), [go('20b-applicant-home-status', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'dependent'), [go('49-dependent-home-under18-assumption', 'fade')]], [true, []]),
            ],
          },
          { label: 'اكتشف', icon: 'compass', on: [set('user/home', 'trainee'), go('10-visitor-activities-all', 'fade')] },
          {
            label: 'مبادراتي',
            icon: 'route',
            on: [
              when([eq(ref('user/home'), 'guest'), [go('09d-guest-journeys', 'fade')]], [true, []]),
              when([eq(ref('user/home'), 'trainee'), [go('63b2-trainee-journeys-shahad', 'fade')]], [true, []]),
              when(
                [and(neq(ref('user/home'), 'guest'), neq(ref('user/home'), 'trainee')), [go('63b-shared-journeys-default', 'fade')]],
                [true, []],
              ),
            ],
          },
          { label: 'حسابي', icon: 'user', on: [] },
        ]}
      />
      <ConfirmationToast
        v="default"
        className="absolute left-[20px] right-[20px] top-[calc(62px+var(--dt))] min-h-[60px]"
        t={['حُفظت شخصيتك', 'تشوفها في حسابك وفي الرئيسية.']}
      />
    </Screen>
  );
}
