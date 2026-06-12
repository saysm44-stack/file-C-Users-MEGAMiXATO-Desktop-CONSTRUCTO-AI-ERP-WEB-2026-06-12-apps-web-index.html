# CONSTRUCTO AI ERP

تطبيق ويب متكامل متعدد الشركات لإدارة شركات المقاولات. يدعم العربية RTL
والإنجليزية LTR، ويعزل بيانات كل شركة باستخدام `companyId`.

## تشغيل نسخة الويب

المتطلبات:

- Node.js 20 أو أحدث.
- حساب Firebase عند استخدام الحفظ السحابي وتسجيل الدخول.

الأوامر:

```bash
npm install
copy .env.example .env
npm run dev
```

افتح العنوان الذي يظهر في نافذة التشغيل، وعادة يكون:

```text
http://localhost:8137
```

لا تفتح `apps/web/index.html` مباشرة، لأن التطبيق يحتاج خادم ويب.

## إعداد Firebase

1. افتح Firebase Console وأنشئ Web App داخل مشروعك.
2. فعّل Email/Password وGoogle من Authentication.
3. انسخ بيانات Web App إلى ملف `.env` اعتمادًا على `.env.example`.
4. أضف نطاق الاستضافة إلى Authentication > Authorized domains.
5. انشر قواعد Firestore وStorage الموجودة داخل مجلد `database`.

متغيرات Firebase المطلوبة:

```text
VITE_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID
VITE_FIREBASE_DATABASE_URL
VITE_FIREBASE_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID
```

لا يحتوي ملف `.env.example` على أسرار. لا تضع مفاتيح الخادم أو
`OPENAI_API_KEY` في أي متغير يبدأ بـ `VITE_`.

## خدمة الذكاء الاصطناعي

تعمل خدمة الذكاء الاصطناعي من `apps/api` بشكل منفصل:

```bash
copy .env.example apps\api\.env
npm --prefix apps/api install
npm run dev:api
```

ضع `OPENAI_API_KEY` وبيانات Firebase Admin داخل `apps/api/.env`. أثناء
التطوير، يمرر Vite طلبات `/api` إلى `http://127.0.0.1:8787`.

## إنشاء نسخة النشر

```bash
npm run build
npm run preview
```

تُنشأ النسخة النهائية داخل مجلد `dist`. هذه النسخة فقط هي التي تُرفع إلى
الاستضافة.

## النشر على Firebase Hosting

```bash
npm install -g firebase-tools
firebase login
npm run deploy:firebase
```

المشروع الافتراضي هو `saas-937e3` ويمكن تغييره بواسطة `firebase use --add`.
لن ينشر هذا الأمر Cloud Functions تلقائيًا؛ تُنشر الوظائف بشكل منفصل بعد
تثبيت حزم `firebase/functions`.

## النشر على Vercel

اربط المستودع مع Vercel أو نفّذ:

```bash
npm install -g vercel
vercel
```

أضف متغيرات `VITE_FIREBASE_*` و`VITE_AI_API_URL` في إعدادات المشروع على
Vercel. خدمة `apps/api` تحتاج استضافة Node مستقلة، ثم يوضع عنوانها الكامل
في `VITE_AI_API_URL`.

## فحوص المشروع

```bash
npm run build
npm run typecheck:api
npm run build:api
```

## حماية البيانات

- السجلات التشغيلية مرتبطة بـ `companyId` و`tenantId`.
- Firestore Rules تمنع الشركة من الوصول إلى بيانات شركة أخرى.
- الحذف المعتاد أرشفة ناعمة بواسطة `isDeleted = true`.
- التطبيق يبدأ دون بيانات تجريبية.
- عند تهيئة Firebase تُحفظ البيانات سحابيًا مع تحديثات لحظية.
- الحفظ المحلي يبقى كحل مؤقت عند انقطاع الاتصال فقط.

## الهيكل

```text
apps/web                 واجهة التطبيق
apps/api                 خدمة الذكاء الاصطناعي الآمنة
database                 قواعد Firestore وStorage
firebase/functions       وظائف Firebase
dist                     نسخة الويب الجاهزة للنشر
```
