# إضافة تطبيق جديد (دون تعديل HTML)

1. ارفع صورة التطبيق إلى `assets/` (مثلاً `my-app.svg` أو `.png` بنسبة 16:9).
2. افتح `apps.js` وانسخ كائناً كاملاً `{ ... }` والصقه داخل القائمة مع **فاصلة** بين الكائنات.
3. عدّل القيم، ثم **Commit changes**. يظهر التطبيق تلقائياً في المكتبة وله صفحة خاصة.

## القالب

```js
{
  "id": "my-app",                         // فريد، أحرف إنجليزية صغيرة وشرطات
  "type": "own",                          // own = تطبيقك (قسم KramoTECH Products) | external = برنامج خارجي
  "name": "My App",
  "category": { "ar": "Windows", "fr": "Windows", "en": "Windows" },
  "image": "assets/my-app.svg",
  "short":       { "ar": "وصف قصير", "fr": "Description courte", "en": "Short description" },
  "description": { "ar": "وصف كامل", "fr": "Description complète", "en": "Full description" },
  "version": "1.0.0",
  "size": "12 MB",
  "system": { "ar": "Windows 10 أو أحدث", "fr": "Windows 10 ou ultérieur", "en": "Windows 10 or later" },
  "license": "",
  "releaseDate": "2026-12-08",            // YYYY-MM-DD
  "downloadType": "exe",
  "fileType": "Windows EXE",              // اختياري
  "fileName": "MyApp.exe",                // اختياري
  "architecture": "64-bit",               // اختياري
  "interface": "GUI",                     // اختياري
  "developer": "KramoTECH",               // اختياري
  "features": { "ar": ["ميزة 1"], "fr": ["Fonction 1"], "en": ["Feature 1"] },  // اختياري                  // exe | zip | page
  "downloadLabel": { "ar": "تنزيل", "fr": "Télécharger", "en": "Download" },
  "downloadUrl": "https://github.com/USERNAME/REPO/releases/download/v1.0.0/MyApp.exe",
  "officialUrl": "",                      // الموقع الرسمي إن وجد
  "sha256": "",                           // اختياري: بصمة الملف
  "youtubeId": "",                        // اختياري
  "featured": false,
  "steps": { "ar": ["الخطوة 1"], "fr": ["Étape 1"], "en": ["Step 1"] }
}
```

- الحقول الاختيارية لا تظهر إن تُركت فارغة.
- النص يمكن أن يكون سلسلة واحدة بدل `{ar, fr, en}` فيظهر بكل اللغات.
- الحقل الفارغ `""` يظهر «—»، و`downloadUrl` الفارغ يظهر «رابط التنزيل قريباً».
- الأقواس والفواصل والاقتباسات يجب أن تبقى صحيحة، وإلا لن يظهر شيء؛ افتح الموقع بعد كل تعديل للتأكد.
