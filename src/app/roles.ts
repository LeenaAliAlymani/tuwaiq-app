import type { Primitive } from '../data/variables';

export interface Role {
  id: string;
  name: string;
  hint: string;
  home: string;
  vars?: Record<string, Primitive>;
}

export const roles: Role[] = [
  { id: 'guest', name: 'زائر', hint: 'يتصفح الأنشطة بدون حساب', home: '09-guest-home' },
  { id: 'new', name: 'مستخدمة جديدة', hint: 'ديما في أول يوم بعد إنشاء حسابها', home: '23n-newuser-home-firstday' },
  { id: 'applicant', name: 'متقدمة', hint: 'ديما تتابع حالة تسجيلها', home: '20b-applicant-home-status' },
  { id: 'trainee', name: 'متدربة', hint: 'الباركود والحضور والتقدم والشارات', home: '23-trainee-home-default' },
  { id: 'graduate', name: 'خريجة', hint: 'ريم وشهاداتها وملف مشاريعها', home: '39-graduate-home-default' },
  { id: 'parent', name: 'ولي أمر', hint: 'عبدالله يتابع فهد ونورة', home: '44-shared-home-default' },
  { id: 'dependent', name: 'تابع', hint: 'فهد، حساب أقل من 18 سنة', home: '49-dependent-home-under18-assumption' },
  { id: 'trainer', name: 'مدرب', hint: 'التحضير والتقييم ومؤقت الجلسة', home: '50-trainer-home-default' },
  { id: 'exec', name: 'تنفيذي', hint: 'برامج طويق التنفيذيين', home: '59-executive-home-default' },
];
export const homeOf = (id: string) => roles.find((r) => r.id === id)?.home ?? '09-guest-home';
export const roleOfHome = (slug: string) => roles.find((r) => r.home === slug)?.id;
