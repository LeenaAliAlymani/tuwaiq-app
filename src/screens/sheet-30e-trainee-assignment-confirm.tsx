/** Overlay / 30e-Trainee-Assignment-Confirm — Figma 1838:40757 */
import { go } from '../lib/actions';
import { ConfirmSheet } from '../ui/ConfirmSheet';

export default function Sheet30e() {
  return (
    <ConfirmSheet
      name="sheet-30e-trainee-assignment-confirm"
      title="تسليم المشروع؟"
      item={{ icon: 'file-text', title: 'النموذج الأولي', text: 'آخر موعد الأربعاء 23 ديسمبر، 11:59 م' }}
      text="راجع الروابط والملفات قبل التسليم. يمكنك التعديل حتى موعد التسليم."
      yes="تسليم المشروع"
      on={[go('30d-trainee-assignment-submitted', 'forward')]}
    />
  );
}
