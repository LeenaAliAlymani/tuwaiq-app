import { go, set, when, eq, ref, type Action } from '../lib/actions';

export interface Question {
  id: string;
  icon: string;
  text: string;
  answer: string;
  /** ما يفتحه زر «افتح الصفحة» */
  open: Action[];
}
export interface Assistant {
  slug: string;
  hint: string;
  questions: Question[];
}

const discover = [go('10-visitor-activities-all', 'forward')];
const faq = [set('nav/faq-from', 'assistant'), go('64b-shared-faq', 'forward')];

/** المساعد الذكي لكل دور: أسئلة مقترحة وإجاباتها كما في واجهات فيجما */
export const assistants: Record<string, Assistant> = {
  guest: {
    slug: '70-guest-assistant-start',
    hint: 'يجاوبك عن المعسكرات وطريقة التسجيل',
    questions: [
      {
        id: 'guest-1',
        icon: 'search',
        text: 'ما المعسكرات المتاحة للتسجيل؟',
        answer: 'تجد كل المعسكرات في اكتشف، وتقدر تصفّيها حسب ما يناسبك.',
        open: discover,
      },
      {
        id: 'guest-2',
        icon: 'user-plus-20',
        text: 'كيف أنشئ حسابًا؟',
        answer: 'اضغط إنشاء حساب، واكتب بياناتك، ثم أدخل رمز التحقق.',
        open: [go('08-register-details', 'forward')],
      },
      {
        id: 'guest-3',
        icon: 'help',
        text: 'ما الفرق بين المعسكر والبرنامج؟',
        answer: 'المعسكر تدريب مكثف وأطول، والبرنامج أقصر ويركّز على مهارة محددة.',
        open: faq,
      },
      {
        id: 'guest-4',
        icon: 'file-text',
        text: 'هل يوجد اختبار قبول؟',
        answer: 'بعض المعسكرات فيها اختبار قبول. تجد الشروط في صفحة تفاصيل المعسكر.',
        open: [set('nav/details-from', 'home'), go('13-visitor-activitydetails-open', 'forward')],
      },
    ],
  },
  applicant: {
    slug: '70-applicant-assistant-start',
    hint: 'يجاوبك عن طلبك وخطوات القبول',
    questions: [
      {
        id: 'applicant-1',
        icon: 'requests',
        text: 'ما حالة طلبي؟',
        answer: 'أنت مرشّح الآن. تابع كل المراحل من صفحة حالة التسجيل.',
        open: [go('20-applicant-tracker-nominated', 'forward')],
      },
      {
        id: 'applicant-2',
        icon: 'clock-2',
        text: 'متى اختبار القبول؟',
        answer: 'اختبارك الأحد 10 يناير، 7:00 م، عن بعد لمدة 60 دقيقة.',
        open: [go('20c-applicant-exam-details', 'forward')],
      },
      {
        id: 'applicant-3',
        icon: 'help',
        text: 'ماذا تعني حالات التسجيل؟',
        answer: 'مسجّل: وصلنا طلبك. مرشّح: مؤهل للاختبار. منضم: تأكد انضمامك.',
        open: [go('20-applicant-tracker-nominated', 'forward')],
      },
      {
        id: 'applicant-4',
        icon: 'search',
        text: 'كيف أسجّل في معسكر ثانٍ؟',
        answer: 'اختر المعسكر من اكتشف، ثم اضغط ابدأ التسجيل.',
        open: discover,
      },
    ],
  },
  trainee: {
    slug: '70-trainee-assistant-start',
    hint: 'يجاوبك عن معسكرك وحضورك ومشاريعك',
    questions: [
      {
        id: 'calendar',
        icon: 'clock-2',
        text: 'كيف أرفع عذر غياب؟',
        answer: 'افتح صفحة الحضور واختر يوم الغياب، ثم اكتب السبب وأرفق العذر.',
        open: [set('nav/attendance-from', 'assistant'), go('26-trainee-attendancelog-default', 'forward')],
      },
      {
        id: 'qr',
        icon: 'qr-20',
        text: 'كيف أسجّل حضوري بالباركود؟',
        answer: 'اعرض رمزك للمشرف عند الدخول، ويتغيّر الرمز تلقائيًا كل 30 ثانية.',
        open: [set('nav/qr-from', 'trainee'), go('24-trainee-barcode-online', 'forward')],
      },
      {
        id: 'assignment',
        icon: 'folder-20',
        text: 'متى موعد تسليم المشروع 3؟',
        answer: 'آخر موعد الأربعاء 23 ديسمبر، 11:59 م.',
        open: [set('nav/assignment-from', 'trainee'), go('30-trainee-assignment-submission', 'forward')],
      },
      {
        id: 'badges',
        icon: 'award-20',
        text: 'أين أجد شاراتي؟',
        answer: 'شهاداتك وشاراتك في صفحة الإنجازات، وتقدر تعرضها وتشاركها.',
        open: [set('user/home', 'trainee'), go('63h3-profile-achievements-badges', 'forward')],
      },
    ],
  },
  graduate: {
    slug: '70-graduate-assistant-start',
    hint: 'يجاوبك عن شهادتك وخطوتك التالية',
    questions: [
      {
        id: 'graduate-1',
        icon: 'award-20',
        text: 'أين أجد شهادتي؟',
        answer: 'شهادتك جاهزة، وتقدر تحمّلها أو تشاركها.',
        open: [set('nav/certificates-from', 'assistant'), go('40-graduate-certificates-default', 'forward')],
      },
      {
        id: 'graduate-2',
        icon: 'folder-20',
        text: 'كيف أشارك ملف مشاريعي؟',
        answer: 'افتح ملف المشاريع، ثم اضغط مشاركة.',
        open: [go('42-graduate-portfolio-default', 'forward')],
      },
      {
        id: 'graduate-3',
        icon: 'clock-2',
        text: 'كيف أحجز جلسة إرشاد مهني؟',
        answer: 'اختر المرشد والوقت المناسب، ويصلك تأكيد بالموعد.',
        open: [go('34-trainee-careerguidance-booking', 'forward')],
      },
      {
        id: 'graduate-4',
        icon: 'search',
        text: 'ما البرنامج المناسب بعد تخرجي؟',
        answer: 'تصفّح البرامج في اكتشف، وصفّها حسب مجالك ومستواك.',
        open: discover,
      },
    ],
  },
  parent: {
    slug: '70-parent-assistant-start',
    hint: 'يجاوبك عن أبنائك وتسجيلهم',
    questions: [
      {
        id: 'parent-1',
        icon: 'user-plus-20',
        text: 'كيف أضيف ابني؟',
        answer: 'اضغط إضافة تابع، واكتب بياناته، ثم احفظها.',
        open: [set('nav/addchild-from', 'profile'), go('45-parent-addchild-default', 'forward')],
      },
      {
        id: 'parent-2',
        icon: 'cap-24',
        text: 'كيف أسجّل ابني في برنامج؟',
        answer: 'اختر البرنامج من اكتشف، ثم اختر الابن الذي تريد تسجيله.',
        open: discover,
      },
      {
        id: 'parent-3',
        icon: 'chart',
        text: 'كيف أتابع تقدم ابني؟',
        answer: 'يصلك ملخص أسبوعي فيه الحضور والمهام وملاحظات المدرب.',
        open: [set('nav/weekly-from', 'fahad'), go('47-parent-weeklysummary-default', 'forward')],
      },
      {
        id: 'parent-4',
        icon: 'users-20',
        text: 'كيف أبدّل بين الحسابات؟',
        answer: 'من حسابي، اضغط تبديل الحساب واختر الابن.',
        open: [go('63-shared-profile-roleswitcher', 'forward')],
      },
    ],
  },
  trainer: {
    slug: '70-trainer-assistant-start',
    hint: 'يجاوبك عن أدواتك ومتدربيك',
    questions: [
      {
        id: 'trainer-1',
        icon: 'search',
        text: 'كيف أبحث عن متدرب؟',
        answer: 'ابحث برقم الهوية أو الإقامة، ثم افتح سجل المتدرب.',
        open: [set('nav/trainee-search-from', 'trainer'), go('52b-trainer-search-empty', 'forward')],
      },
      {
        id: 'trainer-2',
        icon: 'requests',
        text: 'كيف أقدّم طلب إجازة؟',
        answer: 'افتح طلباتي، واضغط طلب إجازة جديد، وتابع القرار من نفس الصفحة.',
        open: [set('nav/leave-from', 'trainer'), go('57-trainer-leaverequest-tracking', 'forward')],
      },
      {
        id: 'trainer-3',
        icon: 'attend',
        text: 'كيف أسجّل حضور المتدربين؟',
        answer: 'افتح تسجيل الحضور، وحدّد حالة كل متدرب، ثم احفظ.',
        open: [set('nav/take-attendance-from', 'trainer'), go('52-trainer-takeattendance-inprogress', 'forward')],
      },
      {
        id: 'trainer-4',
        icon: 'file-text',
        text: 'كيف أنشر واجبًا جديدًا؟',
        answer: 'اضغط إنشاء واجب، واكتب التفاصيل والموعد، ثم انشره.',
        open: [set('nav/task-from', 'trainer'), go('53-trainer-createtask-homework', 'forward')],
      },
    ],
  },
  exec: {
    slug: '70-executive-assistant-start',
    hint: 'يجاوبك عن برامج التنفيذيين',
    questions: [
      {
        id: 'exec-1',
        icon: 'users-20',
        text: 'كيف أسجّل في برنامج تنفيذي؟',
        answer: 'افتح تفاصيل البرنامج، ثم اضغط التسجيل.',
        open: [go('60-executive-programdetails-registration-assumption', 'forward')],
      },
      {
        id: 'exec-2',
        icon: 'clock-2',
        text: 'ما أهم الأحداث هذا الأسبوع؟',
        answer: 'تجد اللقاءات والمعارض ومواعيدها في صفحة أهم الأحداث.',
        open: [set('nav/events-from', 'exec'), go('15-shared-keyevents-list', 'forward')],
      },
      {
        id: 'exec-3',
        icon: 'help',
        text: 'ما الفرق بين المعسكر والبرنامج؟',
        answer: 'المعسكر تدريب مكثف وأطول، والبرنامج أقصر ويركّز على مهارة محددة.',
        open: faq,
      },
    ],
  },
};

