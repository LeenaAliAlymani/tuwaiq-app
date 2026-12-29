/** Overlay / 27d-Trainee-AbsenceExcuse-Confirm — Figma 1838:40674 */
import { go } from '../lib/actions';
import { useField } from '../ui/Form';
import { ConfirmSheet } from '../ui/ConfirmSheet';

export default function Sheet27d() {
  const day = useField('27|يوم الغياب|الاثنين 14 ديسمبر', 'الاثنين 14 ديسمبر');
  const why = useField('27|سبب الغياب', 'مرضي');
  return (
    <ConfirmSheet
      name="sheet-27d-trainee-absenceexcuse-confirm"
      title="إرسال العذر؟"
      item={{ icon: 'calendar', title: `غياب ${day}`, text: `السبب: ${why}` }}
      text="راجع التفاصيل والمرفقات قبل الإرسال. يصلك إشعار بعد مراجعة العذر."
      yes="إرسال العذر"
      on={[go('27c-trainee-absenceexcuse-sent', 'forward')]}
    />
  );
}
