# نشر الموقع على GitHub Pages (خطوة بخطوة)

1. سجّل الدخول إلى GitHub ← **New repository** ← اسمه مثلاً `apps` ← **Public** ← Create.
2. فك ضغط ملف ZIP على جهازك.
3. في صفحة المستودع اضغط **Add file → Upload files**، ثم اسحب **محتويات** المجلد (وليس المجلد نفسه) بحيث يكون `index.html` في الجذر ومعه `css` و`js` و`data` و`assets` و`docs`.
   - تأكد أن الملف المخفي `.nojekyll` رُفع أيضاً (إن لم يظهر في نافذتك، أنشئه من **Add file → Create new file** باسم `.nojekyll` وبمحتوى فارغ).
4. اضغط **Commit changes**.
5. **Settings → Pages** ← Source: **Deploy from a branch** ← Branch: `main` و`/ (root)` ← **Save**.
6. بعد دقيقة أو دقيقتين يظهر الرابط: `https://USERNAME.github.io/apps/`.
7. جرّب: الصفحة الرئيسية، تبديل اللغات، البحث، صفحة `app.html?id=k-tech`.

لتحديث الموقع لاحقاً: افتح الملف في GitHub ← أيقونة القلم ← عدّل ← **Commit changes**.
