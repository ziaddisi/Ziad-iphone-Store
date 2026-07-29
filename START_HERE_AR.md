# ابدأ من هنا يا زياد

هذه النسخة مبسطة للتعلّم والمناقشة.

## التشغيل

```bash
npm install
npm run dev
```

## ترتيب فهم المشروع

1. `src/main.jsx` يشغل React ويضيف Theme وReact Query وAuthProvider.
2. `src/App.jsx` يحتوي جميع Routes.
3. `src/api/axiosClient.js` يحتوي رابط API ويضيف Token تلقائيا.
4. `src/context/AuthContext.jsx` يحفظ تسجيل الدخول والخروج.
5. `Products.jsx` يجلب المنتجات باستخدام `useQuery`.
6. `ProductDetails.jsx` يضيف المنتج للسلة باستخدام `useMutation`.
7. `Cart.jsx` يعرض ويعدل ويحذف عناصر السلة.
8. `Checkout.jsx` يرسل `PaymentMethod` إلى `/Checkouts`.
9. `AdminOrders.jsx` يعرض طلبات الأدمن من `/admin/orders`.

## ملاحظة

صفحة Admin Orders تحتاج حساب Admin حقيقي. الحساب العادي قد يعطي 401 أو 403، وهذا طبيعي.
