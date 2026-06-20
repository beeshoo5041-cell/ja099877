# ذاكرة جازان - نسخة مجانية بقاعدة بيانات Firebase

هذه نسخة جاهزة للربط مع Firebase المجاني:
- موقع عام للزوار
- لوحة إدارة خاصة
- قاعدة بيانات Firestore
- رفع صور وPDF عبر Firebase Storage
- تسجيل دخول للمديرة فقط عبر Firebase Authentication

## خطوات التشغيل المجاني
1. افتحي Firebase Console وأنشئي مشروعًا جديدًا.
2. من Authentication فعّلي Email/Password وأضيفي بريدك وكلمة مرور.
3. من Firestore Database أنشئي قاعدة بيانات.
4. من Storage فعّلي التخزين.
5. من Project settings > Your apps أنشئي Web app وانسخي firebaseConfig.
6. افتحي ملف firebase-config.js وضعي بياناتك بدل PUT_...
7. في Firestore Rules انسخي محتوى firestore.rules.
8. في Storage Rules انسخي محتوى storage.rules.
9. ارفعي الملفات على Cloudflare Pages أو GitHub Pages مجانًا.

## ملاحظة
بدون وضع بيانات Firebase سيعمل الموقع بوضع معاينة فقط.
