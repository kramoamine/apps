# رفع EXE إلى GitHub Releases وربطه بالموقع

لا تضع ملفات EXE داخل مجلدات الموقع؛ ارفعها كـ Release.

1. في مستودع التطبيقات (أو مستودع مستقل لكل تطبيق) افتح **Releases ← Draft a new release** (أو Create a new release).
2. **Choose a tag**: اكتب `v1.0.0` ← Create new tag.
3. اكتب عنواناً (مثل `K.TECH-PC 1.0.0`) وملاحظات الإصدار.
4. اسحب `K.TECH-PC.exe` إلى مربع **Attach binaries**، وانتظر انتهاء الرفع.
5. اضغط **Publish release**.
6. في صفحة الإصدار انقر بزر الفأرة الأيمن على اسم الملف ← **Copy link address**. الشكل:
   `https://github.com/kramoamine/apps/releases/download/v1.0.0/K.TECH-PC.exe`
7. الصق الرابط في `apps.js` داخل `downloadUrl` الخاص بـ K.TECH-PC، واملأ `version` و`size` و`releaseDate`، ثم **Commit changes**.
8. افتح `app.html?id=k-tech` على الموقع المنشور واضغط Download للتأكد أن الملف ينزل مباشرة.

لإصدار جديد: أنشئ Release جديداً (`v1.1.0`) وغيّر الرابط والإصدار في `apps.js`.

نصائح: (أ) استخدم اسم ملف ثابتاً بلا مسافات. (ب) ملفات EXE غير الموقّعة قد تُظهر تحذير SmartScreen؛ الموقع يعرض تنبيهاً بذلك في صفحة التطبيق. (ج) احسب بصمة SHA-256 بالأمر `certutil -hashfile K.TECH-PC.exe SHA256` وضعها في `sha256`.
