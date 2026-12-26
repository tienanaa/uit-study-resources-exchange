import { useState } from 'react';
import { createDemand } from '../services/api';

export default function Demands() {
  const [courseCode, setCourseCode] = useState('IT003');
  const [budgetMin, setBudgetMin] = useState('20000');
  const [budgetMax, setBudgetMax] = useState('60000');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      await createDemand({
        buyerId: '00000000-0000-0000-0000-000000000000',
        courseCode,
        budgetMin: Number(budgetMin),
        budgetMax: Number(budgetMax),
      });
      setFeedback('Đã lưu nhu cầu tìm sách! Hệ thống sẽ tự chấm điểm khớp theo 7 trọng số.');
    } catch (err) {
      setFeedback(err.message);
    }
  }

  return (
    <section className="form-grid">
      <h1 style={{ margin: 0 }}>Nhờ tìm sách &amp; Khớp đổi 2 chiều</h1>
      <p className="muted" style={{ margin: 0 }}>
        Để lại nhu cầu theo mã môn (BR-07). Studex tính % phù hợp theo 7 tiêu chí: Chi phí (30%),
        Ghi chú (20%), Độ mới (15%), Địa điểm (15%), Lịch rảnh (10%), Gáy sách (5%), Phiên bản (5%).
      </p>

      <form className="card form-grid" onSubmit={handleSubmit} style={{ maxWidth: 560 }}>
        <div className="form-field">
          <label htmlFor="demand-course">Mã môn cần tìm</label>
          <input
            id="demand-course"
            className="input"
            value={courseCode}
            onChange={(e) => setCourseCode(e.target.value.toUpperCase())}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="budget-min">Ngân sách tối thiểu (VNĐ)</label>
          <input
            id="budget-min"
            type="number"
            className="input"
            value={budgetMin}
            onChange={(e) => setBudgetMin(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="budget-max">Ngân sách tối đa (VNĐ)</label>
          <input
            id="budget-max"
            type="number"
            className="input"
            value={budgetMax}
            onChange={(e) => setBudgetMax(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Đăng nhu cầu tìm sách
        </button>
        {feedback && <p className="muted" style={{ margin: 0 }}>{feedback}</p>}
      </form>
    </section>
  );
}
