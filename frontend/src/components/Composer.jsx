import { useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';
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
                    <div className="info-box-soft" style={{ marginTop: '0.45rem', fontSize: '0.76rem' }}>
                      Tính Thấp nhất – Trung vị – Cao nhất từ giao dịch hoàn tất trong 90 ngày gần
                      nhất cùng mã môn &amp; độ mới.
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
            <Link to="/profile" className="btn btn-outline" style={{ marginBottom: '0.5rem' }}>
              Xem và chỉnh sửa lịch
            </Link>
            <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--color-blue)' }}>
              Thứ 2 · 11:30–13:00 | Thứ 6 · 17:00–18:00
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
