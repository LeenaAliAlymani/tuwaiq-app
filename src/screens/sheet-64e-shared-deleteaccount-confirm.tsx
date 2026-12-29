/** Overlay / 64e-Shared-DeleteAccount-Confirm — Figma 1838:40833 */
import { forgetMe } from '../app/activity';
import { call, go } from '../lib/actions';
import { ConfirmSheet } from '../ui/ConfirmSheet';

export default function Sheet64e() {
  return (
    <ConfirmSheet
      name="sheet-64e-shared-deleteaccount-confirm"
      title="حذف الحساب"
      question="هل تريد حذف حسابك؟"
      text="ستفقد بياناتك وتسجيلاتك نهائيًا، ولا يمكن التراجع بعد الحذف."
      yes="نعم، احذف الحساب"
      on={[call(forgetMe), go('07-login-default', 'fade')]}
    />
  );
}
