/*
  قاعدة بيانات التطبيقات — أضف تطبيقاً جديداً بنسخ أي كائن { ... } وتعديل قيمه (انظر docs/ADD-APP.md).
  type: "own" = تطبيقك أنت (قسم KramoTECH Products) | "external" = برنامج خارجي.
  الحقول النصية تقبل نصاً واحداً أو {ar, fr, en}. الحقل الفارغ يظهر كـ "—".
  downloadUrl: رابط مباشر https من GitHub Releases. اتركه "" وسيظهر "قريباً".
*/
window.APPS = [
  {
    "id": "k-tech-pc",
    "type": "own",
    "name": "K.TECH-PC",
    "category": {
      "ar": "Windows",
      "fr": "Windows",
      "en": "Windows"
    },
    "icon": "KT",
    "accent": "cyan",
    "image": "assets/ktech-pc.png",
    "short": {
      "ar": "تطبيق Windows بواجهة رسومية (64-bit) من تطوير KramoTECH.",
      "fr": "Application Windows 64 bits avec interface graphique, développée par KramoTECH.",
      "en": "A 64-bit Windows GUI application developed by KramoTECH."
    },
    "description": {
      "ar": "K.TECH-PC تطبيق Windows بواجهة رسومية (GUI) لأنظمة 64-bit، من تطوير KramoTECH. يُوزَّع كملف تنفيذي واحد K.TECH-PC.exe حجمه حوالي 69.8 MB عبر GitHub Releases.",
      "fr": "K.TECH-PC est une application Windows 64 bits avec interface graphique (GUI), développée par KramoTECH. Elle est distribuée sous la forme d’un seul fichier exécutable, K.TECH-PC.exe (environ 69,8 Mo), via GitHub Releases.",
      "en": "K.TECH-PC is a 64-bit Windows application with a graphical interface (GUI), developed by KramoTECH. It is distributed as a single executable, K.TECH-PC.exe (about 69.8 MB), through GitHub Releases."
    },
    "version": "",
    "size": "69.8 MB",
    "system": {
      "ar": "",
      "fr": "",
      "en": ""
    },
    "license": "",
    "releaseDate": "",
    "downloadType": "exe",
    "downloadLabel": {
      "ar": "تنزيل K.TECH-PC.exe",
      "fr": "Télécharger K.TECH-PC.exe",
      "en": "Download K.TECH-PC.exe"
    },
    "downloadUrl": "https://github.com/kramoamine/apps/releases/download/v1.0.0/K.TECH-PC.exe",
    "officialUrl": "",
    "sha256": "",
    "youtubeId": "",
    "featured": false,
    "steps": {
      "ar": [
        "اضغط زر التنزيل لتحميل ملف K.TECH-PC.exe.",
        "تأكد أنك حمّلته من الرابط الرسمي في هذه الصفحة.",
        "شغّل الملف واتبع التعليمات على الشاشة."
      ],
      "fr": [
        "Cliquez sur le bouton pour télécharger K.TECH-PC.exe.",
        "Vérifiez que vous l’avez téléchargé depuis le lien officiel de cette page.",
        "Lancez le fichier et suivez les instructions à l’écran."
      ],
      "en": [
        "Click the button to download K.TECH-PC.exe.",
        "Make sure you downloaded it from the official link on this page.",
        "Run the file and follow the on-screen instructions."
      ]
    },
    "fileName": "K.TECH-PC.exe",
    "fileType": "Windows EXE",
    "architecture": "64-bit",
    "interface": "GUI",
    "developer": "KramoTECH",
    "features": {
      "ar": [],
      "fr": [],
      "en": []
    }
  },
  {
    "id": "wireshark",
    "type": "external",
    "name": "Wireshark",
    "category": {
      "ar": "شبكات وأنظمة",
      "fr": "Réseaux et systèmes",
      "en": "Systems & networking"
    },
    "icon": "WS",
    "accent": "blue",
    "image": "assets/wireshark.png",
    "short": {
      "ar": "محلل بروتوكولات الشبكة لفهم حركة البيانات وتشخيص مشاكل الاتصال.",
      "fr": "Un analyseur de protocoles réseau pour comprendre le trafic et diagnostiquer les connexions.",
      "en": "A network protocol analyzer for understanding traffic and diagnosing connection issues."
    },
    "description": {
      "ar": "Wireshark أداة مفتوحة المصدر لتحليل حزم الشبكة لأغراض التعلم والإدارة واستكشاف الأعطال. استخدمها على الشبكات المصرح لك بمراقبتها فقط.",
      "fr": "Wireshark est un outil open source d'analyse de paquets réseau pour l'apprentissage, l'administration et le dépannage. Analysez uniquement les réseaux autorisés.",
      "en": "Wireshark is an open-source tool for analyzing network packets for learning, administration and troubleshooting. Monitor only networks you are authorized to inspect."
    },
    "version": {
      "ar": "أحدث إصدار من الموقع الرسمي",
      "fr": "Dernière version sur le site officiel",
      "en": "Latest release on the official site"
    },
    "size": {
      "ar": "يختلف حسب الإصدار",
      "fr": "Variable selon la version",
      "en": "Varies by release"
    },
    "system": {
      "ar": "Windows 10 أو أحدث، مع صلاحيات التثبيت",
      "fr": "Windows 10 ou ultérieur, avec droits d'installation",
      "en": "Windows 10 or later, with installation permissions"
    },
    "license": "GPL-2.0",
    "releaseDate": "2026-11-24",
    "downloadType": "page",
    "downloadLabel": {
      "ar": "الموقع الرسمي",
      "fr": "Site officiel",
      "en": "Official website"
    },
    "downloadUrl": "https://www.wireshark.org/download.html",
    "officialUrl": "",
    "youtubeId": "",
    "featured": true,
    "steps": {
      "ar": [
        "نزّل البرنامج من الموقع الرسمي.",
        "راجع مكونات التثبيت واترك Npcap مفعلاً عند الحاجة.",
        "افتح Wireshark وابدأ الالتقاط بعد التأكد من الصلاحيات."
      ],
      "fr": [
        "Téléchargez le programme depuis le site officiel.",
        "Vérifiez les composants et laissez Npcap activé si nécessaire.",
        "Ouvrez Wireshark et lancez une capture avec les autorisations requises."
      ],
      "en": [
        "Download it from the official website.",
        "Review the installer components and keep Npcap enabled when needed.",
        "Open Wireshark and start a capture after confirming your permissions."
      ]
    }
  },
  {
    "id": "rufus",
    "type": "external",
    "name": "Rufus",
    "category": {
      "ar": "Windows",
      "fr": "Windows",
      "en": "Windows"
    },
    "icon": "RF",
    "accent": "violet",
    "image": "assets/rufus.png",
    "short": {
      "ar": "إنشاء وحدات USB قابلة للإقلاع من ملفات ISO الرسمية.",
      "fr": "Créez des clés USB amorçables à partir d'images ISO officielles.",
      "en": "Create bootable USB drives from official ISO files."
    },
    "description": {
      "ar": "Rufus أداة صغيرة لإنشاء USB قابل للإقلاع. استخدم ملف ISO من مصدر رسمي وتأكد من النسخ الاحتياطي لأن العملية قد تمسح محتويات الوحدة.",
      "fr": "Rufus est un outil léger pour créer des clés USB amorçables. Utilisez une ISO officielle et sauvegardez la clé, car son contenu peut être effacé.",
      "en": "Rufus is a small tool for creating bootable USB drives. Use an ISO from an official source and back up the USB first because its contents may be erased."
    },
    "version": {
      "ar": "أحدث إصدار من الموقع الرسمي",
      "fr": "Dernière version sur le site officiel",
      "en": "Latest release on the official site"
    },
    "size": {
      "ar": "يختلف حسب الإصدار",
      "fr": "Variable selon la version",
      "en": "Varies by release"
    },
    "system": {
      "ar": "Windows 8 أو أحدث",
      "fr": "Windows 8 ou ultérieur",
      "en": "Windows 8 or later"
    },
    "license": "GPL-3.0",
    "releaseDate": "2026-11-12",
    "downloadType": "page",
    "downloadLabel": {
      "ar": "الموقع الرسمي",
      "fr": "Site officiel",
      "en": "Official website"
    },
    "downloadUrl": "https://rufus.ie/",
    "officialUrl": "",
    "youtubeId": "",
    "featured": false,
    "steps": {
      "ar": [
        "نزّل Rufus من الموقع الرسمي.",
        "صِل وحدة USB وتأكد من النسخ الاحتياطي.",
        "اختر ملف ISO وراجع الخيارات ثم اضغط Start."
      ],
      "fr": [
        "Téléchargez Rufus depuis le site officiel.",
        "Branchez une clé USB et sauvegardez son contenu.",
        "Choisissez l'ISO, vérifiez les options puis cliquez sur Start."
      ],
      "en": [
        "Download Rufus from the official website.",
        "Connect a USB drive and make a backup.",
        "Choose the ISO, review the options and click Start."
      ]
    }
  },
  {
    "id": "potplayer",
    "type": "external",
    "name": "PotPlayer",
    "category": {
      "ar": "وسائط",
      "fr": "Multimédia",
      "en": "Multimedia"
    },
    "icon": "PP",
    "accent": "violet",
    "image": "assets/potplayer.png",
    "short": {
      "ar": "مشغّل وسائط لتشغيل ملفات الفيديو والصوت على Windows.",
      "fr": "Lecteur multimédia pour lire vidéos et fichiers audio sous Windows.",
      "en": "A media player for video and audio files on Windows."
    },
    "description": {
      "ar": "PotPlayer مشغّل وسائط لنظام Windows لتشغيل ملفات الفيديو والصوت بصيغ متعددة. حمّله من الموقع الرسمي.",
      "fr": "PotPlayer est un lecteur multimédia pour Windows qui lit de nombreux formats vidéo et audio. Téléchargez-le depuis le site officiel.",
      "en": "PotPlayer is a Windows media player that plays many video and audio formats. Download it from the official website."
    },
    "version": {
      "ar": "أحدث إصدار من الموقع الرسمي",
      "fr": "Dernière version sur le site officiel",
      "en": "Latest release on the official site"
    },
    "size": {
      "ar": "يختلف حسب الإصدار",
      "fr": "Variable selon la version",
      "en": "Varies by release"
    },
    "system": {
      "ar": "",
      "fr": "",
      "en": ""
    },
    "license": "",
    "releaseDate": "",
    "downloadType": "page",
    "downloadLabel": {
      "ar": "الموقع الرسمي",
      "fr": "Site officiel",
      "en": "Official website"
    },
    "downloadUrl": "https://potplayer.tv/",
    "officialUrl": "",
    "youtubeId": "",
    "featured": false,
    "steps": {
      "ar": [
        "افتح الموقع الرسمي.",
        "حمّل ملف التثبيت المناسب لجهازك.",
        "شغّل الملف واتبع خطوات التثبيت."
      ],
      "fr": [
        "Ouvrez le site officiel.",
        "Téléchargez l’installateur adapté à votre appareil.",
        "Lancez-le et suivez les étapes."
      ],
      "en": [
        "Open the official website.",
        "Download the installer for your device.",
        "Run it and follow the installation steps."
      ]
    }
  },
  {
    "id": "google-chrome",
    "type": "external",
    "name": "Google Chrome",
    "category": {
      "ar": "متصفحات",
      "fr": "Navigateurs",
      "en": "Browsers"
    },
    "icon": "CH",
    "accent": "blue",
    "image": "assets/google-chrome.png",
    "short": {
      "ar": "متصفح ويب من Google لتصفح الإنترنت.",
      "fr": "Navigateur web de Google pour parcourir Internet.",
      "en": "A web browser from Google for browsing the internet."
    },
    "description": {
      "ar": "Google Chrome متصفح ويب من Google يعمل على Windows وأنظمة أخرى. حمّله من صفحة Google الرسمية.",
      "fr": "Google Chrome est un navigateur web de Google disponible sur Windows et d’autres systèmes. Téléchargez-le depuis la page officielle de Google.",
      "en": "Google Chrome is a web browser from Google available on Windows and other systems. Download it from Google’s official page."
    },
    "version": {
      "ar": "أحدث إصدار من الموقع الرسمي",
      "fr": "Dernière version sur le site officiel",
      "en": "Latest release on the official site"
    },
    "size": {
      "ar": "يختلف حسب الإصدار",
      "fr": "Variable selon la version",
      "en": "Varies by release"
    },
    "system": {
      "ar": "",
      "fr": "",
      "en": ""
    },
    "license": "",
    "releaseDate": "",
    "downloadType": "page",
    "downloadLabel": {
      "ar": "الموقع الرسمي",
      "fr": "Site officiel",
      "en": "Official website"
    },
    "downloadUrl": "https://www.google.com/chrome/",
    "officialUrl": "",
    "youtubeId": "",
    "featured": false,
    "steps": {
      "ar": [
        "افتح صفحة Google Chrome الرسمية.",
        "اضغط زر التنزيل وشغّل ملف التثبيت.",
        "اتبع الخطوات ثم افتح المتصفح."
      ],
      "fr": [
        "Ouvrez la page officielle de Google Chrome.",
        "Cliquez sur Télécharger et lancez l’installateur.",
        "Suivez les étapes puis ouvrez le navigateur."
      ],
      "en": [
        "Open the official Google Chrome page.",
        "Click download and run the installer.",
        "Follow the steps, then open the browser."
      ]
    }
  },
  {
    "id": "winrar",
    "type": "external",
    "name": "WinRAR",
    "category": {
      "ar": "أدوات",
      "fr": "Utilitaires",
      "en": "Utilities"
    },
    "icon": "WR",
    "accent": "orange",
    "image": "assets/winrar.png",
    "short": {
      "ar": "أداة لضغط الملفات وفك ضغط الأرشيفات مثل RAR وZIP.",
      "fr": "Outil de compression et de décompression d’archives comme RAR et ZIP.",
      "en": "A tool for compressing files and extracting archives such as RAR and ZIP."
    },
    "description": {
      "ar": "WinRAR أداة لإنشاء الأرشيفات المضغوطة وفك ضغطها، وتدعم صيغاً مثل RAR وZIP. حمّلها من الموقع الرسمي.",
      "fr": "WinRAR permet de créer et d’extraire des archives compressées, dont les formats RAR et ZIP. Téléchargez-le depuis le site officiel.",
      "en": "WinRAR creates and extracts compressed archives, including RAR and ZIP formats. Download it from the official website."
    },
    "version": {
      "ar": "أحدث إصدار من الموقع الرسمي",
      "fr": "Dernière version sur le site officiel",
      "en": "Latest release on the official site"
    },
    "size": {
      "ar": "يختلف حسب الإصدار",
      "fr": "Variable selon la version",
      "en": "Varies by release"
    },
    "system": {
      "ar": "",
      "fr": "",
      "en": ""
    },
    "license": "",
    "releaseDate": "",
    "downloadType": "page",
    "downloadLabel": {
      "ar": "الموقع الرسمي",
      "fr": "Site officiel",
      "en": "Official website"
    },
    "downloadUrl": "https://www.win-rar.com/download.html",
    "officialUrl": "",
    "youtubeId": "",
    "featured": false,
    "steps": {
      "ar": [
        "افتح صفحة التنزيل الرسمية.",
        "اختر النسخة المناسبة لنظامك (32 أو 64 بت).",
        "شغّل الملف واتبع خطوات التثبيت."
      ],
      "fr": [
        "Ouvrez la page de téléchargement officielle.",
        "Choisissez la version adaptée à votre système (32 ou 64 bits).",
        "Lancez le fichier et suivez les étapes."
      ],
      "en": [
        "Open the official download page.",
        "Choose the version for your system (32 or 64-bit).",
        "Run the file and follow the installation steps."
      ]
    }
  },
  {
    "id": "brave",
    "type": "external",
    "name": "Brave",
    "category": {
      "ar": "متصفحات",
      "fr": "Navigateurs",
      "en": "Browsers"
    },
    "icon": "BR",
    "accent": "orange",
    "image": "assets/brave.png",
    "short": {
      "ar": "متصفح ويب يركّز على الخصوصية ويمنع المتتبعات.",
      "fr": "Navigateur web axé sur la confidentialité qui bloque les traqueurs.",
      "en": "A privacy-focused web browser that blocks trackers."
    },
    "description": {
      "ar": "Brave متصفح ويب مفتوح المصدر يركّز على الخصوصية ويحجب الإعلانات والمتتبعات افتراضياً. حمّله من الموقع الرسمي.",
      "fr": "Brave est un navigateur web open source axé sur la confidentialité, qui bloque par défaut publicités et traqueurs. Téléchargez-le depuis le site officiel.",
      "en": "Brave is an open-source, privacy-focused web browser that blocks ads and trackers by default. Download it from the official website."
    },
    "version": {
      "ar": "أحدث إصدار من الموقع الرسمي",
      "fr": "Dernière version sur le site officiel",
      "en": "Latest release on the official site"
    },
    "size": {
      "ar": "يختلف حسب الإصدار",
      "fr": "Variable selon la version",
      "en": "Varies by release"
    },
    "system": {
      "ar": "",
      "fr": "",
      "en": ""
    },
    "license": "MPL-2.0",
    "releaseDate": "",
    "downloadType": "page",
    "downloadLabel": {
      "ar": "الموقع الرسمي",
      "fr": "Site officiel",
      "en": "Official website"
    },
    "downloadUrl": "https://brave.com/download/",
    "officialUrl": "",
    "youtubeId": "",
    "featured": false,
    "steps": {
      "ar": [
        "افتح صفحة التنزيل الرسمية.",
        "حمّل ملف التثبيت وشغّله.",
        "اتبع الخطوات ثم افتح المتصفح."
      ],
      "fr": [
        "Ouvrez la page de téléchargement officielle.",
        "Téléchargez l’installateur et lancez-le.",
        "Suivez les étapes puis ouvrez le navigateur."
      ],
      "en": [
        "Open the official download page.",
        "Download and run the installer.",
        "Follow the steps, then open the browser."
      ]
    }
  }
];
