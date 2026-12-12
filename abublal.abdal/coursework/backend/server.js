const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 8080;

// تفعيل CORS للسماح للواجهة بالاتصال بالسيرفر
app.use(cors());
app.use(express.json()); // للسماح بقراءة بيانات JSON المرسلة من الواجهة

const goodsPath = path.join(__dirname, 'goods.json');
const ordersPath = path.join(__dirname, 'orders.json');

// 1. مسار تسجيل الدخول
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  // التحقق من بيانات ثابتة (كما هو مسموح في المشروع)
  if (username === 'admin' && password === '1234') {
    res.json({ user: { username: 'admin' }, token: 'token-admin-123' });
  } else {
    res.status(401).json({ message: 'Такого пользователя нет, возможно неправильный логин или пароль' });
  }
});

// 2. مسار تسجيل الخروج
app.post('/logout', (req, res) => {
  res.json({ success: true });
});

// 3. مسار جلب المنتجات
app.get('/goods', (req, res) => {
  fs.readFile(goodsPath, 'utf8', (err, data) => {
    if (err) return res.status(500).json({ message: 'Error reading goods' });
    res.json(JSON.parse(data)); // تحويل النص إلى كائن JSON وإرساله
  });
});

// 4. مسار جلب سجل الطلبات
app.get('/orders', (req, res) => {
  fs.readFile(ordersPath, 'utf8', (err, data) => {
    if (err) return res.status(500).json({ message: 'Error reading orders' });
    let orders = [];
    try { 
      // حماية: إذا كان الملف فارغاً لا ينهار السيرفر
      if (data.trim() !== '') orders = JSON.parse(data); 
    } catch (e) {}
    res.json(orders);
  });
});

// 5. مسار إنشاء طلب جديد
app.post('/orders', (req, res) => {
  const newOrder = req.body;
  newOrder.id = Date.now(); // توليد رقم طلب فريد بناءً على الوقت
  newOrder.date = new Date().toLocaleString('ru-RU'); // تاريخ الطلب بالروسية

  fs.readFile(ordersPath, 'utf8', (err, data) => {
    if (err) return res.status(500).json({ message: 'Error reading orders' });
    let orders = [];
    try { if (data.trim() !== '') orders = JSON.parse(data); } catch (e) {}
    
    orders.push(newOrder); // إضافة الطلب الجديد للمصفوفة
    // حفظ المصفوفة المحدثة في الملف
    fs.writeFile(ordersPath, JSON.stringify(orders, null, 2), (err) => {
      if (err) return res.status(500).json({ message: 'Error saving order' });
      res.status(201).json({ order: newOrder });
    });
  });
});

app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));