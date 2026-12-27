import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

export default function ProtectedRoute({ children, featureName = 'chức năng này' }) {
  const { isLoggedIn } = useAuth();
  const location = useLocation();

  if (isLoggedIn) return children;

  const redirectPath = `${location.pathname}${location.search}`;
  const loginUrl = `/login?redirect=${encodeURIComponent(redirectPath)}`;

  return (
    <section
      className="card form-grid"
      style={{ maxWidth: 460, margin: '2.5rem auto', textAlign: 'center', justifyItems: 'center', padding: '2rem 1.75rem' }}
    >
      <img src="/studex-logo.svg" alt="" width="48" height="30" />
      <h1 style={{ margin: 0, fontSize: '1.35rem', color: 'var(--color-heading)' }}>
        Yêu cầu đăng nhập sinh viên UIT
      </h1>
      <p className="muted" style={{ margin: 0 }}>
        Bạn cần đăng nhập bằng email <strong>@gm.uit.edu.vn</strong> để sử dụng {featureName}.
      </p>
      <div style={{ display: 'flex', gap: '0.65rem', width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}>
        <Link to={loginUrl} className="btn btn-primary" style={{ flex: 1 }}>
          Đăng nhập
        </Link>
        <Link to="/register" className="btn btn-outline-green" style={{ flex: 1 }}>
          Đăng ký
        </Link>
      </div>
      <Link to="/products" className="muted" style={{ fontSize: '0.82rem', textDecoration: 'underline' }}>
        Tiếp tục xem danh sách học liệu
      </Link>
    </section>
  );
}
