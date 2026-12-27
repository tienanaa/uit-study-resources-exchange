import { Link } from 'react-router-dom';

export function MatchBreakdownModal({ item, onClose }) {
  if (!item) return null;
  return (
    <div className="chat-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="match-detail-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem' }}>
          <div>
            <h3 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--color-dark-bg)' }}>
              Chi tiết độ phù hợp
            </h3>
            <p className="muted" style={{ margin: '0.2rem 0 0', fontSize: '0.84rem' }}>
              Đối chiếu với nhu cầu {item.course_code} của bạn
            </p>
          </div>
          <span className="match-score-pill-lg">{item.score}%</span>
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid var(--border-subtle)', width: '100%' }} />

        <div className="form-grid" style={{ gap: '0.65rem' }}>
          {item.breakdown.map((row) => (
            <div key={row.label} className="match-breakdown-row">
              <span>
                <span
                  style={{
                    color: row.state === 'full' ? 'var(--color-green-deep)' : 'var(--color-orange-cta)',
                    fontWeight: 700,
                    marginRight: '0.45rem',
                  }}
                >
                  {row.state === 'full' ? '✓' : '◐'}
                </span>
                {row.label}
              </span>
              <span className="muted" style={{ whiteSpace: 'nowrap', fontWeight: 600 }}>
                {row.score}
              </span>
            </div>
          ))}
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid var(--border-subtle)', width: '100%' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="muted" style={{ fontSize: '0.84rem' }}>
            Tổng điểm theo trọng số ưu tiên - {item.score}/100%
          </span>
          <button type="button" className="btn btn-outline-blue" onClick={onClose}>
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
}

export function MatchedBooksOverlay({
  count = 4,
  courseLabel = 'SS007 · Triết học Mác – Lênin',
  bestScore = 95,
  onClose,
}) {
  return (
    <div className="chat-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="price-basis-outer" onClick={(e) => e.stopPropagation()}>
        <div className="price-basis-card" style={{ textAlign: 'center' }}>
          <div className="alert-overlay-head">
            <span className="alert-icon-circle alert-icon-green" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
              </svg>
            </span>
            <button type="button" className="price-basis-close alert-close-pos" onClick={onClose} aria-label="Đóng">
              ✕
            </button>
          </div>

          <div className="price-basis-body" style={{ paddingTop: '1.1rem' }}>
            <h3 style={{ margin: 0, fontSize: '1.35rem', color: 'var(--color-dark-bg)' }}>
              Có {count} bài mới phù hợp với bạn!
            </h3>
            <strong style={{ fontSize: '0.96rem', color: 'var(--color-dark-blue)' }}>
              {courseLabel}
            </strong>
            <p className="muted" style={{ margin: 0 }}>
              Bài phù hợp nhất khớp {bestScore}% với nhu cầu của bạn.
            </p>
            <div style={{ display: 'flex', gap: '0.7rem', marginTop: '0.35rem' }}>
              <button type="button" className="btn btn-outline" style={{ flex: 0.7 }} onClick={onClose}>
                Để sau
              </button>
              <Link
                to="/products#goi-y-nhu-cau"
                className="btn btn-blue"
                style={{ flex: 1.3 }}
                onClick={onClose}
              >
                Xem sách phù hợp
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MeetupReminderOverlay({
  partner = 'Minh Anh',
  timePlace = '11:45 ngày 16/11 · Gặp tại UIT',
  itemDesc = 'Nhận giáo trình SS003 · Kinh tế chính trị Mác – Lênin',
  onClose,
}) {
  return (
    <div className="chat-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="price-basis-outer" onClick={(e) => e.stopPropagation()}>
        <div className="price-basis-card" style={{ textAlign: 'center' }}>
          <div className="alert-overlay-head">
            <span className="alert-icon-circle alert-icon-orange" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
            </span>
            <button type="button" className="price-basis-close alert-close-pos" onClick={onClose} aria-label="Đóng">
              ✕
            </button>
          </div>

          <div className="price-basis-body" style={{ paddingTop: '1.1rem' }}>
            <h3 style={{ margin: 0, fontSize: '1.35rem', color: 'var(--color-dark-bg)' }}>
              Đã đến giờ hẹn với {partner}
            </h3>
            <strong style={{ fontSize: '0.96rem', color: 'var(--color-dark-blue)' }}>
              {timePlace}
            </strong>
            <p className="muted" style={{ margin: 0 }}>{itemDesc}</p>
            <Link
              to="/messages"
              className="btn btn-blue"
              style={{ width: '100%', minHeight: 44, marginTop: '0.35rem' }}
              onClick={onClose}
            >
              Quay lại trò chuyện
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
