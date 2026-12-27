import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { INITIAL_NOTIFICATIONS } from '../data/notificationsData';
import { MatchedBooksOverlay, MeetupReminderOverlay } from './AlertOverlays';

function NotifBadgeIcon({ type }) {
  if (type === 'star') return <span className="notif-circle notif-circle-amber">☆</span>;
  if (type === 'cancel') return <span className="notif-circle notif-circle-red">✕</span>;
  if (type === 'check') return <span className="notif-circle notif-circle-green">✓</span>;
  if (type === 'book') return <span className="notif-circle notif-circle-green">📖</span>;
  return <span className="notif-circle notif-circle-orange">◷</span>;
}

export default function Navbar() {
  const [keyword, setKeyword] = useState('');
  const [showNotif, setShowNotif] = useState(false);
  const [notifTab, setNotifTab] = useState('all');
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [activeOverlay, setActiveOverlay] = useState(null);
  const notifRef = useRef(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isLanding = pathname === '/';
  const { user, isLoggedIn, openAuthPrompt } = useAuth();

  useEffect(() => {
    if (!showNotif) return undefined;
    function handleOutsideClick(event) {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotif(false);
      }
    }
    function handleKeyDown(event) {
      if (event.key === 'Escape') setShowNotif(false);
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [showNotif]);

  const unreadCount = notifications.filter((n) => n.unread).length;
  const visibleNotifs = (
    notifTab === 'unread' ? notifications.filter((n) => n.unread) : notifications
  ).slice(0, 4);

  function handleSearch(event) {
    event.preventDefault();
    const q = keyword.trim();
    navigate(q ? `/products?q=${encodeURIComponent(q)}` : '/products');
  }

  function markAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  }

  function openNotifItem(item) {
    setNotifications((prev) =>
      prev.map((n) => (n.id === item.id ? { ...n, unread: false } : n))
    );
    setShowNotif(false);
    if (item.overlayType) {
      setActiveOverlay(item.overlayType);
      return;
    }
    navigate(item.to);
  }

  return (
    <>
      <header className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="brand-logo" aria-label="Studex UIT Trang chủ">
            <span className="brand-logo-icon">
              <img src="/studex-logo.svg" alt="" width="34" height="22" />
            </span>
            <span>Studex UIT</span>
          </Link>

          {!isLanding && (
            <>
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
                  onClick={(e) => {
                    if (!isLoggedIn) {
                      e.preventDefault();
                      openAuthPrompt(
                        '/my-products',
                        'Vui lòng đăng nhập tài khoản Studex UIT để đăng bài bán hoặc lưu nhu cầu tìm sách của bạn.'
                      );
                    }
                  }}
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
            </>
          )}

          <div className="nav-actions">
            <div className="notif-wrapper" ref={notifRef}>
              <button
                type="button"
                className="icon-btn"
                title="Thông báo"
                aria-label="Thông báo"
                aria-expanded={showNotif}
                onClick={() => {
                  if (!isLoggedIn) {
                    openAuthPrompt(
                      pathname,
                      'Vui lòng đăng nhập tài khoản Studex UIT để xem thông báo của bạn.'
                    );
                    return;
                  }
                  setShowNotif((prev) => !prev);
                }}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
                {isLoggedIn && unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
              </button>

              {showNotif && isLoggedIn && (
                <div className="notif-panel notif-panel-figma" role="dialog" aria-label="Danh sách thông báo">
                  <div className="notif-panel-head">
                    <strong style={{ fontSize: '1.05rem' }}>Thông báo</strong>
                    {unreadCount > 0 && (
                      <button type="button" className="notif-link-btn" onClick={markAllRead}>
                        Đánh dấu đã đọc tất cả
                      </button>
                    )}
                  </div>

                  <div className="notif-tabs">
                    <button
                      type="button"
                      className={`pill-btn${notifTab === 'all' ? ' active' : ''}`}
                      style={{ padding: '0.28rem 0.85rem', fontSize: '0.8rem' }}
                      onClick={() => setNotifTab('all')}
                    >
                      Tất cả
                    </button>
                    <button
                      type="button"
                      className={`pill-btn${notifTab === 'unread' ? ' active' : ''}`}
                      style={{ padding: '0.28rem 0.85rem', fontSize: '0.8rem' }}
                      onClick={() => setNotifTab('unread')}
                    >
                      Chưa đọc
                    </button>
                  </div>

                  <div className="notif-list notif-list-padded">
                    {visibleNotifs.length === 0 ? (
                      <p className="muted" style={{ textAlign: 'center', margin: '1rem 0' }}>
                        Không có thông báo mới.
                      </p>
                    ) : (
                      visibleNotifs.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          className={`notif-card-row${item.unread ? ' unread' : ''}`}
                          style={{ width: '100%', textAlign: 'left', cursor: 'pointer', border: 'none' }}
                          onClick={() => openNotifItem(item)}
                        >
                          <NotifBadgeIcon type={item.icon} />
                          <div style={{ flex: 1, display: 'grid', gap: '0.18rem' }}>
                            <div className="notif-item-title">
                              <span>{item.title}</span>
                              {item.unread && <span className="notif-dot" />}
                            </div>
                            <div className="notif-item-desc">{item.desc}</div>
                            <div className="muted" style={{ fontSize: '0.72rem' }}>{item.time}</div>
                            <div className="notif-item-time">{item.ctaLabel}</div>
                          </div>
                        </button>
                      ))
                    )}
                  </div>

                  <Link
                    to="/notifications"
                    className="notif-footer-all"
                    onClick={() => setShowNotif(false)}
                  >
                    Xem tất cả thông báo
                  </Link>
                </div>
              )}
            </div>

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

      {activeOverlay === 'match' && (
        <MatchedBooksOverlay onClose={() => setActiveOverlay(null)} />
      )}
      {activeOverlay === 'reminder' && (
        <MeetupReminderOverlay onClose={() => setActiveOverlay(null)} />
      )}
    </>
  );
}
