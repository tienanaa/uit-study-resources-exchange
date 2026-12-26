import { useState } from 'react';

const DAYS = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];

export default function Profile() {
  const [previewPublic, setPreviewPublic] = useState(false);

  return (
    <section className="form-grid">
      <h1 style={{ margin: 0 }}>Hồ sơ &amp; Lịch rảnh giao nhận</h1>
      <div className="card form-grid">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          <strong>Thiết lập khung giờ rảnh giữa các tiết học (BR-11)</strong>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setPreviewPublic((prev) => !prev)}
          >
            {previewPublic ? 'Quay lại chế độ chỉnh sửa' : 'Xem trước người mua sẽ thấy'}
          </button>
        </div>

        <p className="muted" style={{ margin: 0 }}>
          {previewPublic
            ? 'Chế độ công khai: Chỉ hiển thị các khung giờ rảnh màu xanh và điểm hẹn ưu tiên (Sảnh tòa C, Thư viện UIT). Lịch học cá nhân được ẩn hoàn toàn.'
            : 'Các tiết học cá nhân (PRIVATE_CLASS) chỉ hiển thị nội bộ cho bạn và không bao giờ trả ra API công khai.'}
        </p>

        <div className="badge-row">
          {DAYS.map((day) => (
            <span key={day} className="badge badge-green">
              {day}: 09:30 – 10:00 (Rảnh)
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
