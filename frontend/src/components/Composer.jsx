import { useState } from 'react';
import ProductCard from './ProductCard';
import { ScheduleModal } from './ScheduleBoard';
import { formatBlocksSummary, loadMySchedule, saveMySchedule } from './scheduleUtils';
import { createListing } from '../services/api';

const LISTING_TYPES = [
  { key: 'SELL', label: 'Bán lẻ' },
  { key: 'COMBO', label: 'Combo' },
  { key: 'FREE', label: 'Free' },
  { key: 'EXCHANGE', label: 'Đổi sách' },
];

const PARENT_CATEGORIES = [
  {
    key: 'BOOK',
    label: 'Sách & Giáo trình',
    children: ['Sách giáo trình', 'Sách tham khảo', 'Sách ngoại ngữ'],
    fields: [
      { key: 'newness', label: 'Độ mới', options: ['100%', '90–99%', '70–89%', 'Dưới 70%'] },
      { key: 'notes', label: 'Ghi chú, highlight trong sách', options: ['Không có', 'Ít', 'Nhiều'] },
      { key: 'spine', label: 'Gáy sách', options: ['Nguyên vẹn', 'Hơi cong', 'Bung gáy'] },
    ],
  },
  {
    key: 'PRINTED_DOC',
    label: 'Tài liệu in & Ôn thi',
    children: ['Đề thi & Đề cương', 'Slide & Bài giảng', 'Tài liệu khác'],
    fields: [
      { key: 'printQuality', label: 'Chất lượng bản in', options: ['Rõ nét', 'Hơi mờ'] },
      { key: 'color', label: 'Màu sắc', options: ['In trắng đen', 'In màu'] },
      { key: 'paper', label: 'Tình trạng giấy', options: ['Nguyên vẹn', 'Rách nhẹ', 'Cong mép'] },
    ],
  },
  {
    key: 'DEVICE',
    label: 'Dụng cụ & Thiết bị học tập',
    children: ['Máy tính cầm tay', 'Chuột', 'Khác'],
    fields: [
      { key: 'newness', label: 'Độ mới ngoại hình', options: ['100%', '90–99%', '70–89%', 'Dưới 70%'] },
      { key: 'functionality', label: 'Tình trạng hoạt động', options: ['Bình thường', 'Lỗi nhẹ'] },
      { key: 'accessories', label: 'Phụ kiện', options: ['Đầy đủ', 'Thiếu'] },
    ],
  },
];

const MEETUP_POINTS = ['Cổng A', 'Cổng B', 'Căn tin', 'Thư viện'];
const QUICK_NOTES = ['Sách đủ trang', 'Kèm tài liệu photo', 'Không rách, không ố'];
const SUGGESTED_PRICES = [26000, 33000, 40000];