/** يفتح مساعد الدور الحالي من الصفحات المشتركة */
export const openAssistant = (): Action[] => [
  when(
    ...['guest', 'applicant', 'graduate', 'parent', 'trainer', 'exec'].map((r): [ReturnType<typeof eq>, Action[]] => [
      eq(ref('user/home'), r),
      [go(assistants[r].slug, 'forward')],
    ]),
    [true, [go(assistants.trainee.slug, 'forward')]],
  ),
];

/** يربط السؤال المكتوب بأقرب سؤال معروف: كلمات مميزة لكل سؤال */
const words: Record<string, string[]> = {
  calendar: ['عذر', 'غياب', 'غبت'],
  qr: ['باركود', 'رمز', 'qr', 'حضوري'],
  assignment: ['مشروع', 'تسليم', 'واجب', 'مهمة'],
  badges: ['شارة', 'شارات', 'شهادة', 'شهاد', 'إنجاز'],
  'guest-1': ['معسكر', 'برنامج', 'متاح', 'لقاء', 'نشاط'],
  'guest-2': ['حساب'],
  'guest-3': ['فرق'],
  'guest-4': ['اختبار', 'قبول', 'شروط'],
  'applicant-1': ['طلبي', 'حالة', 'تسجيلي'],
  'applicant-2': ['اختبار', 'متى'],
  'applicant-3': ['حالات', 'مرشح', 'مرشّح', 'منضم'],
  'applicant-4': ['معسكر', 'برنامج', 'أسجل', 'أسجّل'],
  'graduate-1': ['شهاد'],
  'graduate-2': ['مشاريع', 'مشروع', 'ملف'],
  'graduate-3': ['إرشاد', 'ارشاد', 'جلسة', 'مرشد'],
  'graduate-4': ['برنامج', 'معسكر'],
  'parent-1': ['أضيف', 'اضيف', 'إضافة'],
  'parent-2': ['أسجل', 'أسجّل', 'برنامج', 'معسكر', 'تسجيل'],
  'parent-3': ['تقدم', 'أتابع', 'حضور', 'ملخص'],
  'parent-4': ['أبدل', 'أبدّل', 'تبديل', 'حساب'],
  'trainer-1': ['أبحث', 'ابحث', 'متدرب'],
  'trainer-2': ['إجازة', 'اجازة'],
  'trainer-3': ['حضور', 'تحضير', 'غياب'],
  'trainer-4': ['واجب', 'مشروع', 'مهمة'],
  'exec-1': ['أسجل', 'أسجّل', 'تسجيل'],
  'exec-2': ['أحداث', 'حدث', 'معرض', 'لقاء'],
  'exec-3': ['فرق', 'معسكر', 'برنامج'],
};
const unknown: Question = {
  id: 'help',
  icon: 'help',
  text: '',
  answer: 'ما عندي إجابة مؤكدة لهذا السؤال. جرّب الأسئلة الشائعة أو تواصل مع الدعم.',
  open: faq,
};
export const answerFor = (text: string, role: string): Question => {
  const q = text.toLowerCase();
  let best = unknown;
  let top = 0;
  for (const item of (assistants[role] ?? assistants.trainee).questions) {
    const score = item.text === text ? 99 : (words[item.id] ?? []).filter((w) => q.includes(w)).length;
    if (score > top) [best, top] = [item, score];
  }
  return best;
};
export const questionById = (id: string): Question =>
  Object.values(assistants)
    .flatMap((a) => a.questions)
    .find((q) => q.id === id) ?? unknown;
