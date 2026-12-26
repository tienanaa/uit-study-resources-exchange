import { useState } from 'react';
import { createListing } from '../services/api';

const TEMPLATES = {
  BOOK: {
    label: 'Sách & Giáo trình',
    fields: [
      { key: 'newness', label: 'Độ mới', options: ['100%', '90-99%', '70-89%', 'Dưới 70%'] },
      { key: 'notes', label: 'Mức ghi chú', options: ['Không ghi chú', 'Ít đánh dấu', 'Nhiều ghi chú'] },
      { key: 'spine', label: 'Tình trạng gáy sách', options: ['Nguyên vẹn', 'Hơi lỏng', 'Bung gáy'] },
    ],
  },
  PRINTED_DOC: {
    label: 'Tài liệu in & Ôn thi',
    fields: [
      { key: 'printQuality', label: 'Chất lượng bản in', options: ['Rõ nét', 'Hơi mờ'] },
      { key: 'color', label: 'Màu sắc', options: ['In trắng đen', 'In màu'] },
      { key: 'paper', label: 'Tình trạng giấy', options: ['Nguyên vẹn', 'Rách nhẹ', 'Cong mép'] },
    ],
  },
  DEVICE: {
    label: 'Dụng cụ & Thiết bị học tập',
    fields: [
      { key: 'newness', label: 'Độ mới ngoại hình', options: ['100%', '90-99%', '70-89%', 'Dưới 70%'] },
      { key: 'functionality', label: 'Tình trạng hoạt động', options: ['Bình thường', 'Lỗi nhẹ'] },
      { key: 'accessories', label: 'Phụ kiện', options: ['Đầy đủ', 'Thiếu'] },
    ],
  },
};

export default function Composer({ onCreated }) {
  const [listingType, setListingType] = useState('SELL');
  const [templateType, setTemplateType] = useState('BOOK');
  const [courseCode, setCourseCode] = useState('SS007');
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('40000');
  const [conditionAttributes, setConditionAttributes] = useState({});
  const [statusMessage, setStatusMessage] = useState('');

  const activeTemplate = TEMPLATES[templateType];

  async function handleSubmit(event) {
    event.preventDefault();
    setStatusMessage('Đang gửi bài đăng...');
    try {
      const created = await createListing({
        sellerId: '00000000-0000-0000-0000-000000000000',
        courseCode,
        title,
        listingType,
        price: listingType === 'FREE' ? 0 : Number(price),
        conditionAttributes,
      });
      setStatusMessage('Đăng bài thành công!');
      setTitle('');
      if (onCreated) onCreated(created);
    } catch (err) {
      setStatusMessage(err.message);
    }
  }

  return (
    <form className="card form-grid" onSubmit={handleSubmit}>
      <h2 style={{ margin: 0 }}>Đăng bán / Trao đổi học liệu (Template động)</h2>

      <div className="form-field">
        <label htmlFor="listing-type">Hình thức đăng</label>
        <select
          id="listing-type"
          className="select"
          value={listingType}
          onChange={(e) => {
            const next = e.target.value;
            setListingType(next);
            if (next === 'FREE') setPrice('0');
          }}
        >
          <option value="SELL">Bán lẻ</option>
          <option value="COMBO">Combo nhiều tài liệu</option>
          <option value="FREE">Free / Tặng</option>
          <option value="EXCHANGE">Đổi sách 2 chiều</option>
        </select>
      </div>

      <div className="form-field">
        <label htmlFor="template-type">Danh mục cha (BR-02)</label>
        <select
          id="template-type"
          className="select"
          value={templateType}
          onChange={(e) => {
            setTemplateType(e.target.value);
            setConditionAttributes({});
          }}
        >
          {Object.entries(TEMPLATES).map(([key, cfg]) => (
            <option key={key} value={key}>
              {cfg.label}
            </option>
          ))}
        </select>
      </div>

      <div className="form-field">
        <label htmlFor="course-code">Mã môn học UIT</label>
        <input
          id="course-code"
          className="input"
          value={courseCode}
          onChange={(e) => setCourseCode(e.target.value.toUpperCase())}
          placeholder="VD: SS007, IT003, MA003"
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="listing-title">Tiêu đề bài đăng</label>
        <input
          id="listing-title"
          className="input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="VD: Giáo trình Triết học Mác - Lênin kèm đề cương"
          required
        />
      </div>

      {activeTemplate.fields.map((field) => (
        <div className="form-field" key={field.key}>
          <label htmlFor={`attr-${field.key}`}>{field.label}</label>
          <select
            id={`attr-${field.key}`}
            className="select"
            value={conditionAttributes[field.key] || field.options[0]}
            onChange={(e) =>
              setConditionAttributes((prev) => ({ ...prev, [field.key]: e.target.value }))
            }
          >
            {field.options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      ))}

      <div className="form-field">
        <label htmlFor="listing-price">Giá bán (VNĐ)</label>
        <input
          id="listing-price"
          type="number"
          min="0"
          className="input"
          value={listingType === 'FREE' ? '0' : price}
          disabled={listingType === 'FREE'}
          onChange={(e) => setPrice(e.target.value)}
        />
        {listingType === 'FREE' && (
          <span className="muted">BR-04: Bài Free / Tặng tự động khóa giá về 0 đ.</span>
        )}
      </div>

      <button type="submit" className="btn btn-primary">
        Đăng bài lên Studex UIT
      </button>

      {statusMessage && <p className="muted" style={{ margin: 0 }}>{statusMessage}</p>}
    </form>
  );
}
