import { examOf } from '../data/catalog';
import { useVar } from '../lib/store';
import { useField } from '../ui/Form';
import { useJoined, useMine, useRegistered } from './activity';

/** جلسة الإرشاد المهني كما اختارها المستخدم */
export function useBooking() {
  const day = useField('34|اليوم', 'الثلاثاء 22 ديسمبر');
  const time = useField('34|الوقت', '11:30 ص');
  const mode = useField('34|الطريقة', 'عن بعد');
  const topic = useField('34|موضوع الجلسة', 'السيرة الذاتية');
  return { day, time, mode, topic, when: `${day}، ${time}` };
}

export interface Appointment {
  title: string;
  weekday: string;
  day: string;
  where: string;
  order: number;
}
/** مواعيد صاحب الحساب: جلسة الإرشاد كما حجزها، والمعرض، واختبار القبول، والعرض النهائي */
export function useAppointments(): Appointment[] {
  const role = String(useVar('user/home'));
  const session = useBooking();
  const booked = useMine('session');
  const expo = useMine('expo');
  const joined = useJoined();
  const exam = examOf(useRegistered());
  const list: (Appointment | false)[] = [
    (role === 'trainee' || role === 'parent' || role === 'trainer' || booked) &&
      role !== 'exec' &&
      at(session.day, 'جلسة إرشاد مهني', `${session.time}، ${session.mode === 'عن بعد' ? 'عن بُعد' : session.mode}`),
    (role === 'trainee' || role === 'parent' || role === 'trainer') && at('الخميس 31 ديسمبر', 'العرض النهائي للمعسكر', '9:00 ص، القاعة 3'),
    role === 'applicant' && at(exam.date, 'اختبار القبول', 'عن بُعد من حاسبك'),
    ...joined.map((a) => at(a.date, a.title, `${a.time}، ${a.mode === 'عن بعد' ? 'عن بُعد' : 'الرياض'}`)),
    expo && at('الأحد 24 يناير', 'معرض سيف', '10:00 ص، الرياض'),
  ];
  return list.filter((a): a is Appointment => !!a).sort((a, b) => a.order - b.order);
}
function at(date: string, title: string, where: string): Appointment {
  const [weekday, day, month] = date.split(' ');
  const order = ['ديسمبر', 'يناير', 'فبراير', 'مارس'].indexOf(month) * 100 + Number(day);
  return { order, title, weekday, day: month === 'ديسمبر' ? day : `${day} ${month}`, where };
}
