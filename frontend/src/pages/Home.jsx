import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { fetchListings } from '../services/api';

const NEWNESS_OPTIONS = ['Mới 100%', 'Mới 90-99%', 'Mới 70-89%', 'Dưới 70%'];
const NOTES_OPTIONS = ['Không ghi chú', 'Ít đánh dấu', 'Nhiều ghi chú'];

export default function Home() {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [rawItems, setRawItems] = useState([]);
  const [showInfoStrip, setShowInfoStrip] = useState(true);
  const [category, setCategory] = useState('');
  const [courseQuery, setCourseQuery] = useState('');
  const [selectedNewness, setSelectedNewness] = useState([]);
  const [selectedNotes, setSelectedNotes] = useState([]);
  const [listingType, setListingType] = useState('');
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    let mounted = true;
    fetchListings({ onlyAvailable: 'true' }).then((data) => {
      if (mounted) setRawItems(data.items || []);
    });
    return () => {
      mounted = false;
    };
  }, []);

  function toggleCheckbox(list, value, setter) {
    setter(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  }

  function resetFilters() {
    setCategory('');
    setCourseQuery('');
    setSelectedNewness([]);
    setSelectedNotes([]);
    setListingType('');
    setPriceMin('');
    setPriceMax('');
  }

  const items = useMemo(() => {
    const filtered = rawItems.filter((item) => {
      if (item.status && item.status !== 'AVAILABLE') return false;
      if (category && item.category_name !== category) return false;
      if (listingType && item.listing_type !== listingType) return false;

      const keyword = (courseQuery || initialQuery).trim().toLowerCase();
      if (keyword) {
        const hay = `${item.course_code || ''} ${item.title || ''}`.toLowerCase();
        if (!hay.includes(keyword)) return false;
      }

      if (selectedNewness.length > 0 && !selectedNewness.includes(item.condition_attributes?.newness)) {
        return false;
      }
      if (selectedNotes.length > 0 && !selectedNotes.includes(item.condition_attributes?.notes)) {
        return false;
      }
      if (priceMin !== '' && Number(item.price) < Number(priceMin)) return false;
      if (priceMax !== '' && Number(item.price) > Number(priceMax)) return false;
      return true;
    });

    if (sortBy === 'price_asc') return [...filtered].sort((a, b) => a.price - b.price);
    if (sortBy === 'price_desc') return [...filtered].sort((a, b) => b.price - a.price);
    return filtered;
  }, [
    rawItems,
    category,
    listingType,
    courseQuery,
    initialQuery,
    selectedNewness,
    selectedNotes,
    priceMin,
    priceMax,
    sortBy,
  ]);

  return (
    <section className="catalog-layout">
      {/* Left Sidebar matching Figma Danh sách sản phẩm */}
      <aside className="filter-sidebar">
        <Link to="/my-products?tab=sell" className="btn btn-blue" style={{ width: '100%' }}>
          + Bán / Tìm sách
        </Link>

        <div className="filter-card">
          <div className="filter-header">
            <strong style={{ fontSize: '0.92rem' }}>Bộ lọc</strong>
            <button
              type="button"
              onClick={resetFilters}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--color-blue)',
                fontWeight: 600,
                fontSize: '0.82rem',
                cursor: 'pointer',
              }}
            >
              Đặt lại
            </button>
          </div>

          <div>
            <p className="filter-group-title">Danh mục</p>
            <select
              className="select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Lọc theo danh mục"
            >
              <option value="">Tất cả danh mục</option>
              <option value="Sách giáo trình">Sách giáo trình</option>
              <option value="Sách ngoại ngữ">Sách ngoại ngữ</option>
              <option value="Đề thi & Đề cương">Đề thi &amp; Đề cương</option>
              <option value="Slide & Bài giảng">Slide &amp; Bài giảng</option>
            </select>
          </div>

          <div>
            <p className="filter-group-title">Mã hoặc tên môn học</p>
            <input
              className="input"
              placeholder="Ví dụ: SS008"
              value={courseQuery}
              onChange={(e) => setCourseQuery(e.target.value)}
            />
          </div>

          <div>
            <p className="filter-group-title">Độ mới</p>
            <div className="checkbox-list">
              {NEWNESS_OPTIONS.map((opt) => (
                <label className="checkbox-item" key={opt}>
                  <input
                    type="checkbox"
                    checked={selectedNewness.includes(opt)}
                    onChange={() => toggleCheckbox(selectedNewness, opt, setSelectedNewness)}
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <p className="filter-group-title">Mức ghi chú</p>
            <div className="checkbox-list">
              {NOTES_OPTIONS.map((opt) => (
                <label className="checkbox-item" key={opt}>
                  <input
                    type="checkbox"
                    checked={selectedNotes.includes(opt)}
                    onChange={() => toggleCheckbox(selectedNotes, opt, setSelectedNotes)}
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <p className="filter-group-title">Hình thức</p>
            <select
              className="select"
              value={listingType}
              onChange={(e) => setListingType(e.target.value)}
              aria-label="Lọc theo hình thức"
            >
              <option value="">Tất cả hình thức</option>
              <option value="SELL">Bán lẻ</option>
              <option value="COMBO">Combo</option>
              <option value="FREE">Free / Tặng</option>
              <option value="EXCHANGE">Đổi sách</option>
            </select>
          </div>

          <div>
            <p className="filter-group-title">Giá tiền</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <input
                type="number"
                className="input"
                placeholder="Tối thiểu"
                value={priceMin}
                onChange={(e) => setPriceMin(e.target.value)}
              />
              <span>-</span>
              <input
                type="number"
                className="input"
                placeholder="Tối đa"
                value={priceMax}
                onChange={(e) => setPriceMax(e.target.value)}
              />
            </div>
            <div className="price-quick-row">
              <button
                type="button"
                className="chip-btn"
                onClick={() => {
                  setPriceMin('0');
                  setPriceMax('100000');
                }}
              >
                0-100k
              </button>
              <button
                type="button"
                className="chip-btn"
                onClick={() => {
                  setPriceMin('100000');
                  setPriceMax('200000');
                }}
              >
                100-200k
              </button>
              <button
                type="button"
                className="chip-btn"
                onClick={() => {
                  setPriceMin('200000');
                  setPriceMax('300000');
                }}
              >
                200-300k
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Right Main Catalog Area */}
      <div>
        <div className="catalog-toolbar">
          <span>
            <strong>{items.length}</strong> sản phẩm
          </span>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <span>Sắp xếp theo</span>
            <select
              className="select"
              style={{ width: 'auto', minHeight: 32, padding: '0.25rem 0.6rem' }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="newest">Mới nhất</option>
              <option value="price_asc">Giá thấp đến cao</option>
              <option value="price_desc">Giá cao đến thấp</option>
            </select>
          </label>
        </div>

        <div className="demand-cta-card">
          <h2 className="demand-cta-title">
            Không tìm thấy sách trong danh sách? Hãy để hệ thống tìm giúp bạn!
          </h2>
          <p className="demand-cta-desc">
            Bộ lọc bên trái chỉ tìm trong các sách hiện có. Nếu chưa ai đăng, hãy tạo{' '}
            <strong>Nhu cầu mua</strong> để lưu yêu cầu — Studex sẽ tự động gợi ý khi có người đăng
            bán khớp với bạn.
          </p>
          <Link to="/my-products?tab=demands" className="btn btn-primary">
            Đăng nhu cầu tìm mua →
          </Link>
        </div>

        {showInfoStrip && (
          <div className="status-strip">
            <span>✓ Tất cả sách đang hiển thị đều còn hàng và có thể liên hệ người bán.</span>
            <button
              type="button"
              onClick={() => setShowInfoStrip(false)}
              style={{
                background: 'none',
                border: 'none',
                color: 'inherit',
                fontWeight: 600,
                cursor: 'pointer',
                fontSize: '0.8rem',
              }}
            >
              Ẩn thông tin
            </button>
          </div>
        )}

        {items.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '2.5rem 1rem' }}>
            <p style={{ margin: '0 0 0.75rem', fontWeight: 600 }}>
              Chưa có học liệu nào khớp bộ lọc hiện tại.
            </p>
            <button type="button" className="btn btn-outline-blue" onClick={resetFilters}>
              Đặt lại bộ lọc
            </button>
          </div>
        ) : (
          <div className="grid-cards">
            {items.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>

      <Link to="/messages" className="floating-chat-btn" title="Mở tin nhắn & hẹn gặp" aria-label="Tin nhắn">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      </Link>
    </section>
  );
}
