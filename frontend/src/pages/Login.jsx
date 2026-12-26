import { useState } from 'react';
import { Link } from 'react-router-dom';
import { loginStudent } from '../services/api';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      await loginStudent({ email, password });
      setMessage('Đăng nhập thành công!');
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <section className="card form-grid" style={{ maxWidth: 440, margin: '0 auto' }}>
      <h1 style={{ margin: 0 }}>Đăng nhập Studex UIT</h1>
      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="login-email">Email sinh viên UIT</label>
          <input
            id="login-email"
            type="email"
            className="input"
            placeholder="mssv@gm.uit.edu.vn"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="login-password">Mật khẩu</label>
          <input
            id="login-password"
            type="password"
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Đăng nhập
        </button>
      </form>
      {message && <p className="muted" style={{ margin: 0 }}>{message}</p>}
      <p className="muted" style={{ margin: 0 }}>
        Chưa có tài khoản? <Link to="/register" style={{ color: 'var(--brand-primary)' }}>Đăng ký bằng email UIT</Link>
      </p>
    </section>
  );
}
