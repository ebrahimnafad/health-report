# متابعة الوحدة الصحية – البهوفريك (PWA)

تطبيق ويب تقدمي (PWA) لتسجيل أعداد الملفات والكشوفات اليومية وإنشاء تقرير مصوّر يُرسل عبر واتساب. يعمل بالكامل بدون إنترنت بعد أول زيارة، ويمكن تثبيته على الهاتف كتطبيق مستقل.

**تخصيص كامل:** من الإعدادات ← «تخصيص التقرير» يمكنك إضافة أقسام وحقول أو تعديلها أو حذفها وإعادة ترتيبها. الحقل قد يكون عددًا (باستخدام عدّاد) أو نصًا أو نعم/لا. تظهر كل الحقول في كل من رسالة واتساب والتقرير المصوّر، وتُحفظ القيم لكل يوم على حدة. حذف حقل يحذف قيمه من كل الأيام.

A Progressive Web App for logging daily patient files and clinic visits, generating a shareable image report, and sending it via WhatsApp. Fully offline-capable and installable.

**Fully customizable:** Settings → "Customize report" lets you add, edit, delete and reorder sections and fields. A field can be a number (counter), text, or yes/no. Every field appears in both the WhatsApp text message and the generated image; values are stored per day. Deleting a field removes its values from all days. Existing counters migrate automatically.

## الملفات / Files

| الملف | الوظيفة |
|---|---|
| `index.html` | التطبيق كاملًا (واجهة + منطق + توليد الصورة) |
| `manifest.webmanifest` | بيانات التطبيق (الاسم، الأيقونات، الألوان، وضع standalone) |
| `sw.js` | Service Worker: تخزين مؤقت للعمل دون اتصال |
| `icons/` + `apple-touch-icon.png` | أيقونات التطبيق (عادية + maskable + iOS) |
| `vercel.json` | ضبط رؤوس التخزين المؤقت على Vercel |

## النشر عبر GitHub + Vercel

### 1) ارفع الملفات إلى GitHub

```bash
git init
git add .
git commit -m "Health unit daily report PWA"
git branch -M main
git remote add origin https://github.com/<username>/health-report.git
git push -u origin main
```

أو من واجهة GitHub: **New repository → Upload files** واسحب كل الملفات (مع مجلد `icons`).

> ⚠️ لا تضع الملفات داخل مجلد فرعي — يجب أن يكون `index.html` في جذر المستودع مباشرة.

### 2) انشر على Vercel

**من المتصفح (الأسهل):**
1. افتح [vercel.com/new](https://vercel.com/new) وسجّل الدخول بحساب GitHub.
2. اختر المستودع **Import**.
3. اترك كل الإعدادات كما هي (Framework: Other، لا حاجة لأوامر بناء) واضغط **Deploy**.
4. ستحصل على رابط مثل `https://health-report-xxxx.vercel.app`.

**أو من سطر الأوامر:**
```bash
npm i -g vercel
vercel          # للنشر التجريبي
vercel --prod   # للنشر النهائي
```

### 3) التثبيت على الهاتف

- **أندرويد (Chrome):** افتح الرابط، سيظهر زر «تثبيت» — أو من الإعدادات ⋮ اختر *Add to Home screen / تثبيت التطبيق*. داخل التطبيق يظهر زر «تثبيت التطبيق على الهاتف» في شاشة الإعدادات أيضًا.
- **آيفون (Safari):** افتح الرابط → زر المشاركة ↗ → *Add to Home Screen / إضافة إلى الشاشة الرئيسية*.

بعد أول زيارة واحدة بوجود إنترنت، يعمل التطبيق بعدها **دون اتصال تمامًا** — البيانات محفوظة محليًا على الجهاز (`localStorage`).

## ملاحظات للتطوير

- عند تعديل أي ملف، عدّل رقم النسخة `VER` في `sw.js` (مثل `health-report-v2`) ليمتحدّث التخزين المؤقت لدى المستخدمين.
- حقل «اسم الوحدة» وقائمة التاريخ وكل الإعدادات تُحفظ تلقائيًا على الجهاز، وتقرير كل يوم يُحفظ بتاريخه.
- لا توجد خطوات Build — الموقع ثابت بالكامل، وVercel ينشره كما هو.

## English quick notes

- Static site, zero build step — deploy as-is to Vercel, Netlify, GitHub Pages, or any static host.
- `manifest.webmanifest` + `sw.js` make it installable and offline-capable (network-first for navigations, stale-while-revalidate for assets, cache-first for Google Fonts).
- Bump the `VER` constant in `sw.js` whenever you ship changes.
- Icons were generated to match the app's hero gradient and ECG line: `any` (rounded) and `maskable` (full-bleed, safe-zone) variants included.
