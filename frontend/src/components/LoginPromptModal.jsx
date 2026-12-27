import { Link } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

export default function LoginPromptModal({
  description,
  redirectTo = '/products',
  onClose,
}) {
  const loginHref = `/login?redirect=${encodeURIComponent(redirectTo)}`;

  return (
    <div className="chat-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="auth-prompt-card" onClick={(e) => e.stopPropagation()}>
        {onClose && (
          <button
            type="button"
            className="chat-win-btn auth-prompt-close"
            onClick={onClose}
            aria-label="Đóng"
          >
            ✕
          </button>
        )}

        <div className="auth-prompt-mascot-wrap">
          <span className="auth-prompt-blob" aria-hidden="true" />
          <img src="/images/studex-mascot.png" alt="Mascot Studex UIT" />
        </div>

        <h2 className="auth-prompt-title">Bạn cần đăng nhập để tiếp tục</h2>
        <p className="auth-prompt-desc">
          {description ||
            'Vui lòng đăng nhập tài khoản Studex UIT để đăng bài bán hoặc lưu nhu cầu tìm sách của bạn.'}
        </p>

        <Link to={loginHref} className="btn btn-primary auth-prompt-cta" onClick={onClose}>
          Đăng nhập ngay
        </Link>

        <p className="auth-prompt-footer">
          Chưa có tài khoản?{' '}
          <Link to="/register" onClick={onClose}>
            Đăng ký
          </Link>
        </p>
      </div>
    </div>
  );
}

export function GlobalAuthPrompt() {
  const { authPrompt, closeAuthPrompt } = useAuth();
  if (!authPrompt) return null;
  return (
    <LoginPromptModal
      description={authPrompt.description}
      redirectTo={authPrompt.redirectTo}
      onClose={closeAuthPrompt}
    />
  );
}
