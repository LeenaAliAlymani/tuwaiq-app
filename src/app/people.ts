/** أصحاب الحسابات: بياناتهم الأساسية، وما يعدّله المستخدم يُحفظ لكل شخص على حدة ويظهر في كل الشاشات */
import { getState, read, setVar, update, useStore, type Look, type PersonEdit, type State } from '../lib/store';

export type PersonId = 'shahad' | 'dima' | 'reem' | 'noura' | 'fahad' | 'abdullah' | 'sultan';
interface Person {
  name: string;
  /** الاسم كما يُنادى به */
  first: string;
  en: string;
  email?: string;
  phone?: string;
  look: Look;
}

const face = (female: boolean): Look => ({ hair: female ? '1' : '2', eyes: '5', mouth: '1', accessory: '0', female });
export const people: Record<PersonId, Person> = {
  shahad: {
    name: 'شهد العتيبي',
    first: 'شهد',
    en: 'Shahad Alotaibi',
    email: 'shahad@example.com',
    phone: '550123456',
    look: face(true),
  },
  /** المستخدمة الجديدة: من إنشاء الحساب إلى القبول */
  dima: {
    name: 'ديما الحربي',
    first: 'ديما',
    en: 'Dima Alharbi',
    email: 'dima@example.com',
    phone: '550123456',
    look: face(true),
  },
  reem: {
    name: 'ريم القحطاني',
    first: 'ريم',
    en: 'Reem Alqahtani',
    email: 'reem@example.com',
    phone: '553456789',
    look: face(true),
  },
  noura: { name: 'نورة العمري', first: 'نورة', en: 'Noura Alomari', look: face(true) },
  fahad: { name: 'فهد العمري', first: 'فهد', en: 'Fahad Alomari', look: face(false) },
  abdullah: {
    name: 'عبدالله العمري',
    first: 'عبدالله',
    en: 'Abdullah Alomari',
    email: 'abdullah@example.com',
    phone: '551234567',
    look: face(false),
  },
  sultan: {
    name: 'سلطان السالم',
    first: 'سلطان',
    en: 'Sultan Alsalem',
    email: 'sultan@example.com',
    phone: '552345678',
    look: face(false),
  },
};

const owner: Record<string, PersonId> = {
  guest: 'shahad',
  new: 'dima',
  applicant: 'dima',
  trainee: 'shahad',
  graduate: 'reem',
  parent: 'abdullah',
  trainer: 'abdullah',
  dependent: 'fahad',
  exec: 'sultan',
};
/** صاحب الحساب المفتوح الآن */
export const me = (s: State = getState()): PersonId => {
  const role = String(read('user/home', s));
  if (role === 'trainee' && s.vars['trainee/who'] === 'dima') return 'dima';
  return owner[role] ?? 'shahad';
};

export const lookOf = (id: PersonId, s: State = getState()): Look => s.people[id]?.look ?? people[id].look;
export const useLook = (id: PersonId) => useStore((s) => lookOf(id, s));

/** بيانات صاحب الحساب بعد آخر تعديل */
export const personOf = (id: PersonId, s: State = getState()) => {
  const e = s.people[id] ?? {};
  const p = people[id];
  return { name: e.name || p.name, en: e.en ?? p.en, email: e.email || p.email || '', phone: e.phone || p.phone || '' };
};
export function usePerson(who?: PersonId) {
  const json = useStore((s) => JSON.stringify(personOf(who ?? me(s), s)));
  return JSON.parse(json) as ReturnType<typeof personOf>;
}

export const editPerson = (id: PersonId, patch: PersonEdit) =>
  update({ people: { ...getState().people, [id]: { ...getState().people[id], ...patch } } });

const firstWord = (name: string) => {
  const [a, b] = name.trim().split(/\s+/);
  return /^(عبد|أبو|أم)$/.test(a) && b ? `${a} ${b}` : a;
};
/** يضع الأسماء والبيانات المحدّثة مكان الأساسية داخل أي نص */
export function say(text: string, ...only: PersonId[]): string {
  const state = getState();
  const edits = { ...state.people };
  // ديما بعد انضمامها تصير هي صاحبة شاشات المتدربة
  if (state.vars['trainee/who'] === 'dima') edits.shahad = personOf('dima');
  for (const id of only.length ? only : (Object.keys(people) as PersonId[])) {
    const e = edits[id];
    if (!e) continue;
    const p = people[id];
    const swap = (from: string | undefined, to: string | undefined) => {
      if (from && to && from !== to) text = text.split(from).join(to);
    };
    swap(p.name, e.name && `\u0001`);
    swap(p.first, e.name && firstWord(e.name));
    if (e.name) text = text.split('\u0001').join(e.name);
    swap(p.en, e.en);
    swap(p.email, e.email);
    swap(p.phone, e.phone);
  }
  return text;
}

/* ───── تخصيص الشخصية: التعديل على مسودة، ولا تتغير الشخصية إلا بالحفظ ───── */
const parts = (l: Look) => {
  setVar(l.female ? 'avatar2/hair-f' : 'avatar2/hair-m', l.hair);
  setVar('avatar2/eyes', l.eyes);
  setVar('avatar2/mouth', l.mouth);
  setVar('avatar2/accessory', l.accessory);
};
/** يبدأ المسودة من الشخصية الحالية إذا كانت من نفس النوع */
export function startLook(female: boolean) {
  const now = lookOf(me());
  parts(now.female === female ? now : face(female));
}
export function saveLook(female: boolean) {
  const v = (n: string) => String(read(`avatar2/${n}`));
  editPerson(me(), {
    look: { female, hair: v(female ? 'hair-f' : 'hair-m'), eyes: v('eyes'), mouth: v('mouth'), accessory: v('accessory') },
  });
}

/** يصغّر الصورة المرفوعة ويقصّها مربعة قبل حفظها على الجهاز */
export function savePhoto(file: File): Promise<boolean> {
  return new Promise((done) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      const side = Math.min(image.width, image.height);
      const c = document.createElement('canvas');
      c.width = c.height = 320;
      c.getContext('2d')!.drawImage(image, (image.width - side) / 2, (image.height - side) / 2, side, side, 0, 0, 320, 320);
      URL.revokeObjectURL(url);
      editPerson(me(), { look: { ...lookOf(me()), photo: c.toDataURL('image/jpeg', 0.82) } });
      done(true);
    };
    image.onerror = () => done(false);
    image.src = url;
  });
}
