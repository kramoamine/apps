# KramoTECH Apps – New Version

موقع ثابت (HTML/CSS/JS) يعمل على GitHub Pages فقط: بلا Backend ولا قاعدة بيانات ولا مفاتيح API. يدعم العربية والفرنسية والإنجليزية، وويعرض تطبيقك **K.TECH-PC** مع Wireshark وRufus وPotPlayer وGoogle Chrome وWinRAR وBrave.

## وظيفة الملفات

| الملف | الوظيفة |
|---|---|
| `index.html` | الرئيسية: قسم KramoTECH Products، المكتبة (بحث + تصنيفات)، الفيديوهات، التواصل الاجتماعي |
| `app.html` | صفحة تفاصيل أي تطبيق: `app.html?id=k-tech` |
| `about.html` / `contact.html` / `privacy.html` / `404.html` | صفحات الموقع |
| **`data/apps.js`** | **قاعدة بيانات التطبيقات — هذا ما تعدّله لإضافة تطبيق** |
| **`data/site.js`** | روابط Facebook / YouTube / GitHub والبريد |
| `js/i18n.js` | نصوص الواجهة بالعربية والفرنسية والإنجليزية |
| `js/main.js` | منطق الموقع (يقرأ البيانات ويبني الصفحات تلقائياً) — لا تحتاج لمسه |
| `css/styles.css` | التصميم |
| `assets/apps/` | صور التطبيقات (`ktech.svg` وغيرها) |
| `assets/logo.svg` | شعار الموقع |
| `docs/` | الأدلة: النشر، إضافة تطبيق، GitHub Releases |

## ما الذي تغيّر عن النسخة الأصلية؟
- نظام بيانات واحد: كل نص بثلاث لغات داخل `data/apps.js` (كان مكرراً بين `apps.js` و`app.js`).
- قسم **KramoTECH Products** مميّز عن البرامج الخارجية، وفلتر خاص به.
- إصلاحات: سهم مكرر في «التفاصيل»، وسم `<main>` متداخل في صفحة التطبيق، حشو حقل البحث في RTL، تصنيفات مرتبطة بنص عربي، لغة افتراضية إنجليزية لموقع عربي.
- صفحات HTML أخف (الرأس والتذييل يُبنيان من `main.js`)، وتحميل الصور كسول.

## ما يجب عليك إكماله قبل النشر
1. `data/apps.js` ← بيانات K.TECH: `downloadUrl` و`version` و`size` و`system` و`releaseDate` و`description` (الحقول الفارغة تظهر «—» والزر «قريباً»).
2. `data/site.js` ← رابط `github` (فارغ الآن). رابطا Facebook وYouTube موجودان.
3. (اختياري) استبدل `assets/apps/ktech.svg` بشعار K.TECH الحقيقي بنفس الاسم.

## للتجربة محلياً
افتح مجلد المشروع في الطرفية وشغّل `python -m http.server 8000` ثم افتح `http://localhost:8000`.
