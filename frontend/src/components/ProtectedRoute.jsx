import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import LoginPromptModal from './LoginPromptModal';

export default function ProtectedRoute({ children, featureName = 'sử dụng chức năng này' }) {
  const { isLoggedIn } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (isLoggedIn) return children;

  const redirectPath = `${location.pathname}${location.search}`;

  return (
    <LoginPromptModal
      redirectTo={redirectPath}
      description={`Vui lòng đăng nhập tài khoản Studex UIT để ${featureName}.`}
      onClose={() => navigate('/products', { replace: true })}
    />
  );
}
