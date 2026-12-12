import { useEffect, useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';

// قواعد استخراج النوع واللون من اسم المنتج
const TYPE_RULES = [
  ['Смартфоны', /смартфон/i], ['Фитнес браслеты', /фитнес-браслет/i],
  ['Портативная акустика', /колонка|акустика/i], ['Очки виртуальной реальности', /очки виртуальной реальности|шлем виртуальной реальности/i],
  ['Электротранспорт', /чемодан-скутер/i], ['Умные часы', /смарт-часы|часы с gps|часы/i]
];
const COLORS = ['красный', 'оранжевый', 'желтый', 'зеленый', 'голубой', 'синий', 'фиолетовый'];

function getType(name) { return TYPE_RULES.find(([, r]) => r.test(name))?.[0] || ''; }
function getColor(name) { const l = name.toLowerCase(); return COLORS.find(c => l.includes(c)) || ''; }

export default function Catalog() {
  const [products, setProducts] = useState([]);
  
  // حالات الفلاتر (المؤقتة حتى الضغط على "Показать")
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  
  // الحالات المطبقة فعلياً
  const [appliedTypes, setAppliedTypes] = useState([]);
  const [appliedColors, setAppliedColors] = useState([]);
  const [appliedMin, setAppliedMin] = useState('');
  const [appliedMax, setAppliedMax] = useState('');

  const [sortBy, setSortBy] = useState('default'); 
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const PAGE_SIZE = 9; // 9 منتجات في الصفحة

  useEffect(() => {
    fetch('/api/goods').then(r => r.json()).then(setProducts).finally(() => setLoading(false));
  }, []);

  const types = useMemo(() => [...new Set(products.map(p => getType(p.name)).filter(Boolean))], [products]);
  const colors = useMemo(() => [...new Set(products.map(p => getColor(p.name)).filter(Boolean))], [products]);

  // تطبيق الفلاتر والترتيب (useMemo لتحسين الأداء)
  const filteredAndSorted = useMemo(() => {
    let result = products.filter(p => {
      const type = getType(p.name); 
      const color = getColor(p.name);
      const typeMatch = !appliedTypes.length || appliedTypes.includes(type);
      const colorMatch = !appliedColors.length || appliedColors.includes(color);
      const minMatch = !appliedMin || p.price >= Number(appliedMin);
      const maxMatch = !appliedMax || p.price <= Number(appliedMax);
      return typeMatch && colorMatch && minMatch && maxMatch;
    });

    if (sortBy === 'cheap') result.sort((a, b) => a.price - b.price);
    if (sortBy === 'expensive') result.sort((a, b) => b.price - a.price);
    if (sortBy === 'new') result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    if (sortBy === 'popular') result.sort((a, b) => (b.isHit ? 1 : 0) - (a.isHit ? 1 : 0));

    return result;
  }, [products, appliedTypes, appliedColors, appliedMin, appliedMax, sortBy]);

  const pages = Math.max(1, Math.ceil(filteredAndSorted.length / PAGE_SIZE));
  const shown = filteredAndSorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggle = (val, list, setter) => setter(p => p.includes(val) ? p.filter(i => i !== val) : [...p, val]);
  
  const apply = () => { 
    setAppliedTypes(selectedTypes); 
    setAppliedColors(selectedColors); 
    setAppliedMin(minPrice);
    setAppliedMax(maxPrice);
    setPage(1); 
  };
  
  const reset = () => { 
    setSelectedTypes([]); setSelectedColors([]); setMinPrice(''); setMaxPrice('');
    setAppliedTypes([]); setAppliedColors([]); setAppliedMin(''); setAppliedMax('');
    setPage(1); setSortBy('default');
  };

  // خوارزمية الترقيم المطلوبة (1, 2, 3, ..., N)
  const renderPagination = () => {
    const pageNumbers = [];
    if (pages <= 3) {
      for (let i = 1; i <= pages; i++) pageNumbers.push(i);
    } else {
      if (page <= 3) {
        pageNumbers.push(1, 2, 3, '...', pages);
      } else if (page >= pages - 2) {
        pageNumbers.push(1, '...', pages - 2, pages - 1, pages);
      } else {
        pageNumbers.push(1, '...', page, '...', pages);
      }
    }
    
    return pageNumbers.map((n, i) => 
      n === '...' ? <span key={i} style={{ padding: '0 10px' }}>...</span> : 
      <button type="button" key={i} className={page === n ? 'current' : ''} onClick={() => setPage(n)}>{n}</button>
    );
  };

  return (
    <div className="catalog-page">
      <h1 className="page-title">Каталог товаров</h1>
      <div className="catalog-layout">
        <main className="catalog-main">
          
          {/* أزرار الترتيب (Chips) */}
          <div className="catalog-toolbar">
            <div className="sort-chips">
              <button type="button" className={sortBy === 'new' ? 'active' : ''} onClick={() => {setSortBy('new'); setPage(1)}}>Новые</button>
              <button type="button" className={sortBy === 'popular' ? 'active' : ''} onClick={() => {setSortBy('popular'); setPage(1)}}>Популярные</button>
              <button type="button" className={sortBy === 'cheap' ? 'active' : ''} onClick={() => {setSortBy('cheap'); setPage(1)}}>Подешевле</button>
              <button type="button" className={sortBy === 'expensive' ? 'active' : ''} onClick={() => {setSortBy('expensive'); setPage(1)}}>Подороже</button>
            </div>
          </div>
          
          {loading ? <p>Загрузка...</p> : !shown.length ? <p className="empty-state">Товары не найдены</p> : (
            <div className="product-grid">
              {shown.map(p => <ProductCard key={p.id} product={p} onOpen={setSelected} />)}
            </div>
          )}
          
          {pages > 1 && <div className="pagination">{renderPagination()}</div>}
        </main>

        {/* الشريط الجانبي للفلاتر */}
        <aside className="filters">
          <h2>Фильтры</h2>
          <div className="filter-group">
            <h3>Цена, ₽</h3>
            <div className="price-inputs">
              <input type="number" placeholder="От" value={minPrice} onChange={e => setMinPrice(e.target.value)} />
              <input type="number" placeholder="До" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} />
            </div>
          </div>
          <div className="filter-group">
            <h3>Тип товара</h3>
            {types.map(t => <label className="check-line" key={t}><input type="checkbox" checked={selectedTypes.includes(t)} onChange={() => toggle(t, selectedTypes, setSelectedTypes)} />{t}</label>)}
          </div>
          <div className="filter-group">
            <h3>Цвет</h3>
            {colors.map(c => <label className="check-line" key={c}><input type="checkbox" checked={selectedColors.includes(c)} onChange={() => toggle(c, selectedColors, setSelectedColors)} />{c}</label>)}
          </div>
          <button type="button" className="btn-primary full" onClick={apply}>Показать</button>
          <button type="button" className="btn-pink full" onClick={reset}>Сбросить</button>
        </aside>
      </div>
      {selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}