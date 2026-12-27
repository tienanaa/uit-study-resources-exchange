import { Link, useLocation } from 'react-router-dom';

export default function Footer() {
  const { pathname } = useLocation();
  const isLanding = pathname === '/';

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Link to="/" className="brand-logo">
          <span className="brand-logo-icon">
            <img src="/studex-logo.svg" alt="" width="34" height="22" />
          </span>
          <span>Studex UIT</span>
        </Link>

        {isLanding ? (
          <nav className="landing-footer-links" aria-label="Liên kết nhanh">
            <Link to="/products">Khám phá sách</Link>
            <a href="#cach-hoat-dong">Cách hoạt động</a>
            <Link to="/my-products?tab=demands&action=create">Nhờ tìm sách</Link>
          </nav>
        ) : (
          <div className="footer-contact">
            <div className="footer-row">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>Liên hệ: 090 111 xxxxx</span>
              <span style={{ opacity: 0.7 }}>hoặc</span>
              <a href="mailto:support@studex.uit.edu.vn" aria-label="Email Studex UIT">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </a>
            </div>
            <Link to="/guide" className="footer-row">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <path d="M12 17h.01" />
              </svg>
              <span>Trợ giúp</span>
            </Link>
          </div>
        )}
      </div>
    </footer>
  );
}
