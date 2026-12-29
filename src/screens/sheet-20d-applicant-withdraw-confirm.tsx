/** Overlay / 20d-Applicant-Withdraw-Confirm — Figma 1838:40798 */
import { useRegistered } from '../app/activity';
import { go, open, set } from '../lib/actions';
import { ConfirmSheet } from '../ui/ConfirmSheet';

export default function Sheet20d() {
  const a = useRegistered();
  return (
    <ConfirmSheet
      name="sheet-20d-applicant-withdraw-confirm"
      title="سحب التسجيل"
      question="هل تريد سحب تسجيلك؟"
      text={`ستفقد مكانك في ${a.title}، وتحتاج إلى التسجيل من جديد إذا غيّرت رأيك.`}
      yes="نعم، اسحب التسجيل"
      on={[
        set('user/home', 'new'),
        set('toast/title', 'سُحب تسجيلك'),
        set('toast/body', 'تقدر تسجّل من جديد متى ما حبيت.'),
        go('10-visitor-activities-all', 'fade'),
        open('00c-shared-toastoverlay', 'fade'),
      ]}
    />
  );
}
