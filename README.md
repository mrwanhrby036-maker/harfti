# حرفتي | Herfati — Frontend (بنية مسطحة جاهزة لـ GitHub)

واجهة أمامية كاملة لمنصة الخدمات الحرفية — HTML5 + CSS3 + Vanilla JS فقط.
**بدون Backend وبدون قاعدة بيانات** — بيانات تجريبية (Mock Data) + حفظ التفاعلات في LocalStorage.

## 📁 البنية مسطحة بالكامل (Flat)
كل الملفات في **مجلد واحد** بدون أي مجلدات فرعية — مثالية للنشر على GitHub Pages أو أي Static Hosting:

```
├── index.html              ← الصفحة الرئيسية
├── browse.html             ← البحث والفلاتر
├── provider.html           ← الملف العام للحرفي
├── auth.html               ← تسجيل الدخول / إنشاء حساب
│
├── client-dashboard.html   ← لوحة العميل
├── client-orders.html      ← طلبات العميل
├── client-request.html     ← طلب خدمة جديدة
├── client-chat.html        ← محادثات العميل
├── client-notifications.html ← إشعارات العميل
├── client-profile.html     ← ملف العميل
│
├── provider-dashboard.html ← لوحة الحرفي
├── provider-orders.html    ← طلبات الحرفي
├── provider-services.html  ← خدمات الحرفي
├── provider-reviews.html   ← تقييمات الحرفي
├── provider-earnings.html  ← أرباح الحرفي
├── provider-profile.html   ← ملف الحرفي
├── provider-chat.html / provider-notifications.html
│
├── admin-dashboard.html    ← لوحة الأدمن
├── admin-clients.html / admin-providers.html / admin-services.html
├── admin-categories.html / admin-orders.html / admin-reviews.html
├── admin-stats.html / admin-billing.html
├── admin-notifications.html / admin-profile.html
│
├── style.css               ← نظام التصميم الكامل
├── data.js                 ← البيانات التجريبية (Seed)
├── app.js                  ← منطق الواجهة (Vanilla JS)
├── favicon.svg + صور الخدمات (.jpg)
└── README.md
```

## 🔑 حسابات تجريبية (من صفحة auth.html بزر واحد)
| الدور | البريد | كلمة المرور |
|---|---|---|
| عميل | ahmed@demo.com | 123456 |
| حرفي | provider@demo.com | 123456 |
| أدمن | admin@herfati.com | admin123 |

## ▶️ التشغيل
- افتح `index.html` مباشرة في أي متصفح — كل شيء يعمل بدون سيرفر.
- للنشر على GitHub Pages: ارفع المجلد كـ Repository واختر الفرع من Settings → Pages.

## 💾 البيانات
- `data.js` يحتوي بذرة البيانات (12 حرفيًا، 20 خدمة، طلبات، تقييمات، محادثات...).
- تُنسخ تلقائيًا إلى LocalStorage عند أول تشغيل (مفاتيح تبدأ بـ `hf_`)، وكل تفاعل يُحفظ فورًا.
- لإعادة الضبط: `localStorage.clear()` من الـ Console.

## 🔌 الربط بـ Backend لاحقًا
كل الوصول للبيانات عبر طبقة `DB` و`Session` في `app.js` — استبدلها بنداءات `fetch()` لنفس الأسماء دون تغيير أي واجهة.
