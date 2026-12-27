import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

const DAYS = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ nhật'];
const START_HOUR = 7;
const END_HOUR = 19;
const HOUR_MARKS = Array.from({ length: END_HOUR - START_HOUR + 1 }, (_, i) => START_HOUR + i);
const ROW_HEIGHT = 36; // px per hour

// Private class blocks (BR-11: strictly hidden in public preview mode)
const PRIVATE_CLASS_BLOCKS = [
  { id: 'pc1', day: 0, start: 8, end: 11, title: 'Cơ sở dữ liệu', timeLabel: '08:00 – 11:00' },
  { id: 'pc2', day: 1, start: 8, end: 10, title: 'Lập trình Web', timeLabel: '08:00 – 10:00' },
  { id: 'pc3', day: 2, start: 13, end: 16, title: 'Mạng máy tính', timeLabel: '13:00 – 16:00' },
  { id: 'pc4', day: 3, start: 9, end: 11, title: 'Tiếng Anh', timeLabel: '09:00 – 11:00' },
  { id: 'pc5', day: 4, start: 8, end: 11, title: 'Công nghệ PM', timeLabel: '08:00 – 11:00' },
];

const INITIAL_FREE_BLOCKS = [
  { id: 'fb1', day: 0, start: 11.5, end: 13 },
  { id: 'fb2', day: 4, start: 17, end: 18 },
];

const INITIAL_EXTRA_SLOTS = [
  { id: 'ex1', day: 'Thứ 7', time: '08:00–10:00', location: 'Thư viện' },
  { id: 'ex2', day: 'Chủ nhật', time: '09:00–11:00', location: 'KTX khu B ĐHQG' },
];

