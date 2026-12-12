import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // جلب الطلبات من الـ Backend
  useEffect(() => {
    fetch('http://localhost:8080/orders')
      .then(res => {
        if (!res.ok) throw new Error('Ошибка сети');
        return res.json();
      })
      .then(data => {
        // ترتيب الطلبات من الأحدث للأقدم
        const sortedOrders = data.sort((a, b) => b.id - a.id);
        setOrders(sortedOrders);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="page-title">Загрузка истории заказов...</div>;
  if (error) return <div className="page-title">Ошибка: {error}</div>;

  // إذا لم تكن هناك طلبات
  if (orders.length === 0) {
    return (
      <div className="no-orders">
        <h2>У вас пока нет заказов</h2>
        <p style={{ color: 'var(--color-gray)', marginBottom: '20px' }}>
          Самое время выбрать что-то интересное в нашем каталоге!
        </p>
        <Link to="/catalog" className="btn-primary">Перейти в каталог</Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="page-title">История заказов</h1>
      
      <div className="orders-container">
        {orders.map(order => {
          // حساب إجمالي عدد القطع في الطلب
          const totalItems = order.items.reduce((sum, item) => sum + item.quantity, 0);
          
          return (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <span className="order-id">Заказ №{order.id}</span>
                <span className="order-date">{order.date}</span>
              </div>
              
              <div className="order-details">
                <div className="order-items-preview">
                  <ul>
                    {order.items.map((item, index) => (
                      <li key={index}>
                        {item.name} — {item.quantity} шт. ({(item.price * item.quantity).toLocaleString()} ₽)
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="order-summary-info">
                  <div className="order-total">
                    Итого: {order.totalPrice.toLocaleString()} ₽
                  </div>
                  <div style={{ marginBottom: '10px', fontSize: '14px', color: 'var(--color-gray)' }}>
                    Товаров: {totalItems} шт.
                  </div>
                  <span className="order-status">Выполнен</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Orders;