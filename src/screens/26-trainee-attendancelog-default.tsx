/** 26-Trainee-AttendanceLog-Default — Figma 166:2235 */
import { Art, Screen, StatusBarSpace } from '../ui';
import { AttendanceWeek } from '../ui/AttendanceWeek';
import { go, when, ref, eq } from '../lib/actions';
import { TopBar } from '../design-system/components';

export default function Screen26TraineeAttendancelogDefault() {
  return (
    <Screen name="26-trainee-attendancelog-default" size="wide" layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-stairs" className="absolute left-[-24px] bottom-[calc(76px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-wave" className="absolute left-[14px] top-[calc(20px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['سجل الحضور']}
        a={[
          [
            when([eq(ref('nav/attendance-from'), 'trainee'), [go('23-trainee-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/attendance-from'), 'new'), [go('23n-newuser-home-firstday', 'back')]], [true, []]),
            when([eq(ref('nav/attendance-from'), 'journeys'), [go('63b-shared-journeys-default', 'back')]], [true, []]),
            when([eq(ref('nav/attendance-from'), 'camp'), [go('28-trainee-bootcamp-overview', 'back')]], [true, []]),
            when([eq(ref('nav/attendance-from'), 'noura'), [go('69a-themes-dependenthome-noura', 'back')]], [true, []]),
            when([eq(ref('nav/attendance-from'), 'fahad'), [go('69b-themes-dependenthome-fahad', 'back')]], [true, []]),
            when([eq(ref('nav/attendance-from'), 'timer'), [go('23b-trainee-home-sessiontimer', 'back')]], [true, []]),
            when([eq(ref('nav/attendance-from'), 'assistant'), [go('70b-shared-assistant-answer', 'back')]], [true, []]),
            when([eq(ref('nav/attendance-from'), 'record'), [go('51-trainer-traineerecord-default', 'back')]], [true, []]),
          ],
        ]}
      />
      <AttendanceWeek />
    </Screen>
  );
}
