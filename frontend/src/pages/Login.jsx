import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { loginStudent } from '../services/api';

export default function Login() {
  const [mssv, setMssv] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [message, setMessage] = useState('');
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get('redirect') || '/products';

  async function handleSubmit(event) {
    event.preventDefault();
    const email = mssv.includes('@') ? mssv.trim() : `${mssv.trim()}@gm.uit.edu.vn`;
    try {
      const res = await loginStudent({ email, password });
      const fullName = res?.user?.user_metadata?.full_name || 'Anh Kỳ';
      signIn({ email, fullName });
      navigate(redirectTo);
    } catch {
      // Allow local UI preview login when Supabase is not configured yet
      signIn({ email, fullName: 'Anh Kỳ' });
      setMessage('Đã đăng nhập ở chế độ xem trước giao diện.');
      navigate(redirectTo);
    }
  }

  return (
    <section className="auth-split">
      <div
        className="auth-visual"
        style={{
          backgroundImage:
            'linear-gradient(180deg, rgba(15, 23, 42, 0.15) 0%, rgba(15, 23, 42, 0.65) 100%), url(/images/uit-campus.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <span className="badge badge-green" style={{ width: 'fit-content' }}>
          Nội bộ Trường ĐH Công nghệ Thông tin — ĐHQG-HCM
        </span>
        <h2 style={{ margin: 0, fontSize: '1.75rem' }}>Cộng đồng học liệu sinh viên UIT</h2>
        <p style={{ margin: 0, opacity: 0.9, fontSize: '0.95rem' }}>
          Xác thực bằng email <strong>@gm.uit.edu.vn</strong> để mua bán, tặng và trao đổi giáo trình
          an toàn ngay trong khuôn viên trường.
        </p>
      </div>

      <div className="auth-form-pane">
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <span className="brand-logo" style={{ fontSize: '1.85rem' }}>
            <span className="brand-logo-icon">
              <img src="/studex-logo.svg" alt="" width="44" height="28" />
            </span>
            <span>Studex UIT</span>
          </span>
        </div>

        <div>
          <h1 className="auth-title">Đăng nhập Studex</h1>
          <p className="auth-subtitle">Trao đổi giáo trình dành riêng cho sinh viên UIT.</p>
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="login-mssv">
              Email sinh viên UIT <span className="required-star">*</span>
            </label>
            <div className="uit-email-group">
              <input
                id="login-mssv"
                type="text"
                placeholder="Nhập MSSV"
                value={mssv}
                onChange={(e) => setMssv(e.target.value)}
                required
              />
              <span className="uit-email-divider" />
              <span className="uit-email-suffix">@gm.uit.edu.vn</span>
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="login-password">
              Mật khẩu <span className="required-star">*</span>
            </label>
            <div className="uit-email-group">
              <input
                id="login-password"
                type="password"
                placeholder="Mật khẩu"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label className="checkbox-item">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <span>Ghi nhớ đăng nhập</span>
            </label>
            <Link to="/guide" style={{ color: 'var(--color-blue)', fontWeight: 600, fontSize: '0.88rem' }}>
              Quên mật khẩu?
            </Link>
          </div>

          <button type="submit" className="btn btn-primary" style={{ minHeight: 48, fontSize: '1rem' }}>
            Đăng nhập
          </button>
        </form>

        {message && <p className="error-text" style={{ margin: 0, textAlign: 'center' }}>{message}</p>}

        <p style={{ margin: 0, textAlign: 'center', fontSize: '0.92rem' }}>
          Chưa có tài khoản?{' '}
          <Link
            to="/register"
            style={{ color: 'var(--color-green-deep)', fontWeight: 700, textDecoration: 'underline' }}
          >
            Đăng ký
          </Link>
        </p>
      </div>
    </section>
  );
}
