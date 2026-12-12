import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const submit = async e => {
    e.preventDefault();
    const nextErrors = {};
    // التحقق من أن الحقول غير فارغة
    if (!username.trim()) nextErrors.username = true;
    if (!password) nextErrors.password = true;
    setErrors(nextErrors);
    setServerError('');
    if (Object.keys(nextErrors).length) return;

    setLoading(true);
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      
      // حفظ المستخدم والتوجيه
      login(data.user, data.token);
      navigate(location.state?.from || '/catalog', { replace: true });
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={submit} noValidate>
        <h1>Добро пожаловать!</h1>
        {serverError && <div className="error-banner">{serverError}</div>}
        
        <label>
          Логин
          <input value={username} onChange={e => { setUsername(e.target.value); setErrors(p => ({...p, username: false})); }} className={errors.username ? 'input-error' : ''} />
          {errors.username && <small className="field-error">Заполните обязательное поле</small>}
        </label>
        
        <label>
          Пароль
          <input type="password" value={password} onChange={e => { setPassword(e.target.value); setErrors(p => ({...p, password: false})); }} className={errors.password ? 'input-error' : ''} />
          {errors.password && <small className="field-error">Заполните обязательное поле</small>}
        </label>
        
        <button className="btn-primary full" disabled={loading}>{loading ? 'Вход...' : 'Войти'}</button>
      </form>
    </div>
  );
}