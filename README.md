# Ziad iPhone Store - Student MUI Version

نسخة تعليمية مبسطة مبنية بـ React وMaterial UI فقط.

## التشغيل

```bash
npm install
npm run dev
```

## API

الرابط الافتراضي:

```text
https://knowledgeshop.runasp.net/api
```

يمكن تغييره بإنشاء ملف `.env`:

```text
VITE_API_BASE_URL=https://knowledgeshop.runasp.net/api
```

## ملاحظات مهمة

- إضافة السلة ترسل `POST /Carts`.
- الشراء يرسل `POST /Checkouts`.
- طلبات المستخدم غير موجودة في توثيق API؛ لذلك الطلبات موجودة للأدمن فقط.
- طلبات الأدمن تستخدم `GET /admin/orders?status=Approved`.
