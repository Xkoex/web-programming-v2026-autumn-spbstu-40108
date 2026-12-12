import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Header() {
  const { user, token, logout } = useAuth();
  const { totalCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      // إرسال طلب تسجيل الخروج للسيرفر
      await fetch('/api/logout', { method: 'POST', headers: { Authorization: `Bearer ${token}` } });
    } catch (error) {
      // تجاهل الخطأ إن وجد لأننا سنمسح البيانات محلياً بأي حال
    }
    logout(); // مسح بيانات المستخدم من المتصفح
    navigate('/'); // توجيهه للصفحة الرئيسية
  };

  return (
    <header className="header">
      <Link to="/" className="brand"><span>Gadget</span> Hub</Link>
      <nav className="header-nav">
        <NavLink to="/catalog" className="nav-link">Каталог</NavLink>
        
        {/* عرض أزرار الدخول/الخروج حسب حالة المستخدم */}
        {user ? (
          <>
            <NavLink to="/cart" className="nav-link">
              Корзина
              {totalCount > 0 && <span className="cart-badge">{totalCount}</span>}
            </NavLink>
            {/* type="button" يمنع المتصفح من اعتباره زر إرسال نموذج */}
            <button type="button" className="nav-link nav-button" onClick={handleLogout}>Выйти</button>
          </>
        ) : (
          <Link to="/login" className="nav-link">Войти</Link>
        )}
      </nav>
    </header>
  );
}