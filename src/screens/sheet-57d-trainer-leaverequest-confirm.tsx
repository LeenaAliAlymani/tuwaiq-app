/** Overlay / 57d-Trainer-LeaveRequest-Confirm — Figma 1838:40716 */
import { go, set } from '../lib/actions';
import { useLeave } from '../ui/LeaveRequest';
import { ConfirmSheet } from '../ui/ConfirmSheet';

export default function Sheet57d() {
  const leave = useLeave();
  return (
    <ConfirmSheet
      name="sheet-57d-trainer-leaverequest-confirm"
      title="إرسال طلب الإجازة؟"
      item={{ icon: 'calendar', title: leave.type, text: leave.when }}
      text="راجع التاريخ والسبب قبل الإرسال. تتابع حالة الطلب من صفحة طلبات الإجازة."
      yes="إرسال الطلب"
      on={[set('leave/sent', true), go('57c-trainer-leaverequest-sent', 'forward')]}
    />
  );
}
