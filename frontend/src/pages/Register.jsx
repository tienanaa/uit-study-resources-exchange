import { useState } from 'react';
import { Link } from 'react-router-dom';
import { registerStudent } from '../services/api';

export default function Register() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    if (!email.trim().toLowerCase().endsWith('@gm.uit.edu.vn')) {
      setMessage('Chỉ chấp nhận email sinh viên UIT có đuôi @gm.uit.edu.vn (BR-01).');
      return;
    }
    try {
      const res = await registerStudent({ fullName, email, password });
      setMessage(res.message || 'Đăng ký thành công, kiểm tra email UIT để nhập OTP.');
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <section className="card form-grid" style={{ maxWidth: 440, margin: '0 auto' }}>
      <h1 style={{ margin: 0 }}>Đăng ký sinh viên UIT</h1>
      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="reg-name">Họ và tên</label>
          <input
            id="reg-name"
            className="input"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="reg-email">Email sinh viên (@gm.uit.edu.vn)</label>
          <input
            id="reg-email"
            type="email"
            className="input"
            placeholder="2252xxxx@gm.uit.edu.vn"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="reg-password">Mật khẩu (tối thiểu 6 ký tự)</label>
          <input
            id="reg-password"
            type="password"
            minLength={6}
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Gửi mã xác thực OTP
        </button>
      </form>
      {message && <p className="muted" style={{ margin: 0 }}>{message}</p>}
      <p className="muted" style={{ margin: 0 }}>
        Đã có tài khoản? <Link to="/login" style={{ color: 'var(--brand-primary)' }}>Đăng nhập</Link>
      </p>
    </section>
  );
}
