import { NavLink, Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand-logo">
          <span>Studex UIT</span>
        </Link>

        <nav className="nav-links" aria-label="Điều hướng chính">
          <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            Khám phá
          </NavLink>
          <NavLink
            to="/demands"
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            Nhờ tìm sách
          </NavLink>
          <NavLink
            to="/my-products"
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            Quầy của tôi
          </NavLink>
          <NavLink
            to="/messages"
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            Tin nhắn &amp; Hẹn gặp
          </NavLink>
          <NavLink to="/guide" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            Hướng dẫn
          </NavLink>
        </nav>

        <div className="nav-actions">
          <Link to="/profile" className="btn btn-outline">
            Hồ sơ
          </Link>
          <Link to="/login" className="btn btn-primary">
            Đăng nhập UIT
          </Link>
        </div>
      </div>
    </header>
  );
}
