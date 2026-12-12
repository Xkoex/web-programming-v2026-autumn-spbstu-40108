import { useEffect } from 'react';
import { useCart } from '../context/CartContext';

export default function ProductModal({ product, onClose }) {
  const { cartItems, addToCart, updateQuantity } = useCart();
  const item = cartItems.find(x => x.id === product.id);

  // إغلاق النافذة عند الضغط على زر Esc
  useEffect(() => {
    const handleKey = (e) => { 
      if (e.key === 'Escape') {
        onClose(); 
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    // الإغلاق عند النقر على الخلفية السوداء
    <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
      <section className="product-modal">
        <button type="button" className="modal-close" onClick={onClose}>×</button>
        <div className="modal-image">
          <img 
            src={product.image} 
            alt={product.name} 
            onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/400x400/f3f6fa/484848?text=Нет+фото'; }}
          />
        </div>
        <div className="modal-details">
          <h2>{product.name}</h2>
          <p>Описание товара не указано в исходных данных.</p>
          <h3>Характеристики</h3>
          <p>Характеристики отсутствуют в исходных данных.</p>
          <strong style={{ fontSize: '24px', color: '#1764f5' }}>
            {product.price ? `${product.price.toLocaleString('ru-RU')} ₽` : 'Цена не указана'}
          </strong>
          
          {item ? (
            <div className="quantity-control" style={{ marginTop: '15px' }}>
              <button type="button" onClick={() => updateQuantity(product.id, -1)}>−</button>
              <span>{item.quantity}</span>
              <button type="button" onClick={() => updateQuantity(product.id, 1)}>+</button>
            </div>
          ) : (
            <button type="button" className="btn-primary" style={{ marginTop: '15px' }} onClick={() => addToCart(product)}>В корзину</button>
          )}
        </div>
      </section>
    </div>
  );
}