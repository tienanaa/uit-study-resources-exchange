import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Composer from '../components/Composer';
import ProductCard from '../components/ProductCard';
import { ScheduleModal } from '../components/ScheduleBoard';
import { MatchedBooksOverlay } from '../components/AlertOverlays';
import { formatBlocksSummary, loadMySchedule, saveMySchedule } from '../components/scheduleUtils';
import { createDemand, SAMPLE_LISTINGS } from '../services/api';

const STATUS_TABS = [
  { key: 'ALL', label: 'Tất cả' },
  { key: 'AVAILABLE', label: 'Còn sách' },
  { key: 'RESERVED', label: 'Đang giao dịch' },
  { key: 'SOLD', label: 'Hoàn tất' },
];

const INITIAL_DEMANDS = [
  {
    id: 'dem-1',
    course_code: 'IT003',
    title: 'Cần mua giáo trình & slide Cấu trúc Dữ liệu và Giải thuật',
    budget_min: 20000,
    budget_max: 50000,
    status: 'ACTIVE',
    match_count: 3,
    meetup_point: 'Cổng A',
  },
  {
    id: 'dem-2',
    course_code: 'SS007',
    title: 'Tìm giáo trình Triết học Mác – Lênin (ít ghi chú)',
    budget_min: 15000,
    budget_max: 35000,
    status: 'ACTIVE',
    match_count: 2,
    meetup_point: 'Thư viện',
  },
  {
    id: 'dem-3',
    course_code: 'MA003',
    title: 'Cần bộ đề cương ôn thi Đại số tuyến tính',
    budget_min: 0,
    budget_max: 25000,
    status: 'ACTIVE',
    match_count: 1,
    meetup_point: 'Căn tin',
  },
];

