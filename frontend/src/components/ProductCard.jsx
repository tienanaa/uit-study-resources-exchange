import { Link } from 'react-router-dom';

const TYPE_OVERLAY = {
  COMBO: { text: 'Combo', className: 'badge-blue' },
  FREE: { text: 'Free', className: 'badge-blue' },
  EXCHANGE: { text: '⇄ Đổi sách', className: 'badge-green' },
};

const STATUS_BADGE = {
  AVAILABLE: { text: 'Còn sách', className: 'badge-green' },
  RESERVED: { text: 'Đang giao dịch', className: 'badge-orange' },
  SOLD: { text: 'Hoàn tất', className: '' },
  EXCHANGED: { text: 'Hoàn tất', className: '' },
};

export default function ProductCard({ item, showManageActions = false }) {
  const overlay = TYPE_OVERLAY[item.listing_type];
  const statusBadge = STATUS_BADGE[item.status] || STATUS_BADGE.AVAILABLE;
  const attrs = item.condition_attributes || {};

  // BR-05: Show at most 2 key condition items on card, hide edition, summarize rest as +n
  const conditionList = Object.entries(attrs)
    .filter(([key, val]) => key !== 'edition' && key !== 'spine' && Boolean(val))
    .map(([, val]) => String(val));

  const visibleConditions = conditionList.slice(0, 2);
  const hiddenCount = Math.max(0, conditionList.length - 2);
  const spineText = attrs.spine || attrs.paper || attrs.functionality || 'Gáy nguyên vẹn';

  return (
    <article className="product-card">
      <Link to={`/products/${item.id}`} className="product-thumb">
        {item.cover_image ? (
          <img
            src={item.cover_image}
            alt={item.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        ) : (
          <span className="product-thumb-label">{item.course_code || 'Studex UIT'}</span>
        )}
        {showManageActions && (
          <span className={`badge badge-pill thumb-badge-tl ${statusBadge.className}`}>
            {statusBadge.text}
          </span>
        )}
        {overlay && (
          <span className={`badge badge-pill thumb-badge-tr ${overlay.className}`}>
            {overlay.text}
          </span>
        )}
      </Link>

      <div className="badge-row">
        {item.course_code && <span className="badge badge-blue">{item.course_code}</span>}
        <span className="product-meta-line">{item.category_name || 'Sách giáo trình'}</span>
        {hiddenCount > 0 && <span className="badge">+{hiddenCount}</span>}
      </div>

      <Link to={`/products/${item.id}`} className="product-title">
        {item.title}
      </Link>

      <div className="product-meta-line">
        {visibleConditions.length > 0 ? visibleConditions.join(' · ') : 'Mới 90–99% · Ít highlight'}
      </div>

      <div className="product-footer-row">
        <span className="product-meta-line">{spineText}</span>
        <span className="price-text">
          {item.listing_type === 'FREE'
            ? '0 đ'
            : `${Number(item.price || 0).toLocaleString('vi-VN')} đ`}
        </span>
      </div>

      {showManageActions && (
        <div style={{ display: 'flex', gap: '0.45rem', marginTop: '0.25rem' }}>
          <Link to={`/products/${item.id}`} className="btn btn-outline-blue" style={{ flex: 1 }}>
            Chỉnh sửa
          </Link>
          <button type="button" className="btn btn-outline" aria-label="Tùy chọn khác">
            ···
          </button>
        </div>
      )}
    </article>
  );
}
