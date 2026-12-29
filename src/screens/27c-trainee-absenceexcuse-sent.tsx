/** 27c-Trainee-AbsenceExcuse-Sent — Figma 611:27784 */
import { Art, After, Screen, StatusBarSpace } from '../ui';
import { AttendanceWeek } from '../ui/AttendanceWeek';
import { go, set } from '../lib/actions';
import { ConfirmationToast, TopBar } from '../design-system/components';

export default function Screen27cTraineeAbsenceexcuseSent() {
  return (
    <Screen name="27c-trainee-absenceexcuse-sent" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <After seconds={2.4} on={[set('attendance/excuse', 'sent'), go('26-trainee-attendancelog-default', 'fade')]} />
      <Art name="pixel-stairs" className="absolute left-[-24px] bottom-[calc(76px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[14px] top-[calc(20px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['سجل الحضور']}
        a={[[set('attendance/excuse', 'sent'), go('26-trainee-attendancelog-default', 'back')]]}
      />
      <AttendanceWeek excused />
      <ConfirmationToast
        v="default"
        className="absolute left-[20px] right-[20px] top-[calc(62px+var(--dt))] min-h-[60px]"
        t={['وصلنا عذرك', 'نراجعه ونرسل لك إشعار بالنتيجة.']}
      />
    </Screen>
  );
}
