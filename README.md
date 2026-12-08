# KramoTECH Apps – New Version

موقع ثابت يعمل على GitHub Pages، بالعربية والفرنسية والإنجليزية. **كل الملفات في مجلد واحد (جذر المستودع)** ما عدا الصور في `assets/`.

## ملفات المشروع
| الملف | الوظيفة |
|---|---|
| `index.html`, `app.html`, `about.html`, `contact.html`, `privacy.html`, `404.html` | الصفحات |
| **`apps.js`** | **بيانات التطبيقات — تعدّله لإضافة تطبيق** |
| **`site.js`** | روابط Facebook / YouTube / GitHub والبريد |
| `i18n.js` | نصوص الواجهة بالثلاث لغات |
| `main.js` | منطق الموقع (لا تلمسه) |
| `styles.css` | التصميم |
| `assets/` | الصور (انظر `IMAGES.md`) |
| `.nojekyll` | ملف فارغ مطلوب لـ GitHub Pages (مخفي) |

## مهم عند الرفع (سبب الصفحة البيضاء)
1. فكّ ضغط ZIP أولاً، ولا تفتح `index.html` من داخل الـ ZIP.
2. ارفع **محتويات** المجلد إلى جذر المستودع، بحيث يكون `index.html` و`apps.js` و`styles.css` في نفس المكان، ومعهم مجلد `assets`. إن كانت في المستودع ملفات قديمة بنفس الأسماء فاستبدلها.
3. إن ظهرت رسالة خطأ في الصفحة فمعناها أن بعض الملفات لم تُرفع.

## ما يجب إكماله
- صور التطبيقات (`IMAGES.md`).
- بيانات K.TECH-PC الفارغة في `apps.js`: `version` و`system` و`license` و`releaseDate`، وقائمة `features`.
- رابط `github` في `site.js`.
- رفع `K.TECH-PC.exe` إلى Releases بالوسم `v1.0.0` (انظر `GITHUB-RELEASES.md`).

للتجربة محلياً: `python -m http.server 8000` ثم `http://localhost:8000`.
