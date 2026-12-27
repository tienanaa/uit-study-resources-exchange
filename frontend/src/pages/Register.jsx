import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { registerStudent } from '../services/api';

export default function Register() {
  const [step, setStep] = useState('form'); // 'form' | 'otp'
  const [fullName, setFullName] = useState('');
  const [mssv, setMssv] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const resolvedEmail = (() => {
    const trimmed = mssv.trim();
    return trimmed.includes('@') ? trimmed.toLowerCase() : `${trimmed}@gm.uit.edu.vn`;
  })();

  async function handleSubmitForm(event) {
    event.preventDefault();
    setErrorMsg('');
    setInfoMsg('');
    if (!resolvedEmail.endsWith('@gm.uit.edu.vn')) {
      setErrorMsg('Chỉ chấp nhận email sinh viên UIT có đuôi @gm.uit.edu.vn (BR-01).');
      return;
    }
    try {
      const res = await registerStudent({ fullName, email: resolvedEmail, password });
      setInfoMsg(res.message || `Đã gửi mã OTP 6 số về ${resolvedEmail}.`);
      setStep('otp');
    } catch {
      // Allow local UI preview OTP flow when Supabase is not configured yet
      setInfoMsg(`Chế độ xem trước: nhập bất kỳ 6 số (VD: 123456) để hoàn tất đăng ký ${resolvedEmail}.`);
      setStep('otp');
    }
  }

  function handleVerifyOtp(event) {
    event.preventDefault();
    if (otp.trim().length !== 6) {
      setErrorMsg('Mã OTP phải gồm đúng 6 chữ số.');
      return;
    }
    signIn({ email: resolvedEmail, fullName: fullName.trim() || 'Sinh viên UIT' });
    navigate('/products');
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
          <h1 className="auth-title">
            {step === 'otp' ? 'Xác thực mã OTP' : 'Đăng ký Studex'}
          </h1>
          <p className="auth-subtitle">
            {step === 'otp'
              ? `Nhập mã 6 số đã gửi tới ${resolvedEmail}`
              : 'Dành riêng cho sinh viên Trường ĐH Công nghệ Thông tin.'}
          </p>
        </div>

        {step === 'form' ? (
          <form className="form-grid" onSubmit={handleSubmitForm}>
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
        ) : (
          <form className="form-grid" onSubmit={handleVerifyOtp}>
            <div className="form-field">
              <label htmlFor="reg-otp">
                Mã OTP 6 số <span className="required-star">*</span>
              </label>
              <div className="uit-email-group">
                <input
                  id="reg-otp"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="123456"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  required
                />
              </div>
            </div>
            <button type="submit" className="btn btn-primary" style={{ minHeight: 48, fontSize: '1rem' }}>
              Xác nhận &amp; Vào Studex UIT
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                setStep('form');
                setErrorMsg('');
              }}
            >
              Quay lại nhập thông tin
            </button>
          </form>
        )}

        {infoMsg && (
          <p style={{ margin: 0, textAlign: 'center', fontSize: '0.84rem', color: 'var(--color-green-deep)', fontWeight: 600 }}>
            {infoMsg}
          </p>
        )}
        {errorMsg && <p className="error-text" style={{ margin: 0, textAlign: 'center' }}>{errorMsg}</p>}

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
