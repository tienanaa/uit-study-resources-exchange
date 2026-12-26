import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchListingById } from '../services/api';

export default function ProductDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    let mounted = true;
    fetchListingById(id).then((data) => {
      if (mounted) setItem(data);
    });
    return () => {
      mounted = false;
    };
  }, [id]);

  if (!item) return <p className="muted">Đang tải thông tin học liệu...</p>;

  return (
    <section className="form-grid">
      <div className="card form-grid">
        <div className="badge-row">
          <span className="badge badge-blue">{item.course_code || 'UIT'}</span>
          <span className="badge badge-green">{item.listing_type}</span>
          <span className="badge">{item.status}</span>
        </div>

        <h1 style={{ margin: 0 }}>{item.title}</h1>
        <p className="price-text" style={{ margin: 0 }}>
          {item.listing_type === 'FREE'
            ? '0 đ (Miễn phí)'
            : `${Number(item.price || 0).toLocaleString('vi-VN')} đ`}
        </p>

        <div>
          <h3>Thông tin tình trạng chi tiết</h3>
          <ul>
            {Object.entries(item.condition_attributes || {}).map(([key, val]) => (
              <li key={key}>
                <strong>{key}:</strong> {String(val)}
              </li>
            ))}
          </ul>
        </div>

        <div className="badge-row">
          <Link to="/messages" className="btn btn-primary">
            {item.listing_type === 'EXCHANGE' ? 'Liên hệ trao đổi sách' : 'Liên hệ & Hẹn gặp'}
          </Link>
          <Link to="/" className="btn btn-outline">
            Quay lại danh sách
          </Link>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>Hỏi đáp công khai (Public Q&amp;A)</h3>
        <p className="muted">
          Đặt câu hỏi công khai về phiên bản, ghi chú hoặc tình trạng sách để các sinh viên khác cùng
          tham khảo (tách biệt với khung chat hẹn gặp 1-1).
        </p>
      </div>
    </section>
  );
}
