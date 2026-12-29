export interface Expo {
  id: string;
  photo: string;
  kind: string;
  status: string;
  title: string;
  en: string;
  text: string;
  length: string;
  start: string;
  time: string;
  place: string;
  about: string;
  goals: string[];
  /** التسجيل ما فتح بعد */
  soon?: boolean;
}
export const expos: Expo[] = [
  {
    id: 'saif',
    photo: 'saif-expo',
    kind: 'معرض',
    status: 'متاح التسجيل',
    title: 'معرض سيف',
    en: 'SAIF Expo',
    text: 'معرض ومسابقة الأمن والابتكار، حضوري في الرياض',
    length: '3 أيام',
    start: 'الأحد 24 يناير',
    time: '10:00 ص – 8:00 م',
    place: 'الرياض',
    about: 'معرض ومسابقة للأمن والابتكار، تشوف فيه مشاريع الفرق المشاركة وتقابل أصحابها.',
    goals: ['مشاريع الفرق المشاركة', 'ورش قصيرة مع مختصين', 'أجنحة الجهات المشاركة'],
  },
  {
    id: 'hackathon',
    photo: 'act-code',
    kind: 'هاكاثون',
    status: 'قريبًا',
    title: 'هاكاثون الذكاء الاصطناعي',
    en: 'AI Hackathon',
    text: 'تحدٍّ لمدة 48 ساعة لبناء حلول بالذكاء الاصطناعي',
    length: '48 ساعة',
    start: 'يُعلن قريبًا',
    time: 'تُعلن قريبًا',
    place: 'الرياض',
    about: 'تحدٍّ لمدة 48 ساعة، تبني فيه مع فريقك حلًا بالذكاء الاصطناعي وتعرضه في النهاية.',
    goals: ['العمل ضمن فريق', 'توجيه من مختصين', 'عرض الحلول في الختام'],
    soon: true,
  },
  {
    id: 'madar',
    photo: 'expo-madar',
    kind: 'فعالية',
    status: 'قريبًا',
    title: 'مدار',
    en: 'Madar',
    text: 'فعالية تقنية على مدى ثلاثة أيام',
    length: '3 أيام',
    start: 'يُعلن قريبًا',
    time: 'تُعلن قريبًا',
    place: 'الرياض',
    about: 'فعالية تقنية على مدى ثلاثة أيام، تجمع المهتمين بالتقنية في مكان واحد.',
    goals: ['جلسات تقنية', 'ورش قصيرة', 'لقاء المهتمين بالمجال'],
    soon: true,
  },
];
export const findExpo = (id: unknown) => expos.find((e) => e.id === id) ?? expos[0];
