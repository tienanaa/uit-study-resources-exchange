import { Link } from 'react-router-dom';

const TYPE_LABELS = {
  SELL: { text: 'Bán lẻ', className: 'badge-blue' },
  COMBO: { text: 'Combo', className: 'badge-amber' },
  FREE: { text: 'Free / Tặng', className: 'badge-green' },
  EXCHANGE: { text: 'Đổi sách', className: 'badge-blue' },
};

export default function ProductCard({ item }) {
  const typeMeta = TYPE_LABELS[item.listing_type] || TYPE_LABELS.SELL;

  // BR-05: Show at most 2 condition tags on card, hide edition, summarize rest as +n
  const conditionValues = Object.entries(item.condition_attributes || {})
    .filter(([key, val]) => key !== 'edition' && Boolean(val))
    .map(([, val]) => String(val));

  const visibleTags = conditionValues.slice(0, 2);
  const hiddenCount = Math.max(0, conditionValues.length - 2);

  return (
    <article className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <div className="badge-row">
        {item.course_code && <span className="badge badge-blue">{item.course_code}</span>}
        <span className={`badge ${typeMeta.className}`}>{typeMeta.text}</span>
      </div>

      <Link to={`/products/${item.id}`} style={{ fontWeight: 700, fontSize: '1rem' }}>
        {item.title}
      </Link>

      <div className="badge-row">
        {visibleTags.map((tag) => (
          <span key={tag} className="badge">
            {tag}
          </span>
        ))}
        {hiddenCount > 0 && <span className="badge">+{hiddenCount}</span>}
      </div>

      <div
        style={{
          marginTop: 'auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: '0.5rem',
          borderTop: '1px solid var(--border-subtle)',
        }}
      >
        <span className="price-text">
          {item.listing_type === 'FREE'
            ? '0 đ (Miễn phí)'
            : item.listing_type === 'EXCHANGE'
              ? `Đổi lấy ${item.desired_exchange_course || 'sách khác'}`
              : `${Number(item.price || 0).toLocaleString('vi-VN')} đ`}
        </span>
        <span className="muted">
          ★ {item.seller?.avg_rating ?? '5.0'}
        </span>
      </div>
    </article>
  );
}