export default function MyProducts() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get('tab');
  const actionParam = searchParams.get('action');

  const activeTab = tabParam === 'demands' ? 'demands' : 'listings';
  const isCreatingSell = activeTab === 'listings' && (actionParam === 'create' || tabParam === 'sell');
  const isCreatingDemand = activeTab === 'demands' && actionParam === 'create';

  const [statusFilter, setStatusFilter] = useState('ALL');
  const [myListings, setMyListings] = useState(SAMPLE_LISTINGS);
  const [myDemands, setMyDemands] = useState(INITIAL_DEMANDS);

  // Demand 5-step form state (Figma 1006:2266)
  const [courseCode, setCourseCode] = useState('IT003');
  const [edition, setEdition] = useState('');
  const [budgetMin, setBudgetMin] = useState('30000');
  const [budgetMax, setBudgetMax] = useState('80000');
  const [prefNewness, setPrefNewness] = useState('Không yêu cầu');
  const [prefNotes, setPrefNotes] = useState('Không yêu cầu');
  const [prefSpine, setPrefSpine] = useState('Không yêu cầu');
  const [receiveMode, setReceiveMode] = useState('Gặp tại UIT');
  const [meetupPoint, setMeetupPoint] = useState('Cổng A');
  const [urgency, setUrgency] = useState('Cần trước ngày cụ thể');
  const [contactWindow, setContactWindow] = useState('Tối');
  const [demandNote, setDemandNote] = useState('');
  const [demandMsg, setDemandMsg] = useState('');
  const [schedule, setSchedule] = useState(() => loadMySchedule());
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showMatchedOverlay, setShowMatchedOverlay] = useState(false);

  function selectTab(nextTab) {
    if (nextTab === 'demands') setSearchParams({ tab: 'demands' });
    else setSearchParams({});
  }

  function togglePrimaryAction() {
    if (activeTab === 'listings') {
      if (isCreatingSell) setSearchParams({});
      else setSearchParams({ tab: 'listings', action: 'create' });
    } else {
      if (isCreatingDemand) setSearchParams({ tab: 'demands' });
      else setSearchParams({ tab: 'demands', action: 'create' });
    }
  }

  async function handleDemandSubmit(event) {
    event.preventDefault();
    const newDemand = {
      id: `dem-${Date.now()}`,
      course_code: courseCode.toUpperCase(),
      title: demandNote.trim() || `Cần tìm giáo trình ${courseCode.toUpperCase()}`,
      budget_min: Number(budgetMin) || 0,
      budget_max: Number(budgetMax) || 0,
      status: 'ACTIVE',
      match_count: 2,
      meetup_point: meetupPoint,
    };
    try {
      await createDemand({
        buyerId: '00000000-0000-0000-0000-000000000000',
        courseCode: newDemand.course_code,
        budgetMin: newDemand.budget_min,
        budgetMax: newDemand.budget_max,
        preferences: { prefNewness, prefNotes, prefSpine, receiveMode, meetupPoint, urgency, contactWindow, edition },
      });
    } catch {
      // Allow local UI update before Supabase is configured
    }
    setMyDemands((prev) => [newDemand, ...prev]);
    setDemandNote('');
    setDemandMsg('Đã lưu nhu cầu mua thành công!');
    setShowMatchedOverlay(true);
    setSearchParams({ tab: 'demands' });
  }

  const filteredListings = myListings.filter((item) =>
    statusFilter === 'ALL' ? true : item.status === statusFilter
  );

  return (
    <section className="form-grid">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <div>
          <h1 style={{ margin: 0, color: 'var(--color-heading)' }}>Quầy của tôi</h1>
          <p className="muted" style={{ margin: '0.25rem 0 0' }}>
            Quản lý bài bán và các bài cần mua của bạn.
          </p>
        </div>

        {/* Dynamic CTA button matching the active tab */}
        {activeTab === 'listings' ? (
          <button type="button" className="btn btn-blue" onClick={togglePrimaryAction}>
            {isCreatingSell ? '← Quay lại danh sách bài bán' : 'Đăng bài bán / Đổi sách'}
          </button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={togglePrimaryAction}>
            {isCreatingDemand ? '← Quay lại danh sách cần mua' : 'Đăng nhu cầu mua'}
          </button>
        )}
      </div>

      <div className="tab-bar">
        <button
          type="button"
          className={`tab-btn${activeTab === 'listings' ? ' active' : ''}`}
          onClick={() => selectTab('listings')}
        >
          Bài bán ({myListings.length})
        </button>
        <button
          type="button"
          className={`tab-btn${activeTab === 'demands' ? ' active' : ''}`}
          onClick={() => selectTab('demands')}
        >
          Cần mua ({myDemands.length})
        </button>
      </div>

      {/* TAB 1: Bài bán */}
      {activeTab === 'listings' &&
        (isCreatingSell ? (
          <Composer
            onCreated={(created) => {
              setMyListings((prev) => [created, ...prev]);
              setSearchParams({});
            }}
            onCancel={() => setSearchParams({})}
          />
        ) : (
          <>
            <div className="pill-filters">
              {STATUS_TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  className={`pill-btn${statusFilter === tab.key ? ' active' : ''}`}
                  onClick={() => setStatusFilter(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="grid-cards">
              {filteredListings.map((item) => (
                <ProductCard key={item.id} item={item} showManageActions />
              ))}
            </div>
          </>
        ))}

      {/* TAB 2: Cần mua */}
      {activeTab === 'demands' &&
        (isCreatingDemand ? (
          <div className="two-col-form">
            <form className="form-grid" onSubmit={handleDemandSubmit}>
              <div className="card form-grid">
                <h3 className="step-heading">
                  <span className="step-num-pill">1</span> Sách cần tìm
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '0.75rem' }}>
                  <div className="form-field">
                    <label htmlFor="demand-course">
                      Giáo trình hoặc mã môn <span className="required-star">*</span>
                    </label>
                    <input
                      id="demand-course"
                      className="input"
                      value={courseCode}
                      onChange={(e) => setCourseCode(e.target.value.toUpperCase())}
                      placeholder="Tìm theo tên giáo trình hoặc mã môn..."
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="demand-edition">Tác giả / phiên bản (tùy chọn)</label>
                    <input
                      id="demand-edition"
                      className="input"
                      value={edition}
                      onChange={(e) => setEdition(e.target.value)}
                      placeholder="Ví dụ: bản 2024"
                    />
                  </div>
                </div>
              </div>

              <div className="card form-grid">
                <h3 className="step-heading">
                  <span className="step-num-pill">2</span> Ưu tiên khi tìm sách
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <div className="form-field">
                    <label htmlFor="budget-min">Ngân sách từ (VNĐ)</label>
                    <input
                      id="budget-min"
                      type="number"
                      min="0"
                      className="input"
                      value={budgetMin}
                      onChange={(e) => setBudgetMin(e.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="budget-max">Đến (VNĐ)</label>
                    <input
                      id="budget-max"
                      type="number"
                      min="0"
                      className="input"
                      value={budgetMax}
                      onChange={(e) => setBudgetMax(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label>Độ mới mong muốn</label>
                  <div className="option-pills">
                    {['Không yêu cầu', '100%', '90–99%', '70–89%', 'Dưới 70%'].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className={`option-pill${prefNewness === opt ? ' active' : ''}`}
                        onClick={() => setPrefNewness(opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-field">
                  <label>Ghi chú, highlight trong sách</label>
                  <div className="option-pills">
                    {['Không yêu cầu', 'Không có', 'Ít', 'Nhiều'].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className={`option-pill${prefNotes === opt ? ' active' : ''}`}
                        onClick={() => setPrefNotes(opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-field">
                  <label>Gáy sách</label>
                  <div className="option-pills">
                    {['Không yêu cầu', 'Nguyên vẹn', 'Hơi cong', 'Bung gáy'].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className={`option-pill${prefSpine === opt ? ' active' : ''}`}
                        onClick={() => setPrefSpine(opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="card form-grid">
                <h3 className="step-heading">
                  <span className="step-num-pill">3</span> Nhận sách
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '0.85rem' }}>
                  <div className="form-field">
                    <label>Hình thức nhận sách *</label>
                    <div className="option-pills">
                      {['Gặp tại UIT', 'Giao tận nơi'].map((m) => (
                        <button
                          key={m}
                          type="button"
                          className={`option-pill${receiveMode === m ? ' active' : ''}`}
                          onClick={() => setReceiveMode(m)}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="form-field">
                    <label>Địa điểm gặp *</label>
                    <div className="option-pills">
                      {['Cổng A', 'Cổng B', 'Căn tin', 'Thư viện'].map((pt) => (
                        <button
                          key={pt}
                          type="button"
                          className={`option-pill${meetupPoint === pt ? ' active' : ''}`}
                          onClick={() => setMeetupPoint(pt)}
                        >
                          {pt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="card form-grid">
                <h3 className="step-heading">
                  <span className="step-num-pill">4</span> Lịch nhận sách <span className="muted">(tùy chọn)</span>
                </h3>
                <div>
                  <button
                    type="button"
                    className="btn btn-outline-blue"
                    style={{ marginBottom: '0.45rem' }}
                    onClick={() => setShowScheduleModal(true)}
                  >
                    Xem và chỉnh sửa lịch
                  </button>
                  <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--color-blue)' }}>
                    {formatBlocksSummary(schedule.freeBlocks)}
                  </div>
                </div>
              </div>

              {showScheduleModal && (
                <ScheduleModal
                  title="Chọn lịch nhận sách tại UIT"
                  subtitle="Đồng bộ lịch học và kéo chọn các khung giờ bạn tiện nhận sách."
                  isSynced={schedule.isSynced}
                  onToggleSync={() =>
                    setSchedule((prev) => ({ ...prev, isSynced: !prev.isSynced }))
                  }
                  freeBlocks={schedule.freeBlocks}
                  onChangeFreeBlocks={(nextBlocks) =>
                    setSchedule((prev) => ({ ...prev, freeBlocks: nextBlocks }))
                  }
                  onClose={() => setShowScheduleModal(false)}
                  onSave={() => {
                    saveMySchedule(schedule);
                    setShowScheduleModal(false);
                  }}
                />
              )}

              <div className="card form-grid">
                <h3 className="step-heading">
                  <span className="step-num-pill">5</span> Thời hạn &amp; trao đổi
                </h3>
                <div className="option-pills">
                  {['Không gấp', 'Cần trước ngày cụ thể'].map((u) => (
                    <button
                      key={u}
                      type="button"
                      className={`option-pill${urgency === u ? ' active' : ''}`}
                      onClick={() => setUrgency(u)}
                    >
                      {u}
                    </button>
                  ))}
                </div>
                <div className="form-field">
                  <label>Thời gian thuận tiện để liên hệ</label>
                  <div className="option-pills">
                    {['Sáng', 'Chiều', 'Tối'].map((w) => (
                      <button
                        key={w}
                        type="button"
                        className={`option-pill${contactWindow === w ? ' active' : ''}`}
                        onClick={() => setContactWindow(w)}
                      >
                        {w}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="form-field">
                  <label htmlFor="demand-note">Ghi chú thêm (tùy chọn)</label>
                  <textarea
                    id="demand-note"
                    rows={2}
                    className="textarea"
                    value={demandNote}
                    onChange={(e) => setDemandNote(e.target.value)}
                    placeholder="Ưu tiên sách sạch, có thể trao đổi gần trường..."
                  />
                </div>
              </div>

              <div className="info-box-soft">
                ⓘ <strong>Sau khi lưu nhu cầu:</strong> Studex sẽ gợi ý bài bán phù hợp để bạn theo
                dõi trong Quản lý nhu cầu. Nhu cầu này không hiển thị công khai.
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setSearchParams({ tab: 'demands' })}
                >
                  Hủy
                </button>
                <button type="submit" className="btn btn-primary">
                  Lưu nhu cầu mua
                </button>
              </div>
            </form>

            <aside className="sticky-side">
              <div className="card form-grid" style={{ textAlign: 'center', justifyItems: 'center' }}>
                <strong style={{ fontSize: '1.05rem', color: 'var(--color-dark-bg)' }}>
                  Trợ lý Studex
                </strong>
                <img
                  src="/images/studex-mascot.png"
                  alt="Trợ lý Studex"
                  style={{ width: 130, height: 'auto' }}
                />
                <p className="muted" style={{ margin: 0 }}>
                  Mình giúp bạn tìm giáo trình phù hợp dễ dàng hơn nhé!
                </p>
                <div className="info-box-soft" style={{ textAlign: 'left', width: '100%' }}>
                  <strong>✦ Gợi ý dành cho bạn</strong>
                  <p style={{ margin: '0.3rem 0 0', fontSize: '0.8rem' }}>
                    Studex chấm điểm khớp theo 7 trọng số (Chi phí 30%, Ghi chú 20%, Độ mới 15%,
                    Địa điểm 15%, Lịch rảnh 10%, Gáy 5%, Phiên bản 5%).
                  </p>
                </div>
              </div>
            </aside>
          </div>
        ) : (
          <div className="form-grid">
            {demandMsg && <span className="badge badge-green" style={{ width: 'fit-content' }}>{demandMsg}</span>}
            <div className="grid-cards">
              {myDemands.map((dem) => (
                <article key={dem.id} className="product-card">
                  <div className="badge-row">
                    <span className="badge badge-blue">{dem.course_code}</span>
                    <span className="badge badge-green">Đang tìm</span>
                  </div>
                  <strong className="product-title">{dem.title}</strong>
                  <div className="product-meta-line">
                    Ngân sách: {Number(dem.budget_min).toLocaleString('vi-VN')} –{' '}
                    {Number(dem.budget_max).toLocaleString('vi-VN')} đ
                  </div>
                  <div className="product-meta-line">Điểm hẹn: {dem.meetup_point || 'Cổng A'}</div>
                  <div className="product-footer-row">
                    <span className="badge badge-blue">{dem.match_count} gợi ý khớp</span>
                    <Link to="/products" style={{ color: 'var(--color-blue)', fontSize: '0.82rem', fontWeight: 600 }}>
                      Xem gợi ý →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}

      {showMatchedOverlay && (
        <MatchedBooksOverlay
          count={4}
          courseLabel={`${courseCode || 'SS007'} · Triết học Mác – Lênin`}
          bestScore={95}
          onClose={() => setShowMatchedOverlay(false)}
        />
      )}
    </section>
  );
}
