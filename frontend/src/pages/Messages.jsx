import { useState } from 'react';

const CONVERSATIONS = [
  {
    id: 'c1',
    partner: 'Minh Anh',
    initials: 'MA',
    lastMsg: 'Trưa thứ 4 ở Cổng A UIT nhé bạn!',
    bookTitle: 'Môn Kinh tế chính trị Mác–Lênin',
    price: 22000,
    img: '/images/book-ktct.png',
  },
  {
    id: 'c2',
    partner: 'Anh Thư',
    initials: 'AT',
    lastMsg: 'Sách còn không bạn ơi?',
    bookTitle: 'Combo 5 sách tiếng Nhật N5–N4',
    price: 280000,
    img: '/images/book-jp.png',
  },
  {
    id: 'c3',
    partner: 'Hải Đăng',
    initials: 'HĐ',
    lastMsg: 'Mình muốn đổi cuốn Triết học lấy KTCT.',
    bookTitle: 'Bộ câu hỏi Pháp luật đại cương',
    price: 0,
    img: '/images/book-pldc.png',
  },
];

const TX_BADGE = {
  NEW: { text: 'Mới', className: 'badge-blue' },
  PENDING: { text: 'Chờ xác nhận', className: 'badge-orange' },
  IN_PROGRESS: { text: 'Đang giao dịch', className: 'badge-green' },
  COMPLETED: { text: 'Hoàn tất', className: 'badge-green' },
  CANCELLED: { text: 'Đã hủy', className: '' },
};

