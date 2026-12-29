import type { Activity } from '../ui/ActivityCard';

/** الأنشطة المعروضة في الرئيسيات، ببيانات واجهات فيجما */
const ai: Activity = {
  photo: 'act-code',
  kind: 'معسكر',
  tone: 'camp',
  title: 'معسكر هندسة الذكاء الاصطناعي',
  meta: '21 أسبوعًا، حضوري في الرياض',
  audience: 'الجميع',
  date: 'يبدأ الأحد 14 مارس',
};
const cyber: Activity = {
  photo: 'cover-cyber',
  kind: 'برنامج',
  tone: 'camp',
  title: 'برنامج مقدمة في الأمن السيبراني',
  meta: 'أسبوعان، حضوري في الرياض',
  audience: 'الجميع',
  date: 'يبدأ الأحد 14 مارس',
};
const aiWeb: Activity = {
  photo: 'act-laptop',
  kind: 'معسكر',
  tone: 'camp',
  title: 'معسكر استخدام الذكاء الاصطناعي في تطوير تطبيقات الويب',
  meta: '14 أسبوعًا، حضوري في الرياض',
  audience: 'الجميع',
  date: 'يبدأ الأحد 14 فبراير',
};
const modern: Activity = {
  photo: 'act-hall',
  kind: 'معسكر',
  tone: 'camp',
  title: 'معسكر التقنيات الحديثة والعوالم الافتراضية',
  meta: '7 أسابيع، حضوري في الرياض',
  audience: 'الجميع',
  date: 'يبدأ الأحد 10 يناير',
};
const agents: Activity = {
  photo: 'act-code',
  kind: 'لقاء',
  tone: 'camp',
  title: 'لقاء وكلاء الذكاء الاصطناعي: الجيل التنفيذي الجديد',
  meta: 'يوم واحد، حضوري في الرياض',
  audience: 'الجميع',
  date: 'الأربعاء 6 يناير، 7:00 م',
};

/** بطاقات العرض الكامل أسفل الرئيسيات */
export const agentsFull: Activity = { ...agents, tone: 'meet', en: 'AI Agents', audience: 'كبار' };
export const cyberFull: Activity = { ...cyber, tone: 'program', en: 'Introduction to Cybersecurity', audience: 'كبار' };
export const cyberSaved: Activity = { ...cyberFull, saved: true };

export const suggested = [ai, cyber, aiWeb, modern];
export const suggestedForApplicant = [modern, agents];

/** معسكرات وبرامج تهم المتدربة شهد، قريبة من معسكرها */
export const relatedToTrainee: Activity[] = [
  {
    photo: 'act-lesson',
    kind: 'معسكر',
    tone: 'camp',
    title: 'معسكر تطوير الواجهات الأمامية',
    en: 'Front-end Development',
    meta: '12 أسبوعًا، حضوري في الرياض',
    audience: 'متوسط',
    date: 'يبدأ الأحد 14 فبراير',
    saved: true,
  },
  {
    photo: 'act-class',
    kind: 'برنامج',
    tone: 'camp',
    title: 'برنامج أنظمة التصميم',
    en: 'Design Systems',
    meta: '3 أسابيع، عن بُعد',
    audience: 'متوسط',
    date: 'يبدأ الأحد 7 مارس',
  },
  {
    photo: 'act-laptop',
    kind: 'معسكر',
    tone: 'camp',
    title: 'معسكر بحث تجربة المستخدم',
    en: 'UX Research',
    meta: '8 أسابيع، حضوري في الرياض',
    audience: 'متقدم',
    date: 'يُغلق التسجيل قريبًا',
    closing: true,
  },
  {
    photo: 'cover-cyber',
    kind: 'برنامج',
    tone: 'camp',
    title: 'برنامج تصميم التفاعل والحركة',
    en: 'Interaction & Motion',
    meta: 'أسبوعان، حضوري في الرياض',
    audience: 'مبتدئ',
    date: 'يبدأ الأحد 21 مارس',
  },
  {
    photo: 'act-hall',
    kind: 'معسكر',
    tone: 'camp',
    title: 'معسكر تصميم واجهات المستخدم',
    en: 'UI Design',
    meta: '10 أسابيع، حضوري في الرياض',
    audience: 'مبتدئ',
    date: 'يبدأ الأحد 28 فبراير',
  },
];
