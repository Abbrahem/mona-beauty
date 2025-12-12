# MONA-BEAUTY Deployment Guide

## خطوات رفع الموقع على Vercel

### 1. تجهيز MongoDB
- سجل حساب على [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- أنشئ Cluster جديد (مجاني)
- اضغط على "Connect" واختر "Connect your application"
- انسخ الـ Connection String

### 2. رفع الكود على GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### 3. Deploy على Vercel
1. سجل دخول على [Vercel](https://vercel.com)
2. اضغط "New Project"
3. اختر الـ Repository من GitHub
4. اضغط "Import"

### 4. إضافة Environment Variables في Vercel
في صفحة Project Settings > Environment Variables، أضف:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/monabeauty
JWT_SECRET=your_random_secret_key_here_make_it_long_and_secure
ADMIN_EMAIL=admin@monabeauty.com
ADMIN_PASSWORD=your_secure_admin_password
PORT=5000
```

**مهم جداً:**
- استبدل `MONGODB_URI` بالـ Connection String من MongoDB Atlas
- اختر `JWT_SECRET` قوي وعشوائي (مثال: `mona_beauty_2024_super_secret_key_xyz123`)
- اختر `ADMIN_PASSWORD` قوي للدخول على لوحة التحكم

### 5. Deploy
- اضغط "Deploy"
- انتظر حتى ينتهي الـ Build
- الموقع هيكون جاهز على رابط مثل: `https://your-project.vercel.app`

### 6. إنشاء حساب الأدمن
بعد ما الموقع يشتغل، افتح:
```
https://your-project.vercel.app/admin-login-mona
```

استخدم:
- Email: `admin@monabeauty.com`
- Password: اللي حطيته في Environment Variables

---

## ملاحظات مهمة

### الصور
- الصور بتترفع على MongoDB كـ Base64
- لو عايز تستخدم خدمة أفضل للصور، استخدم Cloudinary أو AWS S3

### النطاق (Domain)
- ممكن تربط دومين خاص من Vercel Settings > Domains
- مثال: `www.mona-beauty.com`

### التحديثات
- أي تعديل تعمله وترفعه على GitHub، Vercel هيعمل Deploy تلقائي

---

## معلومات الاتصال في الموقع

- **العنوان:** المحلة الكبرى - ميدان الشون - عمارة الليثي - الدور الرابع - بيوتي إليجانت
- **واتساب:** +20 127 282 8240
- **فيسبوك:** https://www.facebook.com/share/17JTZmw7cp/

---

## المشاكل الشائعة

### لو الموقع مش شغال:
1. تأكد من الـ Environment Variables صح
2. تأكد من MongoDB Connection String صحيح
3. شوف الـ Logs في Vercel Dashboard

### لو الصور مش بتظهر:
- تأكد إن الصور اترفعت صح من لوحة التحكم
- تأكد من حجم الصورة مش كبير جداً (أقل من 5MB)

---

## الدعم الفني
لو عندك أي مشكلة، تواصل معنا على واتساب: +20 127 282 8240
