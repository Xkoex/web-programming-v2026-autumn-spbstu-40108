import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [start, setStart] = useState(0); // متغير لبداية عرض الكاروسيل
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch('/api/goods').then(res => res.json()).then(setProducts).catch(() => setProducts([]));
  }, []);

  // عرض 3 منتجات بناءً على نقطة البداية (start)
  const visible = products.length ? [0, 1, 2].map(offset => products[(start + offset) % products.length]) : [];
  
  // دالة تحريك الكاروسيل (باستخدام باقي القسمة لضمان الدوران اللانهائي)
  const move = dir => setStart(current => (current + dir + products.length) % products.length);

  return (
    <div className="home-page">
      <section className="hero">
        <h1>Добро пожаловать в Gadget Hub</h1>
        <p>Магазин надежных гаджетов</p>
        <Link to="/catalog" className="btn-primary">Перейти в каталог</Link>
      </section>
      
      <section className="home-products">
        <div className="section-heading">
          <div><h2>Каталог товаров</h2></div>
          <div className="slider-arrows">
            {/* أزرار التمرير مع type="button" */}
            <button type="button" onClick={() => move(-1)} disabled={!products.length}>‹</button>
            <button type="button" onClick={() => move(1)} disabled={!products.length}>›</button>
          </div>
        </div>
        <div className="product-grid">
          {visible.map(p => <ProductCard key={p.id} product={p} onOpen={setSelected} />)}
        </div>
      </section>
      
      <section className="benefits">
        <h2>Преимущества</h2>
        <div className="benefits-grid">
          <article><h3>Утром заказали, вечером получили</h3></article>
          <article><h3>С товаром что-то не так? Вернем деньги</h3></article>
          <article><h3>Только оригинальные товары</h3></article>
        </div>
      </section>
      
      {selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}