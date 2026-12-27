import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

const IMPACT_STATS = [
  { key: 'box', target: 1240, suffix: '+', label: 'Món đồ được tái sử dụng' },
  { key: 'globe', target: 485, suffix: ' kg', label: 'CO₂ tiết kiệm được' },
  { key: 'users', target: 860, suffix: '+', label: 'Thành viên tham gia' },
  { key: 'recycle', target: 312, suffix: ' kg', label: 'Rác thải giảm được' },
];

const STEPS = [
  { key: 'camera', num: '01', title: 'Chụp & Đăng', desc: 'AI gợi ý điểm' },
  { key: 'search', num: '02', title: 'Tìm & Chọn', desc: 'Tìm món đồ cần' },
  { key: 'chat', num: '03', title: 'Chat & Deal', desc: 'Thỏa thuận trực tiếp' },
  { key: 'award', num: '04', title: 'Trao & Nhận hàng', desc: 'Trao hàng tận tay' },
];

const MARQUEE_TOP = [
  '1.240+ học liệu UIT đang lưu chuyển',
  'Đủ mã môn SS008 · IT003 · MA003',
  'Có sách tặng miễn phí 0đ',
  'Xác thực sinh viên @gm.uit.edu.vn',
];

const MARQUEE_BOTTOM = [
  'Hẹn nhận trực tiếp tại UIT',
  'Cổng A · Thứ Ba 11:30–12:00',
  'Thư viện UIT · Thứ Năm 15:00–15:30',
  'Ẩn tuyệt đối thời khóa biểu cá nhân',
];

function StatIcon({ type, size = 18 }) {
  const props = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8 };
  if (type === 'box') {
    return (
      <svg {...props}>
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="m3.3 7 8.7 5 8.7-5" />
        <path d="M12 22V12" />
      </svg>
    );
  }
  if (type === 'globe') {
    return (
      <svg {...props}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
        <path d="M12 3a14.5 14.5 0 0 0 0 18 14.5 14.5 0 0 0 0-18" />
      </svg>
    );
  }
  if (type === 'users') {
    return (
      <svg {...props}>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
      <path d="M3 21v-5h5" />
    </svg>
  );
}

function StepIcon({ type }) {
  const props = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.9 };
  if (type === 'camera') {
    return (
      <svg {...props}>
        <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z" />
        <circle cx="12" cy="13" r="3" />
      </svg>
    );
  }
  if (type === 'search') {
    return (
      <svg {...props}>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>
    );
  }
  if (type === 'chat') {
    return (
      <svg {...props}>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  );
}

