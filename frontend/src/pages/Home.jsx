import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { fetchListings } from '../services/api';

export default function Home() {
  const [items, setItems] = useState([]);
  const [isFallback, setIsFallback] = useState(false);
  const [courseCode, setCourseCode] = useState('');
  const [listingType, setListingType] = useState('');
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    let mounted = true;
    fetchListings({ courseCode, listingType, q: searchText }).then((data) => {
      if (!mounted) return;
      const filtered = (data.items || []).filter((item) => {
        const matchCourse = !courseCode || item.course_code === courseCode;
        const matchType = !listingType || item.listing_type === listingType;
        const matchText =
          !searchText || item.title.toLowerCase().includes(searchText.trim().toLowerCase());
        return matchCourse && matchType && matchText;
      });
      setItems(filtered);
      setIsFallback(Boolean(data.isFallback));
    });
    return () => {
      mounted = false;
    };
  }, [courseCode, listingType, searchText]);

  return (
    <section>
      <div className="hero-banner">
        <h1>Studex UIT — Trao đổi học liệu cũ chuẩn mã môn</h1>
        <p>
          Tìm giáo trình, đề cương, máy tính cầm tay giữa sinh viên UIT. Minh bạch tình trạng, gợi ý
          giá tham khảo và hẹn giao nhận trực tiếp giữa các tiết học.
        </p>
      </div>

      <div className="filter-bar">
        <input
          className="input"
          style={{ maxWidth: 280 }}
          placeholder="Tìm theo tên sách, giáo trình..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <select
          className="select"
          style={{ maxWidth: 180 }}
          value={courseCode}
          onChange={(e) => setCourseCode(e.target.value)}
        >
          <option value="">Tất cả mã môn</option>
          <option value="SS007">SS007 - Triết học</option>
          <option value="IT003">IT003 - CTDL &amp; GT</option>
          <option value="IT004">IT004 - CSDL</option>
          <option value="MA003">MA003 - Đại số tuyến tính</option>
        </select>
        <select
          className="select"
          style={{ maxWidth: 180 }}
          value={listingType}
          onChange={(e) => setListingType(e.target.value)}
        >
          <option value="">Mọi hình thức</option>
          <option value="SELL">Bán lẻ</option>
          <option value="COMBO">Combo</option>
          <option value="FREE">Free / Tặng</option>
          <option value="EXCHANGE">Đổi sách</option>
        </select>
      </div>

      {isFallback && (
        <p className="muted" style={{ marginBottom: '1rem' }}>
          Đang hiển thị dữ liệu mẫu cục bộ (kết nối Supabase sẽ tự đồng bộ khi cấu hình{' '}
          <code>backend/.env</code>).
        </p>
      )}

      <div className="grid-cards">
        {items.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