export default function Messages() {
  const [activeConvId, setActiveConvId] = useState('c1');
  const [txStatus, setTxStatus] = useState('NEW');
  const [cancelReason, setCancelReason] = useState('');
  const [showCancelBox, setShowCancelBox] = useState(false);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState([
    { id: 'm1', sender: 'them', text: 'Chào bạn, cuốn Kinh tế chính trị Mác–Lênin vẫn còn nhé.' },
    { id: 'm2', sender: 'me', text: 'Mình hẹn trưa Thứ 4 lúc 11:30 ở Cổng A UIT được không bạn?' },
  ]);

  const activeConv = CONVERSATIONS.find((c) => c.id === activeConvId) || CONVERSATIONS[0];
  const badge = TX_BADGE[txStatus];

  function pushSystemMessage(text) {
    setMessages((prev) => [...prev, { id: `sys-${Date.now()}`, sender: 'system', text }]);
  }

  function handleSend(event) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((prev) => [...prev, { id: `m-${Date.now()}`, sender: 'me', text }]);
    setDraft('');
  }

  function transition(nextStatus, sysText) {
    setTxStatus(nextStatus);
    pushSystemMessage(sysText);
  }

  return (
    <section className="form-grid">
      <h1 style={{ margin: 0, color: 'var(--color-heading)' }}>Tin nhắn &amp; Hẹn gặp</h1>

      <div className="chat-shell">
        {/* Left Conversation List (Figma 1054:3007) */}
        <aside className="chat-sidebar">
          <div style={{ padding: '0.85rem', borderBottom: '1px solid var(--border-subtle)' }}>
            <input className="input" placeholder="Tìm cuộc trò chuyện..." />
          </div>
          {CONVERSATIONS.map((conv) => (
            <button
              key={conv.id}
              type="button"
              className={`chat-conv-item${conv.id === activeConvId ? ' active' : ''}`}
              onClick={() => setActiveConvId(conv.id)}
            >
              <span className="avatar-circle" style={{ width: 38, height: 38, fontSize: '0.8rem' }}>
                {conv.initials}
              </span>
              <div style={{ minWidth: 0 }}>
                <strong style={{ fontSize: '0.88rem', display: 'block' }}>{conv.partner}</strong>
                <span
                  className="muted"
                  style={{
                    fontSize: '0.78rem',
                    display: 'block',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {conv.lastMsg}
                </span>
              </div>
            </button>
          ))}
        </aside>

        {/* Right Active Chat + Pinned Transaction Card (BR-09 & BR-10) */}
        <div className="chat-main">
          <div
            style={{
              padding: '0.85rem 1rem',
              background: '#ffffff',
              borderBottom: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
            }}
          >
            <span className="avatar-circle" style={{ width: 34, height: 34, fontSize: '0.78rem' }}>
              {activeConv.initials}
            </span>
            <div>
              <strong>{activeConv.partner}</strong>
              <div className="muted" style={{ fontSize: '0.76rem' }}>
                Sinh viên UIT · Đã xác thực
              </div>
            </div>
          </div>

          {/* Pinned Transaction Card (Auto-hides on COMPLETED / CANCELLED per PRD 5.2) */}
          {txStatus !== 'COMPLETED' && txStatus !== 'CANCELLED' && (
            <div className="chat-pinned-card">
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <img
                  src={activeConv.img}
                  alt={activeConv.bookTitle}
                  style={{ width: 52, height: 52, objectFit: 'cover', borderRadius: 8 }}
                />
                <div>
                  <div className="badge-row">
                    <span className={`badge ${badge.className}`}>{badge.text}</span>
                    <strong style={{ fontSize: '0.88rem' }}>{activeConv.bookTitle}</strong>
                  </div>
                  <div className="price-text" style={{ fontSize: '0.92rem' }}>
                    {activeConv.price === 0 ? '0 đ' : `${activeConv.price.toLocaleString('vi-VN')} đ`}
                  </div>
                </div>
              </div>

              <div className="badge-row">
                {txStatus === 'NEW' && (
                  <button
                    type="button"
                    className="btn btn-blue"
                    onClick={() =>
                      transition('PENDING', 'Người mua đã gửi yêu cầu Hẹn gặp (Thứ 4 · 11:30 · Cổng A).')
                    }
                  >
                    Hẹn gặp
                  </button>
                )}

                {txStatus === 'PENDING' && (
                  <>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() =>
                        transition(
                          'IN_PROGRESS',
                          'Người bán đã Xác nhận! Bài đăng đã chuyển sang RESERVED & khóa ở các box chat khác (BR-09).'
                        )
                      }
                    >
                      Xác nhận
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => transition('NEW', 'Yêu cầu hẹn gặp đã bị hủy/từ chối.')}
                    >
                      Từ chối
                    </button>
                  </>
                )}

                {txStatus === 'IN_PROGRESS' && (
                  <>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() =>
                        transition(
                          'COMPLETED',
                          'Hai bên đã xác nhận giao nhận thành công (Hoàn tất · Bài đăng ẩn vĩnh viễn).'
                        )
                      }
                    >
                      Đã trao / Đã nhận hàng
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => setShowCancelBox(true)}
                    >
                      Hủy giao dịch
                    </button>
                  </>
                )}
              </div>

              {showCancelBox && txStatus === 'IN_PROGRESS' && (
                <div style={{ width: '100%', display: 'flex', gap: '0.5rem', marginTop: '0.4rem' }}>
                  <input
                    className="input"
                    placeholder="Bắt buộc nhập lý do hủy giao dịch..."
                    value={cancelReason}
                    onChange={(e) => setCancelReason(e.target.value)}
                  />
                  <button
                    type="button"
                    className="btn btn-blue"
                    disabled={!cancelReason.trim()}
                    onClick={() => {
                      transition(
                        'CANCELLED',
                        `Giao dịch đã hủy (Lý do: ${cancelReason.trim()}). Bài đăng đã tự mở bán lại (AVAILABLE).`
                      );
                      setShowCancelBox(false);
                      setCancelReason('');
                    }}
                  >
                    Xác nhận hủy
                  </button>
                </div>
              )}
            </div>
          )}

          <div className="chat-messages">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={
                  msg.sender === 'system'
                    ? 'chat-bubble-system'
                    : msg.sender === 'me'
                      ? 'chat-bubble chat-bubble-me'
                      : 'chat-bubble chat-bubble-them'
                }
              >
                {msg.text}
              </div>
            ))}
          </div>

          <form className="chat-composer" onSubmit={handleSend}>
            <input
              className="input"
              placeholder="Nhập tin nhắn trao đổi..."
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            <button type="submit" className="btn btn-blue">
              Gửi
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