function MarqueeBand({ items }) {
  const repeated = [...items, ...items];
  return (
    <div className="landing-marquee" aria-hidden="true">
      <div className="landing-marquee-track">
        {repeated.map((text, idx) => (
          <span className="marquee-chunk" key={`${text}-${idx}`}>
            <span>{text}</span>
            <span className="marquee-dot">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function LandingPage() {
  const { isLoggedIn, openAuthPrompt } = useAuth();
  const statsRef = useRef(null);
  const [counts, setCounts] = useState(IMPACT_STATS.map(() => 0));
  const animatedRef = useRef(false);

  useEffect(() => {
    const node = statsRef.current;
    if (!node) return undefined;

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || animatedRef.current) return;
        animatedRef.current = true;

        const duration = 1200;
        const start = performance.now();

        const tick = (now) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCounts(IMPACT_STATS.map((s) => Math.round(s.target * eased)));
          if (progress < 1) {
            rafId = requestAnimationFrame(tick);
          }
        };

        rafId = requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="landing-page">
      {/* 1. Hero Section (Figma 1619:4239) */}
      <section className="landing-hero">
        <div className="landing-hero-campus">
          <img src="/images/uit-campus.png" alt="Trường Đại học Công nghệ Thông tin UIT" />
          <svg
            className="landing-hero-wave"
            viewBox="0 0 120 500"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M120,0 L70,0 C30,130 58,340 0,500 L120,500 Z" fill="#eaf8f3" />
          </svg>
        </div>

        <div className="landing-hero-body container">
          <div className="landing-hero-spacer" />

          <div className="landing-hero-copy">
            <div className="brand-logo" style={{ fontSize: '1.15rem' }}>
              <img src="/studex-logo.svg" alt="" width="28" height="19" />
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
              <Link
                to="/my-products?tab=sell"
                className="btn btn-outline"
                onClick={(e) => {
                  if (!isLoggedIn) {
                    e.preventDefault();
                    openAuthPrompt(
                      '/my-products?tab=sell',
                      'Vui lòng đăng nhập tài khoản Studex UIT để đăng bài bán hoặc lưu nhu cầu tìm sách của bạn.'
                    );
                  }
                }}
              >
                Đăng bán
              </Link>
            </div>
          </div>

          <div className="landing-hero-mascot">
            <img src="/images/studex-mascot.png" alt="Mascot Studex UIT" />
            <span className="mascot-shadow" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* 2. Continuous Smooth Marquee 1 */}
      <MarqueeBand items={MARQUEE_TOP} />

      {/* 3. Impact Stats with Scroll Count-up + Figma icons & watermarks */}
      <section className="landing-section container" ref={statsRef}>
        <h2 className="landing-h2">Mỗi món đồ, một vòng đời mới</h2>
        <p className="landing-lead">
          Cùng sinh viên UIT chia sẻ học liệu, giảm lãng phí và lan tỏa thói quen tiêu dùng xanh.
        </p>

        <div className="impact-grid">
          {IMPACT_STATS.map((stat, idx) => (
            <div className="impact-card" key={stat.label}>
              <span className="impact-ribbon" aria-hidden="true" />
              <span className="impact-top-icon" aria-hidden="true">
                <StatIcon type={stat.key} size={16} />
              </span>
              <div className="impact-value">
                {counts[idx].toLocaleString('vi-VN')}
                {stat.suffix}
              </div>
              <div className="impact-label">{stat.label}</div>
              <span className="impact-watermark" aria-hidden="true">
                <StatIcon type={stat.key} size={58} />
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. 4 Steps with horizontal connector line & step icons */}
      <section className="landing-section container" id="cach-hoat-dong">
        <h2 className="landing-h2">Trao đổi xanh chỉ với 4 bước</h2>
        <p className="landing-lead">Nhanh, gọn, lẹ và thân thiện với người sử dụng</p>

        <div className="steps-grid">
          <span className="steps-connector" aria-hidden="true" />
          {STEPS.map((step) => (
            <div className="step-item" key={step.num}>
              <div className="step-badge">{step.num}</div>
              <div className="step-card">
                <span className="step-icon-box" aria-hidden="true">
                  <StepIcon type={step.key} />
                </span>
                <strong className="step-title">{step.title}</strong>
                <span className="step-desc">{step.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Continuous Smooth Marquee 2 */}
      <MarqueeBand items={MARQUEE_BOTTOM} />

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
                <div className="gallery-small-img-wrap">
                  <img src="/images/book-pldc.png" alt="Bộ câu hỏi Pháp luật đại cương" />
                </div>
                <div>
                  <span className="gallery-cat">Đề thi &amp; đề cương</span>
                  <h3 className="gallery-title">Bộ câu hỏi Pháp luật đại cương</h3>
                  <span className="gallery-price-free">Tặng miễn phí</span>
                </div>
              </Link>

              <Link to="/products/demo-5" className="gallery-card-small">
                <div className="gallery-small-img-wrap">
                  <img src="/images/book-jp.png" alt="Combo sách tiếng Nhật N5–N4" />
                </div>
                <div>
                  <span className="gallery-cat">Sách ngoại ngữ</span>
                  <h3 className="gallery-title">Combo sách tiếng Nhật N5–N4</h3>
                  <span className="gallery-price">280.000 đ</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
        <span className="gallery-bottom-notch" aria-hidden="true" />
      </section>

      {/* 7. Meetup Schedule Preview: Tìm sách và hẹn nhận tại UIT */}
      <section className="landing-section container">
        <div className="meetup-split">
          <div className="meetup-mockup-box">
            <span className="meetup-tape" aria-hidden="true" />
            <div className="meetup-ticket">
              <div className="meetup-ticket-head">
                <span className="meetup-icon-box" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                  </svg>
                </span>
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
              <span className="feature-dot feature-dot-mint" aria-hidden="true">
                <StepIcon type="search" />
              </span>
              <div>
                <strong>Tìm theo tên hoặc mã môn</strong>
                <p className="muted" style={{ margin: '0.15rem 0 0' }}>
                  Xem tình trạng sách, giá và hình thức mua, đổi hoặc tặng.
                </p>
              </div>
            </div>

            <div className="feature-row">
              <span className="feature-dot feature-dot-blue" aria-hidden="true">
                <StepIcon type="chat" />
              </span>
              <div>
                <strong>Trao đổi với người đăng</strong>
                <p className="muted" style={{ margin: '0.15rem 0 0' }}>
                  Nhắn tin để hỏi về sách và thống nhất cách nhận.
                </p>
              </div>
            </div>

            <div className="feature-row">
              <span className="feature-dot feature-dot-amber" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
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
            <Link
              to="/my-products?tab=demands&action=create"
              className="btn landing-cta-btn"
              onClick={(e) => {
                if (!isLoggedIn) {
                  e.preventDefault();
                  openAuthPrompt(
                    '/my-products?tab=demands&action=create',
                    'Vui lòng đăng nhập tài khoản Studex UIT để đăng bài bán hoặc lưu nhu cầu tìm sách của bạn.'
                  );
                }
              }}
            >
              Nhờ tìm sách →
            </Link>
          </div>
          <div className="landing-cta-art" aria-hidden="true">
            <div className="cta-card-back" />
            <div className="cta-mini-card">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <span className="cta-line cta-line-long" />
              <span className="cta-line cta-line-short" />
            </div>
            <div className="cta-ribbon-art" />
          </div>
        </div>
      </section>
    </div>
  );
}
