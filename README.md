# تطبيق أكاديمية طويق — نموذج تفاعلي (PWA)

مشروع تخرج تعليمي ببيانات تجريبية، وليس تطبيقًا رسميًا للأكاديمية.
React + TypeScript + Vite + Tailwind CSS + Motion.

## التشغيل
```bash
npm install
npm run dev      # للتطوير
npm run build:single  # ملف HTML واحد يفتح بنقرتين (dist-single)
npm run build    # ينتج مجلد dist الجاهز للنشر
```

## أين أعدّل؟
| ما تريد تغييره | المكان |
|---|---|
| الألوان (فاتح/داكن) وثيمات المعسكرات | `src/design-system/tokens.css` |
| الأزرار والحقول والبطاقات | `src/design-system/components/` |
| المكونات متعددة الحالات | `src/design-system/variant-sets.tsx` |
| الأيقونات والرسوم المتجهة | `src/design-system/art.tsx` |
| أي واجهة | `src/screens/` — ملف لكل واجهة باسمها ورقمها في Figma |
| القيم الابتدائية (الاسم، المؤقت، الفلاتر) | `src/data/variables.ts` |
| إجابات المساعد | `src/data/assistant.ts` |
| مؤشر التقدم المستوحى من الشعار | `src/ui/MountainProgress.tsx` — `<MountainProgress percent={80} />` |
| السلسلة اليومية | `src/app/streak.ts` |
| التنقل والحركات | `src/app/navigation.ts` و`src/app/App.tsx` |
| الأيقونة والاسم على الشاشة الرئيسية | `public/icons/` و`vite.config.ts` |

## التجاوب مع الأجهزة
القواعد كلها في آخر `src/design-system/index.css`: الجوال كما في التصميم، ومن 700px قائمة جانبية ونوافذ في الوسط، ومن 1100px بطاقات في عمودين.

## كيف تُكتب التفاعلات
```tsx
<Tap on={[set('user/home', 'trainee'), go('23-trainee-home-default', 'forward')]}>...</Tap>
```
الأفعال المتاحة في `src/lib/actions.ts`: `go` و`open` (ورقة سفلية) و`back` و`close` و`set` و`mode` و`when`.

لفتح واجهة مباشرة: `/#/اسم-الواجهة`، ولتبديل الأدوار ورؤية كل الواجهات: `/#/guide`.

## النشر
`netlify.toml` جاهز. اسحب مجلد `dist` إلى صفحة Deploys في Netlify، أو اربط المستودع بـGitHub.
