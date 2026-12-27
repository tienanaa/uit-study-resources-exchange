import { Link } from 'react-router-dom';

const IMPACT_STATS = [
  { value: '0', label: 'Món đồ được tái sử dụng' },
  { value: '0 kg', label: 'CO₂ tiết kiệm được' },
  { value: '67', label: 'Thành viên tham gia' },
  { value: '0 kg', label: 'Rác thải giảm được' },
];

const STEPS = [
  { num: '01', title: 'Chụp & Đăng', desc: 'AI gợi ý điểm' },
  { num: '02', title: 'Tìm & Chọn', desc: 'Tìm món đồ cần' },
  { num: '03', title: 'Chat & Deal', desc: 'Thỏa thuận trực tiếp' },
  { num: '04', title: 'Trao & Nhận hàng', desc: 'Trao hàng tận tay' },
];

export default function LandingPage() {
  return (
    <div className="landing-page">
      {/* 1. Hero Section */}
      <section className="landing-hero">
        <div className="landing-hero-campus">
          <img src="/images/uit-campus.png" alt="Trường Đại học Công nghệ Thông tin UIT" />
          <div className="landing-hero-curve" aria-hidden="true" />
        </div>

        <div className="landing-hero-body container">
          <div className="landing-hero-spacer" />

          <div className="landing-hero-copy">
            <div className="brand-logo" style={{ fontSize: '1.2rem' }}>
              <img src="/studex-logo.svg" alt="" width="30" height="20" />
              <span>Studex UIT</span>
            </div>

            <h1 className="landing-hero-title">
              Chợ sách
              <br />
              <span className="text-green">sinh viên UIT</span>
            </h1>

            <p className="landing-hero-sub">
              Mua, bán hoặc đổi giáo trình theo mã môn. Nhắn tin và hẹn nhận sách tại trường.
            </p>

            <div className="landing-hero-actions">
              <Link to="/products" className="btn btn-primary">
                Khám phá sách →
              </Link>
              <Link to="/my-products?tab=sell" className="btn btn-outline">
                Đăng bán
              </Link>
            </div>
          </div>

          <div className="landing-hero-mascot">
            <img src="/images/studex-mascot.png" alt="Mascot Studex UIT" />
          </div>
        </div>
      </section>

      {/* 2. Dark Green Marquee 1 */}
      <div className="landing-marquee" aria-hidden="true">
        <div className="landing-marquee-track">
          <span>7 bài đăng mẫu</span>
          <span>•</span>
          <span>3 bài nổi bật trong gallery</span>
          <span>•</span>
          <span>Có sách tặng miễn phí</span>
          <span>•</span>
          <span>7 bài đăng mẫu</span>
          <span>•</span>
          <span>3 bài nổi bật trong gallery</span>
          <span>•</span>
          <span>Có sách tặng miễn phí</span>
        </div>
      </div>

      {/* 3. Impact Stats: Mỗi món đồ, một vòng đời mới */}
      <section className="landing-section container">
        <h2 className="landing-h2">Mỗi món đồ, một vòng đời mới</h2>
        <p className="landing-lead">
          Cùng sinh viên UIT chia sẻ học liệu, giảm lãng phí và lan tỏa thói quen tiêu dùng xanh.
        </p>

        <div className="impact-grid">
          {IMPACT_STATS.map((stat) => (
            <div className="impact-card" key={stat.label}>
              <span className="impact-ribbon" aria-hidden="true" />
              <div className="impact-value">{stat.value}</div>
              <div className="impact-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. 4 Steps: Trao đổi xanh chỉ với 4 bước */}
      <section className="landing-section container" id="cach-hoat-dong">
        <h2 className="landing-h2">Trao đổi xanh chỉ với 4 bước</h2>
        <p className="landing-lead">Nhanh, gọn, lẹ và thân thiện với người sử dụng</p>

        <div className="steps-grid">
          {STEPS.map((step) => (
            <div className="step-item" key={step.num}>
              <div className="step-badge">{step.num}</div>
              <div className="step-card">
                <strong className="step-title">{step.title}</strong>
                <span className="step-desc">{step.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Dark Green Marquee 2 */}
      <div className="landing-marquee" aria-hidden="true">
        <div className="landing-marquee-track">
          <span>2 khung giờ nhận sách mẫu</span>
          <span>•</span>
          <span>Cổng A · Thứ Ba</span>
          <span>•</span>
          <span>Thư viện UIT · Thứ Năm</span>
          <span>•</span>
          <span>2 khung giờ nhận sách mẫu</span>
          <span>•</span>
          <span>Cổng A · Thứ Ba</span>
          <span>•</span>
          <span>Thư viện UIT · Thứ Năm</span>
        </div>
      </div>

      {/* 6. Featured Gallery: Sách và tài liệu */}
      <section className="landing-gallery-band">
        <div className="container">
          <h2 className="landing-h2">Sách và tài liệu</h2>
          <p className="landing-lead">Một số bài đăng minh họa trên Studex</p>

          <div className="gallery-bento">
            <Link to="/products/demo-1" className="gallery-card-large">
              <div className="gallery-img-wrap">
                <img src="/images/book-ktct.png" alt="Giáo trình Kinh tế chính trị Mác – Lênin" />
              </div>
              <div className="gallery-meta">
                <div>
                  <span className="gallery-cat">Giáo trình</span>
                  <h3 className="gallery-title">Kinh tế chính trị Mác – Lênin</h3>
                </div>
                <span className="gallery-price">22.000 đ</span>
              </div>
            </Link>

            <div className="gallery-side-stack">
              <Link to="/products/demo-4" className="gallery-card-small">
                <img src="/images/book-pldc.png" alt="Bộ câu hỏi Pháp luật đại cương" />
                <div>
                  <span className="gallery-cat">Đề thi &amp; đề cương</span>
                  <h3 className="gallery-title">Bộ câu hỏi Pháp luật đại cương</h3>
                  <span className="gallery-price-free">Tặng miễn phí</span>
                </div>
              </Link>

              <Link to="/products/demo-5" className="gallery-card-small">
                <img src="/images/book-jp.png" alt="Combo sách tiếng Nhật N5–N4" />
                <div>
                  <span className="gallery-cat">Sách ngoại ngữ</span>
                  <h3 className="gallery-title">Combo sách tiếng Nhật N5–N4</h3>
                  <span className="gallery-price">280.000 đ</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Meetup Schedule Preview: Tìm sách và hẹn nhận tại UIT */}
      <section className="landing-section container">
        <div className="meetup-split">
          <div className="meetup-mockup-box">
            <div className="meetup-ticket">
              <div className="meetup-ticket-head">
                <span className="meetup-icon-box">📅</span>
                <div>
                  <strong>Lịch nhận sách</strong>
                  <div className="muted" style={{ fontSize: '0.76rem' }}>
                    Lịch hẹn minh họa
                  </div>
                </div>
              </div>

              <div className="meetup-slot meetup-slot-active">
                <div>
                  <strong>Thứ Ba · 11:30 – 12:00</strong>
                  <div className="muted" style={{ fontSize: '0.76rem' }}>
                    Cổng A · UIT
                  </div>
                </div>
                <span className="meetup-check">✓</span>
              </div>

              <div className="meetup-slot">
                <div>
                  <strong>Thứ Năm · 15:00 – 15:30</strong>
                  <div className="muted" style={{ fontSize: '0.76rem' }}>
                    Thư viện · UIT
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="meetup-features">
            <h2 className="landing-h2" style={{ marginBottom: '1rem' }}>
              Tìm sách và
              <br />
              <span className="text-green">hẹn nhận tại UIT</span>
            </h2>

            <div className="feature-row">
              <span className="feature-dot">🔍</span>
              <div>
                <strong>Tìm theo tên hoặc mã môn</strong>
                <p className="muted" style={{ margin: '0.15rem 0 0' }}>
                  Xem tình trạng sách, giá và hình thức mua, đổi hoặc tặng.
                </p>
              </div>
            </div>

            <div className="feature-row">
              <span className="feature-dot">💬</span>
              <div>
                <strong>Trao đổi với người đăng</strong>
                <p className="muted" style={{ margin: '0.15rem 0 0' }}>
                  Nhắn tin để hỏi về sách và thống nhất cách nhận.
                </p>
              </div>
            </div>

            <div className="feature-row">
              <span className="feature-dot">📍</span>
              <div>
                <strong>Hẹn nhận tại UIT</strong>
                <p className="muted" style={{ margin: '0.15rem 0 0' }}>
                  Xem lịch rảnh người bán chia sẻ và thống nhất điểm gặp.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Bottom Dark Green CTA Banner */}
      <section className="landing-section container">
        <div className="landing-cta-banner">
          <div>
            <h2>Chưa thấy sách bạn cần?</h2>
            <p>Lưu nhu cầu để nhận gợi ý khi có bài đăng phù hợp.</p>
            <Link to="/my-products?tab=demands" className="btn landing-cta-btn">
              Nhờ tìm sách →
            </Link>
          </div>
          <div className="landing-cta-art" aria-hidden="true">
            <div className="cta-mini-card">🔍</div>
          </div>
        </div>
      </section>
    </div>
  );
}
