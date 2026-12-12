import { useCart } from '../context/CartContext';

export default function ProductCard({ product, onOpen }) {
  const { cartItems, addToCart, updateQuantity } = useCart();
  // البحث عن المنتج في السلة لمعرفة الكمية المضافة
  const item = cartItems.find(x => x.id === product.id);

  return (
    <article className="product-card">
      {/* فتح نافذة التفاصيل */}
      <button type="button" className="product-open" onClick={() => onOpen(product)}>
        <div className="product-image-wrap">
          {/* عرض العلامات (Новинка / Хит) */}
          <div className="product-labels">
            {product.isNew && <span className="label-new">Новинка</span>}
            {product.isHit && <span className="label-hit">Хит</span>}
          </div>
          
          {/* الصورة مع كود بديل في حال عدم تحميلها */}
          <img 
            src={product.image} 
            alt={product.name} 
            onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/400x400/f3f6fa/484848?text=Нет+фото'; }}
          />
        </div>
        <h3>{product.name}</h3>
      </button>
      
      <div className="product-meta">
        {/* عرض السعر مع تنسيق الآلاف */}
        <span style={{ fontWeight: 'bold', fontSize: '18px', color: '#252525' }}>
          {product.price ? `${product.price.toLocaleString('ru-RU')} ₽` : 'Цена не указана'}
        </span>
      </div>

      {/* إذا كان في السلة نعرض أزرار الكمية، وإلا نعرض زر الإضافة */}
      {item ? (
        <div className="quantity-control">
          <button type="button" onClick={() => updateQuantity(product.id, -1)}>−</button>
          <span>{item.quantity} шт.</span>
          <button type="button" onClick={() => updateQuantity(product.id, 1)}>+</button>
        </div>
      ) : (
        <button type="button" className="btn-primary full" onClick={() => addToCart(product)}>В корзину</button>
      )}
    </article>
  );
}