export default function Composer({ onCreated, onCancel }) {
  const [listingType, setListingType] = useState('SELL');
  const [templateKey, setTemplateKey] = useState('BOOK');
  const [childCategory, setChildCategory] = useState('Sách giáo trình');
  const [courseCode, setCourseCode] = useState('SS008');
  const [title, setTitle] = useState('Môn Kinh tế chính trị Mác–Lênin');
  const [edition, setEdition] = useState('');
  const [price, setPrice] = useState('22000');
  const [showPriceBasis, setShowPriceBasis] = useState(false);
  const [conditionAttributes, setConditionAttributes] = useState({
    newness: '90–99%',
    notes: 'Ít',
    spine: 'Nguyên vẹn',
  });
  const [meetupPoint, setMeetupPoint] = useState('Cổng A');
  const [extraNote, setExtraNote] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [schedule, setSchedule] = useState(() => loadMySchedule());
  const [showScheduleModal, setShowScheduleModal] = useState(false);

  const activeCategory = PARENT_CATEGORIES.find((c) => c.key === templateKey) || PARENT_CATEGORIES[0];

  const previewItem = {
    id: 'preview',
    course_code: courseCode || 'UIT',
    category_name: childCategory,
    title: title || 'Tên sách hoặc tài liệu',
    listing_type: listingType,
    price: listingType === 'FREE' ? 0 : Number(price) || 0,
    status: 'AVAILABLE',
    condition_attributes: {
      newness: conditionAttributes.newness ? `Mới ${conditionAttributes.newness}` : undefined,
      notes: conditionAttributes.notes ? `${conditionAttributes.notes} highlight` : undefined,
      spine: conditionAttributes.spine ? `Gáy ${conditionAttributes.spine.toLowerCase()}` : undefined,
    },
  };

  async function handleSubmit(event) {
    event.preventDefault();
    const payload = {
      sellerId: '00000000-0000-0000-0000-000000000000',
      courseCode,
      title,
      listingType,
      price: listingType === 'FREE' ? 0 : Number(price) || 0,
      conditionAttributes: { ...conditionAttributes, edition },
      description: extraNote,
    };

    try {
      const created = await createListing(payload);
      setStatusMessage('Đăng bài thành công!');
      if (onCreated) onCreated(created);
    } catch {
      setStatusMessage('Đã lưu bài đăng (chế độ xem trước cục bộ).');
      if (onCreated) {
        onCreated({
          ...previewItem,
          id: `local-${Date.now()}`,
        });
      }
    }
  }

  return (
    <div className="two-col-form">
      <form className="form-grid" onSubmit={handleSubmit}>
        {/* Step 1 */}
        <div className="card form-grid">
          <h3 className="step-heading">
            <span className="step-num-pill">1</span> Sách hoặc tài liệu cần bán
          </h3>

          <div className="form-field">
            <label>Hình thức</label>
            <div className="option-pills">
              {LISTING_TYPES.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  className={`option-pill${listingType === t.key ? ' active' : ''}`}
                  onClick={() => {
                    setListingType(t.key);
                    if (t.key === 'FREE') setPrice('0');
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <span className="muted" style={{ fontSize: '0.78rem' }}>
              Chọn &ldquo;Combo&rdquo; nếu bán nhiều sách/tài liệu cùng lúc, &ldquo;Free&rdquo; nếu muốn tặng (giá 0đ), &ldquo;Đổi sách&rdquo; nếu muốn đổi lấy cuốn khác.
            </span>
          </div>

          <div className="form-field">
            <label htmlFor="course-code">
              Môn học (tên hoặc mã môn) <span className="required-star">*</span>
            </label>
            <input
              id="course-code"
              className="input"
              value={courseCode}
              onChange={(e) => setCourseCode(e.target.value.toUpperCase())}
              placeholder="VD: SS008, IT003, MA003"
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '0.75rem' }}>
            <div className="form-field">
              <label htmlFor="listing-title">Tên sách hoặc tài liệu</label>
              <input
                id="listing-title"
                className="input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="listing-edition">Phiên bản (tùy chọn)</label>
              <input
                id="listing-edition"
                className="input"
                placeholder="Ví dụ: bản 2024"
                value={edition}
                onChange={(e) => setEdition(e.target.value)}
              />
            </div>
          </div>

          <div className="form-field">
            <label>Danh mục (BR-02)</label>
            <div className="option-pills">
              {PARENT_CATEGORIES.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  className={`option-pill${templateKey === cat.key ? ' active' : ''}`}
                  onClick={() => {
                    setTemplateKey(cat.key);
                    setChildCategory(cat.children[0]);
                    setConditionAttributes({});
                  }}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            <div className="option-pills" style={{ marginTop: '0.35rem' }}>
              {activeCategory.children.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  className={`option-pill${childCategory === sub ? ' active' : ''}`}
                  onClick={() => setChildCategory(sub)}
                >
                  {sub}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Step 2 */}
        <div className="card form-grid">
          <h3 className="step-heading">
            <span className="step-num-pill">2</span> Tình trạng
          </h3>

          {activeCategory.fields.map((field) => (
            <div className="form-field" key={field.key}>
              <label>{field.label}</label>
              <div className="option-pills">
                {field.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className={`option-pill${conditionAttributes[field.key] === opt ? ' active' : ''}`}
                    onClick={() =>
                      setConditionAttributes((prev) => ({ ...prev, [field.key]: opt }))
                    }
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Step 3 */}
        <div className="card form-grid">
          <h3 className="step-heading">
            <span className="step-num-pill">3</span> Giá và ảnh
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '1rem' }}>
            <div className="form-grid" style={{ gap: '0.65rem' }}>
              <div className="form-field">
                <label htmlFor="listing-price">Giá (đồng, nhập 0 nếu tặng)</label>
                <input
                  id="listing-price"
                  type="number"
                  min="0"
                  className="input"
                  value={listingType === 'FREE' ? '0' : price}
                  disabled={listingType === 'FREE'}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>
              {listingType !== 'FREE' && (
                <div>
                  <div className="muted" style={{ fontSize: '0.78rem', marginBottom: '0.35rem' }}>
                    ✦ Gợi ý giá từ Studex (BR-08)
                  </div>
                  <div className="option-pills">
                    {SUGGESTED_PRICES.map((p) => (
                      <button
                        key={p}
                        type="button"
                        className="chip-btn"
                        onClick={() => setPrice(String(p))}
                      >
                        {p.toLocaleString('vi-VN')} đ
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowPriceBasis((prev) => !prev)}
                    style={{
                      marginTop: '0.45rem',
                      background: 'none',
                      border: 'none',
                      color: 'var(--color-blue)',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      padding: 0,
                    }}
                  >
                    ⓘ Xem cơ sở gợi ý giá
                  </button>
                  {showPriceBasis && (
                    <div className="chat-modal-backdrop" onClick={() => setShowPriceBasis(false)}>
                      <div className="price-basis-outer" onClick={(e) => e.stopPropagation()}>
                        <div className="price-basis-card">
                          <div className="price-basis-head">
                            <div>
                              <div className="price-basis-eyebrow">✦ Gợi ý giá từ Studex</div>
                              <h3 className="price-basis-title">Studex gợi ý giá như thế nào?</h3>
                            </div>
                            <button
                              type="button"
                              className="price-basis-close"
                              onClick={() => setShowPriceBasis(false)}
                              aria-label="Đóng"
                            >
                              ✕
                            </button>
                          </div>

                          <div className="price-basis-body">
                            <p style={{ margin: 0, fontSize: '0.88rem', color: '#334155' }}>
                              Studex tham khảo giá của <strong>12 giáo trình</strong> cùng môn đã bán
                              trong <strong>3 tháng gần đây</strong>. Các cuốn này có độ mới, tình
                              trạng gáy và mức độ ghi chú tương tự sách của bạn.
                            </p>

                            <div className="price-basis-course-box">
                              <strong>
                                {courseCode || 'SS008'} · {title || 'Kinh tế chính trị Mác – Lênin'}
                              </strong>
                              <div className="muted" style={{ fontSize: '0.82rem', marginTop: '0.2rem' }}>
                                Mới {conditionAttributes.newness || '90–99%'} ·{' '}
                                {conditionAttributes.notes || 'Ít'} ghi chú · Gáy{' '}
                                {(conditionAttributes.spine || 'Nguyên vẹn').toLowerCase()}
                              </div>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <strong style={{ fontSize: '0.94rem' }}>Giá bán tham khảo</strong>
                              <span className="muted" style={{ fontSize: '0.78rem' }}>
                                Dữ liệu minh họa
                              </span>
                            </div>

                            <div className="price-basis-tiles">
                              {[
                                { label: 'Thấp nhất', value: 26000, featured: false },
                                { label: 'Trung vị', value: 33000, featured: true },
                                { label: 'Cao nhất', value: 40000, featured: false },
                              ].map((tier) => (
                                <button
                                  key={tier.label}
                                  type="button"
                                  className={`price-tier-tile${tier.featured ? ' featured' : ''}`}
                                  onClick={() => {
                                    setPrice(String(tier.value));
                                    setShowPriceBasis(false);
                                  }}
                                >
                                  <span>{tier.label}</span>
                                  <strong>{tier.value.toLocaleString('vi-VN')} đ</strong>
                                </button>
                              ))}
                            </div>

                            <p className="muted" style={{ margin: 0, fontSize: '0.82rem' }}>
                              33.000 đ là mức ở giữa khi xếp giá từ thấp đến cao. Bạn có thể chọn
                              một trong ba mức hoặc nhập giá riêng.
                            </p>

                            <button
                              type="button"
                              className="btn btn-blue"
                              style={{ width: '100%', minHeight: 44 }}
                              onClick={() => setShowPriceBasis(false)}
                            >
                              Đã hiểu
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="form-grid" style={{ gap: '0.65rem' }}>
              <div className="upload-dropzone">+ Thêm ảnh bìa (tối đa 1)</div>
              <div className="upload-dropzone">+ Thêm ảnh (gáy, vài trang ruột — tối đa 5)</div>
            </div>
          </div>
        </div>

        {/* Step 4 */}
        <div className="card form-grid">
          <h3 className="step-heading">
            <span className="step-num-pill">4</span> Lịch có mặt ở trường <span className="muted">(tùy chọn)</span>
          </h3>
          <div>
            <button
              type="button"
              className="btn btn-outline-blue"
              style={{ marginBottom: '0.5rem' }}
              onClick={() => setShowScheduleModal(true)}
            >
              Xem và chỉnh sửa lịch
            </button>
            <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--color-blue)' }}>
              {formatBlocksSummary(schedule.freeBlocks)}
            </div>
          </div>
          <div className="form-field">
            <label>Điểm hẹn</label>
            <div className="option-pills">
              {MEETUP_POINTS.map((pt) => (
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

        {showScheduleModal && (
          <ScheduleModal
            title="Chọn lịch có mặt ở trường"
            subtitle="Đồng bộ lịch học và kéo chọn các khung giờ rảnh để người mua hẹn nhận sách."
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

        {/* Step 5 */}
        <div className="card form-grid">
          <h3 className="step-heading">
            <span className="step-num-pill">5</span> Thêm thông tin khác <span className="muted">(tùy chọn)</span>
          </h3>
          <div className="form-field">
            <label htmlFor="extra-note">Ghi chú thêm</label>
            <textarea
              id="extra-note"
              rows={3}
              className="textarea"
              placeholder="Ví dụ: có tô vàng chương 2, mất trang bìa sau..."
              value={extraNote}
              onChange={(e) => setExtraNote(e.target.value)}
            />
          </div>
          <div className="option-pills">
            {QUICK_NOTES.map((note) => (
              <button
                key={note}
                type="button"
                className="chip-btn"
                onClick={() => setExtraNote((prev) => (prev ? `${prev}, ${note}` : note))}
              >
                + {note}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          {onCancel && (
            <button type="button" className="btn btn-outline" onClick={onCancel}>
              Hủy
            </button>
          )}
          <button type="submit" className="btn btn-primary">
            Đăng bài bán
          </button>
        </div>

        {statusMessage && <p className="muted" style={{ margin: 0 }}>{statusMessage}</p>}
      </form>

      {/* Right Sticky Preview matching Figma 649:2163 */}
      <aside className="sticky-side">
        <ProductCard item={previewItem} />
        <div className="card form-grid" style={{ gap: '0.65rem' }}>
          <strong style={{ fontSize: '0.94rem' }}>Sau khi đăng</strong>
          <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.82rem' }}>
            <span className="step-num-pill">1</span>
            <span>Bài hiện ở trang chủ với trạng thái Còn sách.</span>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.82rem' }}>
            <span className="step-num-pill">2</span>
            <span>Người mua bấm Liên hệ hoặc hỏi đáp công khai.</span>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.82rem' }}>
            <span className="step-num-pill">3</span>
            <span>Khi xác nhận Hẹn gặp, bài đăng tự ẩn khỏi danh sách (BR-09).</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
