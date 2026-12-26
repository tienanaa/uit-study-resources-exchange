export default function Messages() {
  return (
    <section className="form-grid">
      <h1 style={{ margin: 0 }}>Tin nhắn &amp; Hẹn gặp tại trường</h1>
      <div className="card form-grid">
        <div className="badge-row">
          <span className="badge badge-blue">Mới</span>
          <span className="badge badge-amber">Chờ xác nhận</span>
          <span className="badge badge-green">Đang giao dịch (Khóa bài đăng)</span>
          <span className="badge">Hoàn tất / Đã hủy</span>
        </div>
        <p className="muted" style={{ margin: 0 }}>
          Khung chat 1-1 gắn thẻ sản phẩm hỗ trợ vòng đời giao dịch 4 giai đoạn và khóa chống xung
          đột 1 người bán – N người mua (BR-09) qua Supabase Realtime &amp; PostgreSQL RPC.
        </p>
      </div>
    </section>
  );
}
