import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MatchedBooksOverlay, MeetupReminderOverlay } from '../components/AlertOverlays';
import { INITIAL_NOTIFICATIONS } from '../data/notificationsData';

const FILTER_PILLS = [
  { key: 'all', label: 'Tất cả' },
  { key: 'match', label: 'Gợi ý sách' },
  { key: 'reminder', label: 'Nhắc hẹn' },
  { key: 'transaction', label: 'Giao dịch' },
  { key: 'review', label: 'Đánh giá' },
  { key: 'unread', label: 'Chưa đọc' },
];

function NotifIcon({ type }) {
  if (type === 'star') return <span className="notif-circle notif-circle-amber">☆</span>;
  if (type === 'cancel') return <span className="notif-circle notif-circle-red">✕</span>;
  if (type === 'check') return <span className="notif-circle notif-circle-green">✓</span>;
  if (type === 'book') return <span className="notif-circle notif-circle-green">📖</span>;
  return <span className="notif-circle notif-circle-orange">◷</span>;
}

export default function Notifications() {
  const [items, setItems] = useState(INITIAL_NOTIFICATIONS);
  const [filter, setFilter] = useState('all');
  const [activeOverlay, setActiveOverlay] = useState(null); // 'match' | 'reminder' | null
  const navigate = useNavigate();

  function markAllRead() {
    setItems((prev) => prev.map((n) => ({ ...n, unread: false })));
  }

  function handleAction(item) {
    setItems((prev) => prev.map((n) => (n.id === item.id ? { ...n, unread: false } : n)));
    if (item.overlayType) {
      setActiveOverlay(item.overlayType);
      return;
    }
    navigate(item.to);
  }

  const visible = items.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'unread') return item.unread;
    return item.category === filter;
  });

  const todayItems = visible.filter((i) => i.group === 'today');
  const earlierItems = visible.filter((i) => i.group === 'earlier');

  return (
    <section style={{ maxWidth: 780, margin: '0 auto' }}>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/products">Trang chủ</Link>
        <span>›</span>
        <strong>Thông báo</strong>
      </nav>

      <div className="card form-grid" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <h1 style={{ margin: 0, fontSize: '1.45rem', color: 'var(--color-dark-bg)' }}>Thông báo</h1>
          <button type="button" className="notif-link-btn" onClick={markAllRead}>
            Đánh dấu đã đọc tất cả
          </button>
        </div>

        <div className="pill-filters" style={{ marginBottom: 0 }}>
          {FILTER_PILLS.map((p) => (
            <button
              key={p.key}
              type="button"
              className={`pill-btn${filter === p.key ? ' active' : ''}`}
              onClick={() => setFilter(p.key)}
            >
              {p.label}
            </button>
          ))}
        </div>

        {todayItems.length > 0 && (
          <div className="form-grid" style={{ gap: '0.7rem' }}>
            <strong className="muted" style={{ fontSize: '0.84rem' }}>Hôm nay</strong>
            {todayItems.map((item) => (
              <div key={item.id} className={`notif-card-row${item.unread ? ' unread' : ''}`}>
                <NotifIcon type={item.icon} />
                <div style={{ flex: 1, display: 'grid', gap: '0.2rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                    <strong style={{ fontSize: '0.92rem' }}>{item.title}</strong>
                    {item.unread && <span className="notif-dot" />}
                  </div>
                  <p className="muted" style={{ margin: 0, fontSize: '0.84rem' }}>{item.desc}</p>
                  <div className="badge-row" style={{ marginTop: '0.15rem' }}>
                    <span className="muted" style={{ fontSize: '0.76rem' }}>{item.time}</span>
                    {item.badgeTag && <span className="badge badge-orange">{item.badgeTag}</span>}
                  </div>
                  <button
                    type="button"
                    className="notif-link-btn"
                    style={{ width: 'fit-content', marginTop: '0.15rem' }}
                    onClick={() => handleAction(item)}
                  >
                    {item.ctaLabel}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {earlierItems.length > 0 && (
          <div className="form-grid" style={{ gap: '0.7rem', marginTop: '0.5rem' }}>
            <strong className="muted" style={{ fontSize: '0.84rem' }}>Trước đó</strong>
            {earlierItems.map((item) => (
              <div key={item.id} className={`notif-card-row${item.unread ? ' unread' : ''}`}>
                <NotifIcon type={item.icon} />
                <div style={{ flex: 1, display: 'grid', gap: '0.2rem' }}>
                  <strong style={{ fontSize: '0.92rem' }}>{item.title}</strong>
                  <p className="muted" style={{ margin: 0, fontSize: '0.84rem' }}>{item.desc}</p>
                  <div className="badge-row" style={{ marginTop: '0.15rem' }}>
                    <span className="muted" style={{ fontSize: '0.76rem' }}>{item.time}</span>
                    {item.badgeTag && <span className="badge badge-orange">{item.badgeTag}</span>}
                  </div>
                  <button
                    type="button"
                    className="notif-link-btn"
                    style={{ width: 'fit-content', marginTop: '0.15rem' }}
                    onClick={() => handleAction(item)}
                  >
                    {item.ctaLabel}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {visible.length === 0 && (
          <p className="muted" style={{ textAlign: 'center', padding: '2rem 0' }}>
            Không có thông báo nào trong mục này.
          </p>
        )}
      </div>

      {activeOverlay === 'match' && (
        <MatchedBooksOverlay onClose={() => setActiveOverlay(null)} />
      )}
      {activeOverlay === 'reminder' && (
        <MeetupReminderOverlay onClose={() => setActiveOverlay(null)} />
      )}
    </section>
  );
}
