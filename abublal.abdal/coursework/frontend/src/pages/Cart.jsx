import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { token } = useAuth();
  const { cartItems, updateQuantity, removeItems } = useCart();
  
  const [tab, setTab] = useState('cart');
  const [selected, setSelected] = useState([]);
  const [confirm, setConfirm] = useState(null);
  const [success, setSuccess] = useState(null);
  
  // حالات نموذج الدفع
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [fulfillment, setFulfillment] = useState('pickup');
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState('');
  const [giftWrap, setGiftWrap] = useState(false);
  
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [orders, setOrders] = useState([]);
  const [busy, setBusy] = useState(false);

  const allSel = cartItems.length > 0 && selected.length === cartItems.length;
  const selItems = cartItems.filter(i => selected.includes(i.id));
  
  // حساب الإجمالي للسعر
  const total = selItems.reduce((sum, item) => sum + (item.price || 0) * item.quantity, 0);

  // جلب سجل الطلبات عند التبديل للتبويب
  useEffect(() => {
    if (tab !== 'orders') {
      return;
    }
    fetch('/api/orders', { headers: { Authorization: `Bearer ${token}` } }).then(r => r.json()).then(setOrders);
  }, [tab, token]);

  const submit = async e => {
    e.preventDefault();
    const errs = {};
    
    // التحقق من منطقية رقم الهاتف (10 أرقام على الأقل)
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      errs.phone = true;
    }
    
    // التحقق من صحة البريد الإلكتروني
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = true;
    }
    
    if (fulfillment === 'delivery' && !address.trim()) {
      errs.address = true;
    }
    if (!payment) {
      errs.payment = true;
    }
    
    setErrors(errs);
    if (Object.keys(errs).length) {
      return;
    }
    if (selItems.length === 0) {
      return setServerError('Выберите товары для заказа');
    }

    setBusy(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ customer: { phone, email }, fulfillment, address, payment, giftWrap, items: selItems, totalPrice: total })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message);
      }
      
      setSuccess(data.order);
      removeItems(selItems.map(i => i.id));
      setSelected([]);
    } catch (err) { 
      setServerError(err.message); 
    } finally { 
      setBusy(false); 
    }
  };

  return (
    <section className="cart-page">
      <div className="tabs">
        <button type="button" className={tab === 'cart' ? 'tab-active' : ''} onClick={() => setTab('cart')}>Корзина</button>
        <button type="button" className={tab === 'orders' ? 'tab-active' : ''} onClick={() => setTab('orders')}>История заказов</button>
      </div>

      {tab === 'orders' ? (
        // سجل الطلبات
        <div className="order-history">
          {orders.length === 0 ? <p>У вас пока нет заказов</p> : orders.map(o => (
            <article className="history-row" key={o.id}>
              <strong>№ {o.id} — {o.date}</strong>
              <span>{o.items.reduce((s, i) => s + i.quantity, 0)} товара</span>
              <strong>{o.totalPrice ? `${o.totalPrice.toLocaleString('ru-RU')} ₽` : ''}</strong>
            </article>
          ))}
        </div>
      ) : cartItems.length === 0 ? (
        // السلة الفارغة
        <div className="empty-cart">
          <h2>Пока пусто</h2><p>Ознакомьтесь с новинками и хитами на главной</p>
          <Link to="/catalog" className="btn-primary">Перейти в каталог</Link>
        </div>
      ) : (
        // محتوى السلة
        <div className="cart-content">
          <div className="cart-list">
            <div className="cart-list-actions">
              <label className="check-line">
                <input type="checkbox" checked={allSel} onChange={() => setSelected(allSel ? [] : cartItems.map(i => i.id))} /> 
                Выбрать все
              </label>
              {selected.length > 0 && (
                <button type="button" className="text-button" onClick={() => setConfirm(selected)}>Удалить выбранные</button>
              )}
            </div>
            
            {cartItems.map(i => (
              <article className="cart-item" key={i.id}>
                <input type="checkbox" checked={selected.includes(i.id)} onChange={() => setSelected(p => p.includes(i.id) ? p.filter(id => id !== i.id) : [...p, i.id])} />
                <img 
                  src={i.image} 
                  alt={i.name} 
                  onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/100x100/f3f6fa/484848?text=Нет+фото'; }}
                />
                <h3>{i.name}</h3>
                <strong>{i.price ? `${i.price.toLocaleString('ru-RU')} ₽` : 'Цена не указана'}</strong>
                <div className="quantity-control">
                  <button type="button" onClick={() => updateQuantity(i.id, -1)}>−</button>
                  <span>{i.quantity}</span>
                  <button type="button" onClick={() => updateQuantity(i.id, 1)}>+</button>
                </div>
                <button type="button" className="text-button" onClick={() => setConfirm([i.id])}>Удалить</button>
              </article>
            ))}

            <div className="cart-total">
              <span>Итого:</span>
              <strong style={{ fontSize: '20px', color: '#1764f5' }}>
                {total > 0 ? `${total.toLocaleString('ru-RU')} ₽` : 'Выберите товары'}
              </strong>
            </div>
          </div>

          {/* نموذج إتمام الطلب */}
          <form className="checkout" onSubmit={submit} noValidate>
            <h2>Оформление заказа</h2>
            {serverError && <p className="field-error">{serverError}</p>}
            
            <div className="form-two">
              <label>
                Телефон *
                <input 
                  type="tel" 
                  value={phone} 
                  className={errors.phone ? 'input-error' : ''} 
                  onChange={e => { setPhone(e.target.value); setErrors(p => ({...p, phone: false})); }} 
                  placeholder="+7 (999) 123-45-67"
                />
                {errors.phone && <small className="field-error">Введите корректный номер (от 10 цифр)</small>}
              </label>
              <label>
                E-mail
                <input 
                  type="email" 
                  value={email} 
                  className={errors.email ? 'input-error' : ''} 
                  onChange={e => { setEmail(e.target.value); setErrors(p => ({...p, email: false})); }} 
                  placeholder="example@mail.ru"
                />
                {errors.email && <small className="field-error">Некорректный E-mail</small>}
              </label>
            </div>

            <div className="radio-row">
              <label><input type="radio" checked={fulfillment === 'pickup'} onChange={() => setFulfillment('pickup')} /> Самовывоз</label>
              <label><input type="radio" checked={fulfillment === 'delivery'} onChange={() => setFulfillment('delivery')} /> Доставка</label>
            </div>
            
            {fulfillment === 'delivery' && (
              <label>
                Адрес *
                <input value={address} className={errors.address ? 'input-error' : ''} onChange={e => setAddress(e.target.value)} />
                {errors.address && <small className="field-error">Заполните адрес доставки</small>}
              </label>
            )}

            <label>
              Оплата *
              <select value={payment} className={errors.payment ? 'input-error' : ''} onChange={e => setPayment(e.target.value)}>
                <option value="">Не выбрано</option>
                <option value="card">По карте</option>
                <option value="cash">Наличными</option>
              </select>
              {errors.payment && <small className="field-error">Выберите способ оплаты</small>}
            </label>

            <label className="check-line"><input type="checkbox" checked={giftWrap} onChange={e => setGiftWrap(e.target.checked)} /> Нужна упаковка</label>
            {/* زر إرسال النموذج (type="submit" هو الافتراضي داخل form، لا يحتاج تحديده) */}
            <button className="btn-primary" disabled={busy}>{busy ? 'Отправка...' : 'Оформить заказ'}</button>
          </form>
        </div>
      )}

      {/* نافذة تأكيد الحذف */}
      {confirm && (
        <div className="modal-backdrop">
          <div className="confirm-dialog">
            <h2>Вы уверены?</h2>
            <div className="dialog-actions">
              <button type="button" className="btn-pink" onClick={() => setConfirm(null)}>Отмена</button>
              <button type="button" className="btn-primary" onClick={() => { removeItems(confirm); setSelected([]); setConfirm(null); }}>Да, удалить</button>
            </div>
          </div>
        </div>
      )}
      
      {/* نافذة النجاح */}
      {success && (
        <div className="modal-backdrop">
          <div className="success-dialog">
            <h2>Спасибо за заказ!</h2>
            <p>Номер: {success.id}</p>
            <button type="button" className="btn-primary" onClick={() => { setSuccess(null); setTab('orders'); }}>Ок</button>
          </div>
        </div>
      )}
    </section>
  );
}