function formatHour(val) {
  const h = Math.floor(val);
  const m = Math.round((val - h) * 60);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

const MEETUP_LOCATIONS = [
  'Cổng UIT (ĐHQG-HCM)',
  'Thư viện',
  'Căn tin',
  'KTX khu B ĐHQG',
  'Chỗ khác, thỏa thuận',
];

const ORDERS = [
  {
    id: 'ord-1',
    role: 'BUY',
    status: 'PENDING',
    statusLabel: 'Chờ xác nhận',
    course: 'SS008',
    title: 'Giáo trình Kinh tế chính trị Mác – Lênin',
    price: 22000,
    partner: 'Người bán: Minh Anh',
    note: 'Chờ người bán xác nhận yêu cầu hẹn gặp.',
    img: '/images/book-ktct.png',
  },
  {
    id: 'ord-2',
    role: 'BUY',
    status: 'IN_PROGRESS',
    statusLabel: 'Đang giao dịch',
    course: 'SS008',
    title: 'Combo giáo trình + tài liệu photo',
    price: 45000,
    partner: 'Người bán: Thu Hà',
    note: 'Đã xác nhận, đang chờ giao nhận.',
    img: '/images/book-pldc.png',
  },
  {
    id: 'ord-3',
    role: 'BUY',
    status: 'COMPLETED',
    statusLabel: 'Hoàn tất',
    course: 'JP001',
    title: 'Combo sách tiếng Nhật N5–N4',
    price: 280000,
    partner: 'Người bán: Hoài Nam',
    note: 'Hai bên đã xác nhận giao nhận thành công.',
    img: '/images/book-jp.png',
  },
  {
    id: 'ord-4',
    role: 'SELL',
    status: 'PENDING',
    statusLabel: 'Chờ xác nhận',
    course: 'SS007',
    title: 'Giáo trình Triết học Mác – Lênin',
    price: 20000,
    partner: 'Người mua: Thu Trang',
    note: 'Thu Trang muốn hẹn trưa thứ 4 ở Cổng UIT, chờ bạn xác nhận.',
    img: '/images/book-ktct.png',
  },
];

const REVIEWS_RECEIVED = [
  {
    id: 'r1',
    initials: 'TT',
    name: 'Thanh Tâm',
    meta: 'Người mua · 28/11/2026',
    comment: 'Sách y như mô tả, highlight ít đúng như bạn ghi. Hẹn ở thư viện đúng giờ luôn.',
    book: 'Giáo trình Giải tích 1',
  },
  {
    id: 'r2',
    initials: 'QB',
    name: 'Quốc Bảo',
    meta: 'Người mua · 15/11/2026',
    comment: 'Bạn trả lời nhanh, có gửi thêm ảnh mấy trang có ghi chú. Giá ok.',
    book: 'Giáo trình Kinh tế vi mô',
  },
  {
    id: 'r3',
    initials: 'YN',
    name: 'Yến Nhi',
    meta: 'Trao đổi sách · 03/11/2026',
    comment: 'Đổi sách nhanh gọn, chỉ là bìa hơi cong hơn mình nghĩ một chút.',
    book: 'Đổi: Tiếng Nhật sơ cấp 1',
  },
];

const REVIEWS_GIVEN = [
  {
    id: 'rg1',
    initials: 'HN',
    name: 'Hoài Nam',
    meta: 'Người bán · 06/12/2026',
    comment: 'Combo đủ cuốn, sách sạch. Bạn còn tặng thêm file nghe.',
    book: 'Combo sách tiếng Nhật N5–N4',
  },
  {
    id: 'rg2',
    initials: 'ĐT',
    name: 'Đoàn Thuyên',
    meta: 'Người bán · 20/11/2026',
    comment: 'Sách đúng mô tả nhưng phải dời lịch hẹn một lần.',
    book: 'Giáo trình Cấu trúc dữ liệu',
  },
];

export default function Profile() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('availability');
  const [previewPublic, setPreviewPublic] = useState(false);

  // Personal info state
  const [fullName, setFullName] = useState(user?.fullName || 'Anh Kỳ');
  const [major, setMajor] = useState('Truyền thông Đa phương tiện');
  const [savedNotice, setSavedNotice] = useState('');

  // Interactive drag-to-create range blocks (Figma 254:407 + 1458:3307 + BR-11)
  const [freeBlocks, setFreeBlocks] = useState(INITIAL_FREE_BLOCKS);
  const [isEditingSchedule, setIsEditingSchedule] = useState(true);
  const [dragRange, setDragRange] = useState(null); // { day, anchor, current }
  const [scheduleSaved, setScheduleSaved] = useState(true);
  const [selectedLocations, setSelectedLocations] = useState(['Cổng UIT (ĐHQG-HCM)', 'Thư viện']);
  const [extraSlots, setExtraSlots] = useState(INITIAL_EXTRA_SLOTS);
  const [options, setOptions] = useState({
    autoApply: true,
    allowBuyerPropose: true,
    hideExamWeek: false,
    remindNewTerm: true,
  });

  // Orders filter state
  const [orderRole, setOrderRole] = useState('ALL');
  const [orderStatus, setOrderStatus] = useState('ALL');

  function snapHalfHour(clientY, colEl) {
    const rect = colEl.getBoundingClientRect();
    const relY = Math.max(0, Math.min(rect.height, clientY - rect.top));
    const rawHour = START_HOUR + relY / ROW_HEIGHT;
    return Math.round(rawHour * 2) / 2;
  }

  function overlapsPrivate(day, start, end) {
    return PRIVATE_CLASS_BLOCKS.some(
      (pc) => pc.day === day && Math.max(pc.start, start) < Math.min(pc.end, end)
    );
  }

  function handleColMouseDown(dayIdx, event) {
    if (previewPublic || !isEditingSchedule) return;
    if (event.target.closest('.cal-block')) return;
    const snapped = snapHalfHour(event.clientY, event.currentTarget);
    if (overlapsPrivate(dayIdx, snapped, snapped + 0.5)) return;
    setDragRange({ day: dayIdx, anchor: snapped, current: Math.min(END_HOUR, snapped + 0.5) });
  }

  function handleColMouseMove(dayIdx, event) {
    if (!dragRange || dragRange.day !== dayIdx) return;
    const snapped = snapHalfHour(event.clientY, event.currentTarget);
    setDragRange((prev) => (prev ? { ...prev, current: snapped } : null));
  }

  function finishDragRange() {
    if (!dragRange) return;
    const start = Math.min(dragRange.anchor, dragRange.current);
    const end = Math.max(dragRange.anchor, dragRange.current);
    if (end - start >= 0.5 && !overlapsPrivate(dragRange.day, start, end)) {
      setFreeBlocks((prev) => [
        ...prev,
        { id: `fb-${Date.now()}`, day: dragRange.day, start, end },
      ]);
      setScheduleSaved(false);
    }
    setDragRange(null);
  }

  function removeFreeBlock(id) {
    if (previewPublic) return;
    setFreeBlocks((prev) => prev.filter((b) => b.id !== id));
    setScheduleSaved(false);
  }

  function addExtraSlot() {
    setExtraSlots((prev) => [
      ...prev,
      { id: `ex-${Date.now()}`, day: 'Thứ 7', time: '14:00–16:00', location: 'Cổng UIT (ĐHQG-HCM)' },
    ]);
    setScheduleSaved(false);
  }

  function toggleLocation(loc) {
    setSelectedLocations((prev) =>
      prev.includes(loc) ? prev.filter((l) => l !== loc) : [...prev, loc]
    );
  }

  function handleLogout() {
    signOut();
    navigate('/');
  }

  const filteredOrders = ORDERS.filter((o) => {
    if (orderRole !== 'ALL' && o.role !== orderRole) return false;
    if (orderStatus !== 'ALL' && o.status !== orderStatus) return false;
    return true;
  });

  return (
    <section className="form-grid">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/products">Trang chủ</Link>
        <span>›</span>
        <span>Tài khoản</span>
        <span>›</span>
        <strong>Hồ sơ của tôi</strong>
      </nav>

      {/* Profile Header Summary Card (Figma 254:407 / 1041:6992) */}
      <div
        className="card"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1.5rem',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <div
            className="avatar-circle"
            style={{ width: 88, height: 88, fontSize: '1.85rem', borderWidth: 3 }}
          >
            {user?.initials || 'AK'}
          </div>
          <div style={{ display: 'grid', gap: '0.3rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <h1 style={{ margin: 0, fontSize: '1.55rem', color: 'var(--color-dark-bg)' }}>
                {fullName}
              </h1>
              <span className="badge badge-green">✓ Đã xác thực email SV</span>
            </div>
            <p className="muted" style={{ margin: 0 }}>
              Sinh viên UIT · Ngành {major} · Tham gia 03/2020
            </p>
            <div style={{ fontSize: '0.86rem', color: '#d97706', fontWeight: 600 }}>
              ★★★★★ <span className="muted">4,9/5 · 15 đánh giá</span>
            </div>
            <div className="stat-tiles">
              <div className="stat-tile">
                <strong>9</strong>
                <span>Sách đã chuyển</span>
              </div>
              <div className="stat-tile">
                <strong>6</strong>
                <span>Sách đã nhận</span>
              </div>
              <div className="stat-tile">
                <strong>3</strong>
                <span>Lượt đổi sách</span>
              </div>
              <div className="stat-tile">
                <strong>100%</strong>
                <span>Đúng hẹn</span>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', minWidth: 195 }}>
          <Link to="/my-products" className="btn btn-blue">
            Xem quầy của tôi
          </Link>
          <button
            type="button"
            className="btn btn-outline-blue"
            onClick={() => setActiveTab('info')}
          >
            Chỉnh sửa hồ sơ
          </button>
          <button
            type="button"
            className="btn btn-outline-blue"
            onClick={() => setPreviewPublic((prev) => !prev)}
          >
            {previewPublic ? 'Tắt chế độ người xem' : 'Bật chế độ người xem'}
          </button>
          <button type="button" className="btn btn-outline" onClick={handleLogout}>
            Đăng xuất
          </button>
        </div>
      </div>

      {/* 4-Tab Bar matching Figma */}
      <div className="profile-tabs-card">
        {[
          { key: 'info', label: 'Thông tin cá nhân' },
          { key: 'availability', label: 'Thời gian rảnh' },
          { key: 'orders', label: 'Đơn giao dịch' },
          { key: 'reviews', label: 'Đánh giá' },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`profile-tab-btn${activeTab === tab.key ? ' active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: Thông tin cá nhân (Figma 1041:6992) */}
      {activeTab === 'info' && (
        <div className="card form-grid">
          <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Thông tin cá nhân</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            <div className="form-field">
              <label htmlFor="pf-name">Họ và tên</label>
              <input
                id="pf-name"
                className="input"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
            <div className="form-field">
              <label htmlFor="pf-major">Ngành học</label>
              <input
                id="pf-major"
                className="input"
                value={major}
                onChange={(e) => setMajor(e.target.value)}
              />
            </div>
          </div>

          <h3 style={{ margin: '0.5rem 0 0', fontSize: '1rem' }}>Thông tin tài khoản</h3>
          <div className="form-grid" style={{ gap: '0.6rem', fontSize: '0.88rem' }}>
            <div>
              <div className="muted">Email sinh viên</div>
              <strong>2403****@gm.uit.edu.vn</strong>
            </div>
            <div>
              <div className="muted">MSSV</div>
              <strong>2403****</strong>
            </div>
            <div>
              <div className="muted">Số điện thoại</div>
              <strong>Chỉ hiện khi đã hẹn gặp</strong>
            </div>
          </div>

          <p className="muted" style={{ margin: 0, fontSize: '0.8rem' }}>
            Email, MSSV và số điện thoại là thông tin riêng tư. Người khác chỉ xem được thông tin
            công khai trong hồ sơ.
          </p>

          <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '0.75rem' }}>
            {savedNotice && <span className="badge badge-green">{savedNotice}</span>}
            <button
              type="button"
              className="btn btn-blue"
              onClick={() => setSavedNotice('Đã lưu thay đổi!')}
            >
              Lưu thay đổi
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: Thời gian rảnh (Figma 254:407 + 1458:3307) */}
      {activeTab === 'availability' && (
        <div className="form-grid">
          <div className="card form-grid">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Thời gian có thể giao nhận sách</h2>
                <p className="muted" style={{ margin: '0.2rem 0 0', fontSize: '0.82rem' }}>
                  {previewPublic
                    ? 'Chế độ người xem (BR-11): Chỉ hiển thị các khung giờ rảnh màu xanh; lịch học cá nhân đã được ẩn hoàn toàn.'
                    : 'Xem khung giờ có thể giao nhận sách. Kéo dọc trên ô trống để tạo khối giờ rảnh mới, bấm × để xóa.'}
                </p>
              </div>
              <span className="badge badge-blue">Học kỳ 1 · 2026–2027</span>
            </div>

            {/* Sync Timetable Bar (Figma 1662:5589) */}
            <div className="sync-schedule-bar">
              <div>
                <strong style={{ fontSize: '0.9rem' }}>Đồng bộ với lịch học</strong>
                <div className="muted" style={{ fontSize: '0.8rem' }}>
                  Dùng chung lịch giao nhận với bài đăng bán và nhu cầu mua.
                </div>
              </div>
              <button
                type="button"
                className="btn btn-outline-blue"
                onClick={() => setIsEditingSchedule((prev) => !prev)}
              >
                {isEditingSchedule ? 'Đang chỉnh sửa lịch' : 'Chỉnh sửa lịch'}
              </button>
            </div>

            {/* Merged-Block Weekly Calendar 07:00 - 19:00 */}
            <div
              className="cal-wrap schedule-draggable"
              onMouseUp={finishDragRange}
              onMouseLeave={finishDragRange}
            >
              <div className="cal-header">
                <div className="cal-time-col" />
                {DAYS.map((day) => (
                  <div key={day} className="cal-day-head">
                    {day}
                  </div>
                ))}
              </div>

              <div className="cal-body">
                <div className="cal-time-axis">
                  {HOUR_MARKS.map((h) => (
                    <div key={h} className="cal-time-label">
                      {`${String(h).padStart(2, '0')}:00`}
                    </div>
                  ))}
                </div>

                <div className="cal-days-grid">
                  {DAYS.map((day, dayIdx) => {
                    const dayPrivate = previewPublic
                      ? []
                      : PRIVATE_CLASS_BLOCKS.filter((b) => b.day === dayIdx);
                    const dayFree = freeBlocks.filter((b) => b.day === dayIdx);
                    const activeDrag = dragRange && dragRange.day === dayIdx ? dragRange : null;

                    return (
                      <div
                        key={day}
                        className="cal-day-col"
                        style={{ height: (END_HOUR - START_HOUR) * ROW_HEIGHT }}
                        onMouseDown={(e) => handleColMouseDown(dayIdx, e)}
                        onMouseMove={(e) => handleColMouseMove(dayIdx, e)}
                      >
                        {HOUR_MARKS.slice(0, -1).map((h) => (
                          <div key={h} className="cal-hour-cell" style={{ height: ROW_HEIGHT }} />
                        ))}

                        {/* Private Class Merged Blocks (Gray) */}
                        {dayPrivate.map((block) => (
                          <div
                            key={block.id}
                            className="cal-block cal-block-private"
                            style={{
                              top: (block.start - START_HOUR) * ROW_HEIGHT + 2,
                              height: (block.end - block.start) * ROW_HEIGHT - 4,
                            }}
                          >
                            <strong>{block.title}</strong>
                            <span>{block.timeLabel}</span>
                          </div>
                        ))}

                        {/* Free Public Merged Blocks (Blue) */}
                        {dayFree.map((block) => (
                          <div
                            key={block.id}
                            className="cal-block cal-block-free"
                            style={{
                              top: (block.start - START_HOUR) * ROW_HEIGHT + 2,
                              height: (block.end - block.start) * ROW_HEIGHT - 4,
                            }}
                          >
                            <span>
                              {formatHour(block.start)}–{formatHour(block.end)}
                            </span>
                            {!previewPublic && isEditingSchedule && (
                              <button
                                type="button"
                                className="cal-block-del"
                                aria-label="Xóa khung giờ rảnh"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  removeFreeBlock(block.id);
                                }}
                              >
                                ×
                              </button>
                            )}
                          </div>
                        ))}

                        {/* Live Drag Preview Block */}
                        {activeDrag && (
                          <div
                            className="cal-block cal-block-dragging"
                            style={{
                              top: (Math.min(activeDrag.anchor, activeDrag.current) - START_HOUR) * ROW_HEIGHT + 2,
                              height: Math.max(
                                18,
                                Math.abs(activeDrag.current - activeDrag.anchor) * ROW_HEIGHT - 4
                              ),
                            }}
                          >
                            <span>
                              {formatHour(Math.min(activeDrag.anchor, activeDrag.current))}–
                              {formatHour(Math.max(activeDrag.anchor, activeDrag.current))}
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
              <span className="muted" style={{ fontSize: '0.8rem' }}>
                Xanh: có thể giao nhận · Xám: có lịch học · Trắng: chưa chọn
              </span>
              <button
                type="button"
                className="btn btn-outline-blue"
                onClick={() => setPreviewPublic((prev) => !prev)}
              >
                {previewPublic ? 'Quay lại chỉnh sửa' : 'Xem trước'}
              </button>
            </div>
          </div>

          {/* Điểm hẹn ưu tiên + Khung giờ khác (Figma 254:407) */}
          <div className="card form-grid">
            <div>
              <h3 style={{ margin: 0, fontSize: '1.05rem' }}>Điểm hẹn ưu tiên</h3>
              <p className="muted" style={{ margin: '0.2rem 0 0', fontSize: '0.8rem' }}>
                Chọn những nơi bạn hay đi qua để hẹn giao nhận sách. Có thể chọn nhiều điểm.
              </p>
            </div>
            <div className="option-pills">
              {MEETUP_LOCATIONS.map((loc) => {
                const active = selectedLocations.includes(loc);
                return (
                  <button
                    key={loc}
                    type="button"
                    className={`option-pill${active ? ' active' : ''}`}
                    onClick={() => toggleLocation(loc)}
                  >
                    {active ? `✓ ${loc}` : loc}
                  </button>
                );
              })}
            </div>

            <hr style={{ border: 'none', borderTop: '1px solid var(--border-subtle)', width: '100%' }} />

            <div>
              <strong style={{ fontSize: '0.9rem' }}>Khung giờ khác</strong>
              <p className="muted" style={{ margin: '0.2rem 0 0', fontSize: '0.8rem' }}>
                Thêm các khung giờ khác bạn tiện giao nhận.
              </p>
            </div>

            <div className="form-grid" style={{ gap: '0.55rem' }}>
              {extraSlots.map((slot) => (
                <div key={slot.id} className="extra-slot-row">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <span className="badge badge-blue">{slot.day}</span>
                    <span style={{ fontSize: '0.86rem', fontWeight: 600 }}>
                      {slot.time} · {slot.location}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.82rem' }}>
                    <button
                      type="button"
                      className="notif-link-btn"
                      onClick={() => setExtraSlots((prev) => prev.filter((s) => s.id !== slot.id))}
                    >
                      Xóa
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <button type="button" className="btn btn-outline-blue" onClick={addExtraSlot}>
                + Thêm khung giờ khác
              </button>
            </div>
          </div>

          {/* Tùy chọn hẹn gặp (Figma 254:407) */}
          <div className="card form-grid">
            <h3 style={{ margin: 0, fontSize: '1.05rem' }}>Tùy chọn hẹn gặp</h3>
            <label className="checkbox-item" style={{ alignItems: 'flex-start' }}>
              <input
                type="checkbox"
                checked={options.autoApply}
                onChange={(e) => setOptions((p) => ({ ...p, autoApply: e.target.checked }))}
              />
              <div>
                <strong>Tự áp dụng lịch này cho mọi bài đăng mới</strong>
                <div className="muted" style={{ fontSize: '0.78rem' }}>
                  Không cần chọn lại &ldquo;Lịch có mặt ở trường&rdquo; mỗi lần đăng bài.
                </div>
              </div>
            </label>
            <label className="checkbox-item" style={{ alignItems: 'flex-start' }}>
              <input
                type="checkbox"
                checked={options.allowBuyerPropose}
                onChange={(e) => setOptions((p) => ({ ...p, allowBuyerPropose: e.target.checked }))}
              />
              <div>
                <strong>Cho người mua đề xuất giờ hẹn trong khung rảnh</strong>
                <div className="muted" style={{ fontSize: '0.78rem' }}>
                  Người mua chọn một khung giờ trùng với bạn, bạn chỉ cần bấm xác nhận.
                </div>
              </div>
            </label>
            <label className="checkbox-item" style={{ alignItems: 'flex-start' }}>
              <input
                type="checkbox"
                checked={options.hideExamWeek}
                onChange={(e) => setOptions((p) => ({ ...p, hideExamWeek: e.target.checked }))}
              />
              <div>
                <strong>Tạm ẩn lịch trong tuần thi</strong>
                <div className="muted" style={{ fontSize: '0.78rem' }}>
                  Bài đăng vẫn hiện nhưng không nhận lịch hẹn mới.
                </div>
              </div>
            </label>
            <label className="checkbox-item" style={{ alignItems: 'flex-start' }}>
              <input
                type="checkbox"
                checked={options.remindNewTerm}
                onChange={(e) => setOptions((p) => ({ ...p, remindNewTerm: e.target.checked }))}
              />
              <div>
                <strong>Nhắc tôi cập nhật lịch khi bắt đầu học kỳ mới</strong>
              </div>
            </label>
          </div>

          {/* Bottom Save Footer */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
            <span className="muted" style={{ fontSize: '0.8rem' }}>
              {scheduleSaved ? 'Cập nhật gần nhất: 17/11/2026 · Đã lưu' : 'Có thay đổi chưa lưu'}
            </span>
            <div style={{ display: 'flex', gap: '0.65rem' }}>
              <button
                type="button"
                className="btn btn-outline-blue"
                onClick={() => {
                  setFreeBlocks(INITIAL_FREE_BLOCKS);
                  setExtraSlots(INITIAL_EXTRA_SLOTS);
                  setScheduleSaved(true);
                }}
              >
                Hủy thay đổi
              </button>
              <button
                type="button"
                className="btn btn-blue"
                onClick={() => setScheduleSaved(true)}
              >
                Lưu thay đổi
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Đơn giao dịch (Figma 1041:7311) */}
      {activeTab === 'orders' && (
        <div className="card form-grid">
          <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Đơn giao dịch</h2>

          <div className="pill-filters" style={{ marginBottom: 0 }}>
            {[
              { key: 'ALL', label: 'Tất cả' },
              { key: 'BUY', label: 'Đơn mua' },
              { key: 'SELL', label: 'Đơn bán' },
            ].map((f) => (
              <button
                key={f.key}
                type="button"
                className={`pill-btn${orderRole === f.key ? ' active' : ''}`}
                onClick={() => setOrderRole(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="pill-filters" style={{ marginBottom: '0.5rem' }}>
            {[
              { key: 'ALL', label: 'Tất cả' },
              { key: 'PENDING', label: 'Chờ xác nhận' },
              { key: 'IN_PROGRESS', label: 'Đang giao dịch' },
              { key: 'COMPLETED', label: 'Hoàn tất' },
            ].map((f) => (
              <button
                key={f.key}
                type="button"
                className={`pill-btn${orderStatus === f.key ? ' active' : ''}`}
                onClick={() => setOrderStatus(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid-cards">
            {filteredOrders.map((ord) => (
              <article key={ord.id} className="product-card">
                <div className="product-thumb" style={{ padding: 0 }}>
                  <img
                    src={ord.img}
                    alt={ord.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <span
                    className={`badge badge-pill thumb-badge-tl ${
                      ord.status === 'IN_PROGRESS'
                        ? 'badge-orange'
                        : ord.status === 'PENDING'
                          ? 'badge-green'
                          : ''
                    }`}
                  >
                    {ord.statusLabel}
                  </span>
                </div>
                <div className="badge-row">
                  <span className="badge badge-blue">{ord.course}</span>
                  <span className="product-meta-line">Sách giáo trình</span>
                </div>
                <strong className="product-title">{ord.title}</strong>
                <div className="product-footer-row">
                  <span className="product-meta-line">Gáy nguyên vẹn</span>
                  <span className="price-text">{ord.price.toLocaleString('vi-VN')} đ</span>
                </div>
                <Link to="/messages" className="btn btn-outline-blue" style={{ width: '100%' }}>
                  Nhắn tin
                </Link>
                <div className="badge-row" style={{ marginTop: '0.2rem' }}>
                  <span className={`badge ${ord.role === 'BUY' ? 'badge-blue' : 'badge-orange'}`}>
                    {ord.role === 'BUY' ? 'Mua' : 'Bán'}
                  </span>
                  <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>{ord.partner}</span>
                </div>
                <p className="muted" style={{ margin: 0, fontSize: '0.76rem' }}>
                  {ord.note}
                </p>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: Đánh giá (Figma 1445:3282) */}
      {activeTab === 'reviews' && (
        <div className="card form-grid">
          <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Đánh giá về tôi</h2>

          <div className="rating-summary-box">
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--color-dark-bg)' }}>
                4,9
              </div>
              <div style={{ color: '#f59e0b' }}>★★★★★</div>
              <div className="muted" style={{ fontSize: '0.78rem' }}>
                15 đánh giá
              </div>
            </div>

            <div className="form-grid" style={{ gap: '0.35rem' }}>
              {[
                { star: 5, count: 13, pct: 87 },
                { star: 4, count: 2, pct: 13 },
                { star: 3, count: 0, pct: 0 },
                { star: 2, count: 0, pct: 0 },
                { star: 1, count: 0, pct: 0 },
              ].map((row) => (
                <div className="rating-bar-row" key={row.star}>
                  <span>{row.star} ★</span>
                  <div className="rating-bar-track">
                    <div className="rating-bar-fill" style={{ width: `${row.pct}%` }} />
                  </div>
                  <span>{row.count}</span>
                </div>
              ))}
            </div>

            <div className="badge-row">
              <span className="badge badge-blue">Đúng mô tả (12)</span>
              <span className="badge badge-blue">Hẹn đúng giờ (10)</span>
              <span className="badge badge-blue">Giá hợp lý (8)</span>
            </div>
          </div>

          {REVIEWS_RECEIVED.map((rev) => (
            <div className="qa-item" key={rev.id}>
              <span className="avatar-circle" style={{ width: 34, height: 34, fontSize: '0.76rem' }}>
                {rev.initials}
              </span>
              <div>
                <strong>{rev.name}</strong>{' '}
                <span className="muted" style={{ fontSize: '0.78rem' }}>
                  {rev.meta}
                </span>
                <div style={{ color: '#f59e0b', fontSize: '0.82rem' }}>★★★★★</div>
                <p style={{ margin: '0.2rem 0 0.35rem', fontSize: '0.88rem' }}>{rev.comment}</p>
                <span className="badge">{rev.book}</span>
              </div>
            </div>
          ))}

          <h3 style={{ margin: '0.5rem 0 0', fontSize: '1.05rem' }}>Tôi đã đánh giá</h3>
          {REVIEWS_GIVEN.map((rev) => (
            <div className="qa-item" key={rev.id}>
              <span className="avatar-circle" style={{ width: 34, height: 34, fontSize: '0.76rem' }}>
                {rev.initials}
              </span>
              <div>
                <strong>{rev.name}</strong>{' '}
                <span className="muted" style={{ fontSize: '0.78rem' }}>
                  {rev.meta}
                </span>
                <div style={{ color: '#f59e0b', fontSize: '0.82rem' }}>★★★★★</div>
                <p style={{ margin: '0.2rem 0 0.35rem', fontSize: '0.88rem' }}>{rev.comment}</p>
                <span className="badge">{rev.book}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
