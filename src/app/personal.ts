/** حفظ نماذج البيانات: يتحقق من الحقول، ثم يحدّث صاحبها في كل التطبيق */
import { call, go, open, set, type Action } from '../lib/actions';
import { getState, setVar, update } from '../lib/store';
import { field, useField } from '../ui/Form';
import { editPerson, lookOf, people, personOf, type PersonId } from './people';
import { run } from './runner';

const warn = (title: string, body: string) => {
  run([set('toast/title', title), set('toast/body', body), open('00d-shared-toastoverlay-warning', 'fade')]);
  return false as const;
};
/** يوقف الإرسال إذا فيه حقل مطلوب فاضي، ويقول أي حقل */
export const required = (fields: [id: string, initial: string, title: string][], body: string) =>
  call(() => {
    const empty = fields.find(([id, initial]) => !field(id, initial).trim());
    if (empty) return warn(empty[2], body);
  });
const phoneOk = (v: string) => /^0?5\d{8}$/.test(v.replace(/\s/g, ''));
const mailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
const dropFields = (prefix: string) =>
  update({ fields: Object.fromEntries(Object.entries(getState().fields).filter(([k]) => !k.startsWith(prefix))) });

/* ───── البيانات الشخصية ───── */
export const clearPersonal = (id: PersonId) => dropFields(`63|${id}|`);
export const savePersonal = (id: PersonId): Action[] => [
  call(() => {
    const now = personOf(id);
    const get = (label: string, initial: string) => field(`63|${id}|${label}`, initial).trim();
    const name = get('الاسم الكامل بالعربية', now.name);
    const en = get('الاسم الكامل بالإنجليزية', now.en);
    const phone = get('رقم الجوال', now.phone);
    const email = get('البريد الإلكتروني', now.email);
    if (!name || !en) return warn('اكتب اسمك كامل', 'الاسم بالعربي والإنجليزي مطلوبين.');
    if (!phoneOk(phone)) return warn('راجع رقم الجوال', 'يبدأ بـ5 ويتكون من 9 أرقام.');
    if (!mailOk(email)) return warn('راجع البريد الإلكتروني', 'مثال: name@example.com');
    editPerson(id, { name, en, phone: phone.replace(/^0/, ''), email });
    clearPersonal(id);
  }),
  set('toast/title', 'حُفظت بياناتك'),
  set('toast/body', 'التعديلات ظهرت في حسابك.'),
  go('63-shared-profile-roleswitcher', 'fade'),
  open('00c-shared-toastoverlay', 'fade'),
];

/* ───── إنشاء حساب ───── */
export type RegisterKey = 'name' | 'nid' | 'phone' | 'email';
export const registerField = (k: RegisterKey) => `08|${k}`;
export function useRegisterErrors(): Record<RegisterKey, string> {
  const [name, nid, phone, email] = [
    useField(registerField('name')),
    useField(registerField('nid')),
    useField(registerField('phone')),
    useField(registerField('email')),
  ];
  return {
    name: name.trim().split(/\s+/).length > 1 ? '' : 'اكتب اسمك الكامل.',
    nid: /^[12]\d{9}$/.test(nid.trim()) ? '' : 'أدخل رقم الهوية أو الإقامة، من 10 أرقام.',
    phone: /^5\d{8}$/.test(phone.trim()) ? '' : 'أدخل 9 أرقام تبدأ بـ 5.',
    email: mailOk(email) ? '' : 'أدخل بريدًا صحيحًا، مثل name@example.com',
  };
}
export function saveRegister() {
  const get = (k: RegisterKey) => field(registerField(k)).trim();
  // الاسم الإنجليزي يُكتب لاحقًا من البيانات الشخصية إذا تغيّر الاسم
  const name = get('name');
  editPerson('dima', { name, phone: get('phone'), email: get('email'), en: name === people.dima.name ? people.dima.en : '' });
}

/* ───── إضافة تابع ───── */
const child = (label: string, initial: string) => field(`45|${label}|${initial}`, initial).trim();
export const saveChild: Action[] = [
  call(() => {
    const first = child('الاسم بالعربية', 'فهد');
    const father = child('اسم الأب بالعربية', 'عبدالله');
    const family = child('اسم العائلة بالعربية', 'العمري');
    const nid = child('رقم الهوية / الإقامة', '1122334455');
    if (!first || !father || !family) return warn('أكمل الاسم', 'اسم التابع والأب والعائلة مطلوبين.');
    if (!/^[12]\d{9}$/.test(nid)) return warn('راجع رقم الهوية', 'يبدأ بـ1 أو 2 ويتكون من 10 أرقام.');
    if (!phoneOk(child('رقم الجوال', '551234567'))) return warn('راجع رقم الجوال', 'يبدأ بـ5 ويتكون من 9 أرقام.');
    if (getState().vars['form/relation-other'] && !field('45|صلة أخرى').trim()) return warn('اكتب صلة القرابة', 'مثال: أخ، عم، جد.');
    const female = field('45|الجنس', 'ذكر') === 'أنثى';
    const look = lookOf('fahad');
    editPerson('fahad', {
      name: `${first} ${family}`,
      en: `${child('الاسم بالإنجليزية', 'Fahad')} ${child('اسم العائلة بالإنجليزية', 'Alomari')}`,
      look: look.female === female ? look : { hair: female ? '3' : '2', eyes: '5', mouth: '1', accessory: '0', female },
    });
    setVar('dependent/theme-saved', String(getState().vars['dependent/theme'] ?? '1'));
    setVar('dependent/fahad-linked', true);
    setVar('toast/title', 'أُضيف التابع');
    setVar('toast/body', `حفظنا بيانات ${first}، وتقدر تسجّل له في برنامج الحين.`);
  }),
  go('46a-parent-childprofile-new', 'forward'),
  open('00c-shared-toastoverlay', 'fade'),
];
