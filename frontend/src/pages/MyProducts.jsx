import Composer from '../components/Composer';

export default function MyProducts() {
  return (
    <section className="form-grid">
      <h1 style={{ margin: 0 }}>Quầy của tôi</h1>
      <p className="muted" style={{ margin: 0 }}>
        Quản lý học liệu đang bán, đăng bài mới bằng Template động và theo dõi lịch sử giao dịch.
      </p>
      <Composer />
    </section>
  );
}
