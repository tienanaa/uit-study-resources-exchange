import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { ScheduleModal } from '../components/ScheduleBoard';
import { formatBlocksSummary } from '../components/scheduleUtils';
import { fetchListingById } from '../services/api';

const INITIAL_QUESTIONS = [
  {
    id: 'q1',
    initials: 'QH',
    author: 'Quang Huy',
    time: '1 giờ trước',
    question: 'Sách có ghi chú hoặc làm bài bên trong không bạn?',
    replyCount: 2,
  },
  {
    id: 'q2',
    initials: 'TH',
    author: 'Thu Hà',
    time: '1 giờ trước',
    question: 'Mình có thể xem sách trước khi nhận không?',
    replyCount: 2,
  },
  {
    id: 'q3',
    initials: 'HN',
    author: 'Hoài Nam',
    time: '1 giờ trước',
    question: 'Bài đăng này còn không bạn?',
    replyCount: 1,
  },
];

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isLoggedIn, user, openAuthPrompt } = useAuth();
  const [item, setItem] = useState(null);
  const [photoTab, setPhotoTab] = useState('Bìa trước');
  const [questions, setQuestions] = useState(INITIAL_QUESTIONS);
  const [newQuestion, setNewQuestion] = useState('');
  const [showSellerSchedule, setShowSellerSchedule] = useState(false);

  useEffect(() => {
    let mounted = true;
    fetchListingById(id).then((data) => {
      if (mounted) setItem(data);
    });
    return () => {
      mounted = false;
    };
  }, [id]);

  function handleAsk(event) {
    event.preventDefault();
    if (!isLoggedIn) {
      openAuthPrompt(
        `/products/${id}`,
        'Vui lòng đăng nhập tài khoản Studex UIT để đặt câu hỏi dưới bài đăng.'
      );
      return;
    }
    const text = newQuestion.trim();
    if (!text) return;
    setQuestions((prev) => [
      {
        id: `q-${Date.now()}`,
        initials: user?.initials || 'SV',
        author: user?.fullName || 'Bạn',
        time: 'Vừa xong',
        question: text,
        replyCount: 0,
      },
      ...prev,
    ]);
    setNewQuestion('');
  }

  if (!item) return <p className="muted">Đang tải thông tin học liệu...</p>;

  const attrs = item.condition_attributes || {};
  const isExchange = item.listing_type === 'EXCHANGE' || Boolean(item.desired_exchange_course);

  return (
    <section className="form-grid">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/products">Trang chủ</Link>
        <span>›</span>
        <span>{item.category_name || 'Sách giáo trình'}</span>
        <span>›</span>
        <strong>Chi tiết sách</strong>
      </nav>

      {/* Top Product Showcase Card (Figma 723:1699) */}
      <div className="card detail-top-grid">
        <div>
          <img
            src={item.cover_image || '/images/book-ktct.png'}
            alt={item.title}
            className="detail-main-img"
          />
          <div className="detail-thumbs">
            {['Bìa trước', 'Bên trong', 'Ghi chú'].map((tab) => (
              <button
                key={tab}
                type="button"
                className={`detail-thumb-btn${photoTab === tab ? ' active' : ''}`}
                onClick={() => setPhotoTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <p className="muted" style={{ fontSize: '0.76rem', margin: '0.5rem 0 0' }}>
            Hình minh họa ({photoTab}) · Người bán cần đăng ảnh thực tế
          </p>
        </div>

        <div className="form-grid" style={{ gap: '0.85rem' }}>
          <div className="badge-row">
            <span className="badge badge-blue">
              {item.listing_type === 'FREE' ? 'Free / Tặng' : 'Bán'}
            </span>
            {isExchange && <span className="badge badge-green">Trao đổi</span>}
          </div>

          <h1 style={{ margin: 0, fontSize: '1.45rem', color: 'var(--color-dark-bg)' }}>
            {item.title}
          </h1>

          <div className="detail-price-box">
            <div className="muted" style={{ fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase' }}>
              {item.listing_type === 'FREE' ? 'TẶNG MIỄN PHÍ' : 'BÁN LẺ'}
            </div>
            <div className="price-text" style={{ fontSize: '1.45rem', marginTop: '0.15rem' }}>
              {item.listing_type === 'FREE'
                ? '0 đ'
                : `${Number(item.price || 0).toLocaleString('vi-VN')} đ`}
            </div>
          </div>

          {isExchange && (
            <div className="detail-exchange-box">
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-blue)' }}>
                SÁCH MUỐN NHẬN ĐỔI
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <img
                  src="/images/book-pldc.png"
                  alt="Sách muốn đổi"
                  style={{ width: 52, height: 64, objectFit: 'cover', borderRadius: 6 }}
                />
                <div>
                  <strong>Giáo trình {item.desired_exchange_course || 'Triết học Mác – Lênin'}</strong>
                  <div className="muted" style={{ fontSize: '0.8rem' }}>
                    Liên hệ để thống nhất tình trạng sách và cách trao đổi.
                  </div>
                </div>
              </div>
              <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>Trao đổi trực tiếp tại UIT</span>
            </div>
          )}

          <p className="muted" style={{ margin: 0, fontSize: '0.8rem' }}>
            Đăng 2 giờ trước · Mã bài: STX-0027 ·{' '}
            <strong style={{ color: 'var(--color-green-deep)' }}>Còn sách</strong>
          </p>

          <p style={{ margin: 0, fontSize: '0.9rem' }}>
            Sách đủ trang, có highlight ở chương 2. Mình đã học xong, có thể bán hoặc trao đổi trực
            tiếp tại trường.
          </p>

          <p className="muted" style={{ margin: 0, fontSize: '0.84rem' }}>
            Môn học: <strong>{item.course_code || 'SS008'}</strong> · {item.category_name || 'Sách giáo trình'}
          </p>

          <button
            type="button"
            className="btn btn-blue"
            style={{ width: '100%', minHeight: 44 }}
            onClick={() => {
              if (!isLoggedIn) {
                openAuthPrompt(
                  '/messages',
                  'Vui lòng đăng nhập tài khoản Studex UIT để liên hệ người bán và hẹn nhận sách.'
                );
                return;
              }
              navigate('/messages');
            }}
          >
            {isExchange ? 'Liên hệ mua / trao đổi' : 'Liên hệ người bán'}
          </button>
        </div>
      </div>

      {/* Bottom 2-Column Split: Condition & Public Q&A (Left) + Seller & Guide (Right) */}
      <div className="two-col-form">
        <div className="form-grid">
          <div className="card form-grid" style={{ gap: '0.75rem' }}>
            <div>
              <h2 style={{ margin: 0, fontSize: '1.08rem' }}>Tình trạng theo danh mục</h2>
              <p className="muted" style={{ margin: '0.2rem 0 0', fontSize: '0.8rem' }}>
                Đánh giá chung theo danh mục; từng cuốn hoặc tài liệu có thể khác nhau.
              </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.88rem' }}>
              <strong>{item.category_name || 'Sách giáo trình'}</strong>
              <span>
                {[attrs.newness || 'Mới 90–99%', attrs.notes || 'Ít highlight', attrs.spine || 'Gáy nguyên vẹn'].join(' · ')}
              </span>
            </div>

            <div className="info-box-soft">
              <strong>Ghi chú từ người bán</strong>
              <p style={{ margin: '0.3rem 0 0' }}>
                Bìa và gáy còn tốt, không rách hoặc thiếu trang. Có highlight bằng bút vàng ở chương
                2. Kiểm tra tình trạng thực tế trước khi mua hoặc trao đổi.
              </p>
            </div>
          </div>

          <div className="card form-grid" style={{ gap: '0.85rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ margin: 0, fontSize: '1.08rem' }}>Hỏi đáp về sách</h2>
              <span className="muted">{questions.length} bình luận</span>
            </div>

            <form onSubmit={handleAsk} style={{ display: 'flex', gap: '0.6rem' }}>
              <input
                className="input"
                placeholder="Đặt câu hỏi về sách..."
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
              />
              <button type="submit" className="btn btn-blue">
                Gửi
              </button>
            </form>

            {questions.map((q) => (
              <div className="qa-item" key={q.id}>
                <span className="avatar-circle" style={{ width: 32, height: 32, fontSize: '0.75rem' }}>
                  {q.initials}
                </span>
                <div style={{ flex: 1 }}>
                  <strong style={{ fontSize: '0.86rem' }}>{q.author}</strong>
                  <p style={{ margin: '0.2rem 0 0.3rem', fontSize: '0.88rem' }}>{q.question}</p>
                  <span className="muted" style={{ fontSize: '0.76rem' }}>
                    {q.time} · Trả lời
                    {q.replyCount > 0 && ` · Xem ${q.replyCount} câu trả lời`}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside className="sticky-side">
          <div className="card form-grid" style={{ gap: '0.75rem' }}>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <span className="avatar-circle" style={{ width: 42, height: 42 }}>
                {item.seller?.initials || 'MA'}
              </span>
              <div>
                <strong>{item.seller?.full_name || 'Minh Anh'}</strong>
                <div className="muted" style={{ fontSize: '0.78rem' }}>
                  Sinh viên UIT · {item.seller?.major || 'Hệ thống Thông tin'}
                </div>
              </div>
            </div>
            <div style={{ fontSize: '0.86rem' }}>
              ★ <strong>{item.seller?.avg_rating ?? '4,8'}/5</strong> · {item.seller?.review_count ?? 12} đánh giá
            </div>
            <hr style={{ border: 'none', borderTop: '1px solid var(--border-subtle)', width: '100%' }} />
            <div>
              <strong style={{ fontSize: '0.9rem' }}>Lịch rảnh ở trường</strong>
              <p className="muted" style={{ margin: '0.2rem 0 0.45rem', fontSize: '0.8rem' }}>
                {formatBlocksSummary(item.seller?.public_free_blocks)}
              </p>
              <button
                type="button"
                className="btn btn-outline-blue"
                style={{ width: '100%' }}
                onClick={() => setShowSellerSchedule(true)}
              >
                Xem lịch chi tiết
              </button>
            </div>
            <div className="muted" style={{ fontSize: '0.8rem' }}>
              Điểm hẹn: <strong>{item.seller?.meetup_location || 'Cổng UIT (ĐHQG-HCM)'}</strong>
            </div>
          </div>

          {showSellerSchedule && (
            <ScheduleModal
              title={`Lịch rảnh của ${item.seller?.full_name || 'Người bán'}`}
              subtitle="Các khung giờ màu xanh là thời gian người bán có mặt tại UIT để giao nhận sách."
              freeBlocks={item.seller?.public_free_blocks || []}
              meetupLocation={item.seller?.meetup_location || 'Cổng UIT (ĐHQG-HCM)'}
              readOnly
              onClose={() => setShowSellerSchedule(false)}
            />
          )}

          <div className="card form-grid" style={{ gap: '0.7rem' }}>
            <strong style={{ fontSize: '0.95rem' }}>Nhận sách thế nào?</strong>
            <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
              <span className="step-num-pill">1</span>
              <div style={{ fontSize: '0.84rem' }}>
                <strong>Liên hệ người bán</strong>
                <div className="muted">Thống nhất thời gian và điểm hẹn.</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
              <span className="step-num-pill">2</span>
              <div style={{ fontSize: '0.84rem' }}>
                <strong>Gặp &amp; kiểm tra sách</strong>
                <div className="muted">Xem tình trạng thực tế trước khi nhận.</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
              <span className="step-num-pill">3</span>
              <div style={{ fontSize: '0.84rem' }}>
                <strong>Thanh toán / trao đổi sách</strong>
                <div className="muted">Hoàn tất trao đổi trực tiếp với người bán.</div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
