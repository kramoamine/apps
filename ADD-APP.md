# إضافة برنامج جديد إلى KramoTECH Apps

لا توجد لوحة رفع داخل الموقع. أنت تتحكم بالمكتبة من خلال ملفات GitHub، والموقع يقرأ البيانات من `apps.js` تلقائياً بعد نشر التغييرات.

## الخطوات

1. افتح مستودع الموقع في GitHub.
2. افتح `apps.js` ثم اختر **Edit this file**.
3. انسخ أحد كائنات البرامج الموجودة داخل `window.APPS` والصقه قبل `];`.
4. غيّر `id` إلى قيمة إنجليزية صغيرة وفريدة، مثل `my-new-tool`.
5. أضف الصورة إلى مجلد `assets/`، ثم اكتب مسارها في `image`.
6. أضف رابط التنزيل الرسمي أو رابط GitHub Releases في `downloadUrl`.
7. املأ النصوص العربية والفرنسية والإنجليزية إن توفرت، ثم اضغط **Commit changes**.

## قالب برنامج قابل للنسخ

```js
{
  id: "my-new-tool",
  name: "My New Tool",
  nameAr: "اسم البرنامج",
  nameFr: "Nom du programme",
  nameEn: "My New Tool",

  category: "Windows",
  categoryAr: "Windows",
  categoryFr: "Windows",
  categoryEn: "Windows",

  icon: "MT",
  accent: "cyan",
  image: "assets/my-new-tool.svg",

  shortDescription: "Short description in the default language.",
  shortDescriptionAr: "وصف قصير باللغة العربية.",
  shortDescriptionFr: "Courte description en français.",
  shortDescriptionEn: "Short description in English.",

  description: "Full description.",
  descriptionAr: "الوصف الكامل باللغة العربية.",
  descriptionFr: "Description complète en français.",
  descriptionEn: "Full description in English.",

  version: "Latest version",
  versionAr: "أحدث إصدار",
  versionFr: "Dernière version",
  versionEn: "Latest version",
  size: "Depends on release",
  sizeAr: "يختلف حسب الإصدار",
  sizeFr: "Selon la version",
  sizeEn: "Depends on release",
  system: "Windows 10 or later",
  systemAr: "Windows 10 أو أحدث",
  systemFr: "Windows 10 ou ultérieur",
  systemEn: "Windows 10 or later",
  license: "MIT",
  licenseAr: "MIT",
  licenseFr: "MIT",
  licenseEn: "MIT",

  downloadLabel: "Official download page",
  downloadLabelAr: "صفحة التنزيل الرسمية",
  downloadLabelFr: "Page de téléchargement officielle",
  downloadLabelEn: "Official download page",
  downloadUrl: "https://example.com/official-download",

  youtubeId: "",
  featured: false,
  addedAt: "2026-12-08",

  installSteps: ["Open the official website.", "Download the installer."],
  installStepsAr: ["افتح الموقع الرسمي.", "حمّل ملف التثبيت."],
  installStepsFr: ["Ouvrez le site officiel.", "Téléchargez le programme."]
}
```

## ملاحظات مهمة

- لا تكرر `id` بين برنامجين.
- يجب أن يكون `downloadUrl` رابطاً حقيقياً وآمناً يبدأ بـ `https://` ويفضل أن يكون من موقع المطوّر أو GitHub Releases الرسمي.
- لا تضع GitHub Token أو كلمة مرور أو مفاتيح سرية داخل ملفات الموقع.
- ضع الصور داخل `assets/`، واستخدم مساراً مثل `assets/my-new-tool.svg`.
- إذا لم تتوفر ترجمة لإحدى اللغات، سيعرض الموقع النص الأساسي الموجود في الحقول العامة.
- `featured: true` يعرض البرنامج في قسم البرامج المميزة من القناة.
- `youtubeId` اختياري؛ يمكن وضع معرّف الفيديو أو رابطه.
- لا ترفع برامج لا تملك حق توزيعها. استخدم رابط المطوّر الرسمي عندما لا يسمح الترخيص بإعادة استضافة الملف.
- الموقع الثابت لا يقوم بفحص مضاد فيروسات للملفات ولا يستطيع ضمان سلامتها؛ راجع المصدر والملف قبل نشر رابط التنزيل.

بعد إضافة البيانات والصورة، افتح الموقع بعد اكتمال نشر GitHub Pages وتأكد من ظهور البرنامج وصفحته.
