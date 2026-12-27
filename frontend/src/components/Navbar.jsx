import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

export default function Navbar() {
  const [keyword, setKeyword] = useState('');
  const navigate = useNavigate();
  const { user, isLoggedIn } = useAuth();

  function handleSearch(event) {
    event.preventDefault();
    const q = keyword.trim();
    navigate(q ? `/products?q=${encodeURIComponent(q)}` : '/products');
  }

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand-logo" aria-label="Studex UIT Trang chủ">
          <span className="brand-logo-icon">
            <img src="/studex-logo.svg" alt="" width="34" height="22" />
          </span>
          <span>Studex UIT</span>
        </Link>

        <nav className="nav-links" aria-label="Điều hướng chính">
          <NavLink
            to="/products"
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            Trang chủ
          </NavLink>
          <NavLink
            to="/my-products"
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            Quầy của tôi
          </NavLink>
        </nav>

        <form className="nav-search" onSubmit={handleSearch} role="search">
          <span className="nav-search-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </span>
          <input
            type="search"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Tìm kiếm tài liệu, đồ dùng"
            aria-label="Tìm kiếm tài liệu, đồ dùng"
          />
        </form>

        <div className="nav-actions">
          <Link to="/messages" className="icon-btn" title="Thông báo & Tin nhắn" aria-label="Thông báo">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </Link>

          <button
            type="button"
            className="icon-btn icon-btn-bordered"
            title="Ngôn ngữ: Tiếng Việt"
            aria-label="Ngôn ngữ"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18" />
              <path d="M12 3a14.5 14.5 0 0 0 0 18 14.5 14.5 0 0 0 0-18" />
            </svg>
          </button>

          {isLoggedIn ? (
            <Link to="/profile" className="user-pill" title="Hồ sơ của tôi">
              <span className="avatar-circle">{user.initials}</span>
              <span className="user-pill-name">{user.fullName}</span>
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline-green nav-auth-btn">
                Đăng nhập
              </Link>
              <Link to="/register" className="btn btn-primary nav-auth-btn">
                Đăng ký
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
