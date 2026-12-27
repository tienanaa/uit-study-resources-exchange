import { useState } from 'react';
import { Link } from 'react-router-dom';
import { registerStudent } from '../services/api';

export default function Register() {
  const [fullName, setFullName] = useState('');
  const [mssv, setMssv] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmed = mssv.trim();
    const email = trimmed.includes('@') ? trimmed.toLowerCase() : `${trimmed}@gm.uit.edu.vn`;
    if (!email.endsWith('@gm.uit.edu.vn')) {
      setMessage('Chỉ chấp nhận email sinh viên UIT có đuôi @gm.uit.edu.vn (BR-01).');
      return;
    }
    try {
      const res = await registerStudent({ fullName, email, password });
      setMessage(res.message || 'Đã gửi mã xác thực OTP về email UIT của bạn.');
    } catch (err) {
      setMessage(err.message);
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
          Xác thực sinh viên UIT (BR-01)
        </span>
        <h2 style={{ margin: 0, fontSize: '1.75rem' }}>Tham gia Studex UIT trong 1 phút</h2>
        <p style={{ margin: 0, opacity: 0.9, fontSize: '0.95rem' }}>
          Nhập MSSV để nhận mã OTP 6 số qua hộp thư sinh viên <strong>@gm.uit.edu.vn</strong>.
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
          <h1 className="auth-title">Đăng ký Studex</h1>
          <p className="auth-subtitle">Dành riêng cho sinh viên Trường ĐH Công nghệ Thông tin.</p>
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="reg-name">
              Họ và tên <span className="required-star">*</span>
            </label>
            <div className="uit-email-group">
              <input
                id="reg-name"
                type="text"
                placeholder="VD: Nguyễn Anh Kỳ"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="reg-mssv">
              Email sinh viên UIT <span className="required-star">*</span>
            </label>
            <div className="uit-email-group">
              <input
                id="reg-mssv"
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
            <label htmlFor="reg-password">
              Mật khẩu (tối thiểu 6 ký tự) <span className="required-star">*</span>
            </label>
            <div className="uit-email-group">
              <input
                id="reg-password"
                type="password"
                minLength={6}
                placeholder="Nhập mật khẩu"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ minHeight: 48, fontSize: '1rem' }}>
            Gửi mã xác thực OTP
          </button>
        </form>

        {message && <p className="error-text" style={{ margin: 0, textAlign: 'center' }}>{message}</p>}

        <p style={{ margin: 0, textAlign: 'center', fontSize: '0.92rem' }}>
          Đã có tài khoản?{' '}
          <Link
            to="/login"
            style={{ color: 'var(--color-green-deep)', fontWeight: 700, textDecoration: 'underline' }}
          >
            Đăng nhập
          </Link>
        </p>
      </div>
    </section>
  );
}
