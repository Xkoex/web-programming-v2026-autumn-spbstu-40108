import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { user, token } = useAuth();
  
  // إذا لم يكن هناك مستخدم أو توكن، يتم تحويله لصفحة الدخول
  if (!user || !token) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
}