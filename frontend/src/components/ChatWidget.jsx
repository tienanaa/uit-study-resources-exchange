import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

const CANCEL_REASONS = [
  'Bạn không còn nhu cầu nữa.',
  'Thông tin không đúng.',
  'Khác',
];

const REVIEW_TAGS = [
  'Đáng tin cậy',
  'Giao hàng đúng hẹn',
  'Hàng đúng như mô tả',
  'Thân thiện, linh hoạt',
];

const STAR_LABELS = {
  1: 'Rất tệ',
  2: 'Chưa hài lòng',
  3: 'Bình thường',
  4: 'Hài lòng',
  5: 'Hoàn hảo!',
};

const INITIAL_CONVERSATIONS = [
  {
    id: 'conv-ma',
    role: 'BUYER', // Kịch bản MA: Mình (Anh Kỳ) là Người mua
    partner: 'Minh Anh',
    initials: 'MA',
    listingId: 'book-ktct-ma',
    bookTitle: 'Môn Kinh tế chính trị Mác–Lênin',
    price: 22000,
    img: '/images/book-ktct.png',
    txStatus: 'NEW',
    meetupScheduled: false,
    reviewed: false,
    stepStage: 0, // 0: mới -> 1: đã gửi yc -> 2: MA xác nhận -> 3: đã hẹn giờ -> 4: đã nhận hàng
    messages: [],
  },
  {
    id: 'conv-at',
    role: 'SELLER', // Kịch bản AT: Mình (Anh Kỳ) là Người bán
    partner: 'Anh Thư',
    initials: 'AT',
    listingId: 'my-book-ktct',
    bookTitle: 'Môn Kinh tế chính trị Mác–Lênin',
    price: 22000,
    img: '/images/book-ktct.png',
    txStatus: 'PENDING',
    meetupScheduled: false,
    reviewed: false,
    stepStage: 0,
    messages: [
      { id: 'at-sys-0', sender: 'system', text: 'Anh Thư đã gửi yêu cầu hẹn gặp' },
    ],
  },
  {
    id: 'conv-hd',
    role: 'SELLER', // Người mua thứ 2 hỏi cùng 1 cuốn sách -> test khóa BR-09
    partner: 'Hải Đăng',
    initials: 'HĐ',
    listingId: 'my-book-ktct',
    bookTitle: 'Môn Kinh tế chính trị Mác–Lênin',
    price: 22000,
    img: '/images/book-ktct.png',
    txStatus: 'PENDING',
    meetupScheduled: false,
    reviewed: false,
    stepStage: 0,
    messages: [
      { id: 'hd-sys-0', sender: 'system', text: 'Hải Đăng đã gửi yêu cầu hẹn gặp' },
      { id: 'hd-m-1', sender: 'them', text: 'Bạn ơi sách này còn không, chiều thứ 5 mình ghé lấy nhé.' },
    ],
  },
];

const TX_BADGE = {
  NEW: { text: 'Mới', className: 'badge-blue' },
  PENDING: { text: 'Chờ xác nhận', className: 'badge-orange' },
  IN_PROGRESS: { text: 'Đang giao dịch', className: 'badge-orange' },
  COMPLETED: { text: 'Hoàn tất', className: 'badge-green' },
  CANCELLED: { text: 'Đã hủy', className: '' },
  LOCKED: { text: 'Đang giao dịch với người khác', className: '' },
};

export function ChatPanel({ isExpanded, onToggleExpand, onClose }) {
  const { isLoggedIn, user } = useAuth();
  const myName = user?.fullName || 'Anh Kỳ';

  const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);
  const [activeId, setActiveId] = useState('conv-ma');
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [searchConv, setSearchConv] = useState('');
  const [draft, setDraft] = useState('');

  // Cancel reason modal (Figma 1165:3023)
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedReason, setSelectedReason] = useState(CANCEL_REASONS[0]);
  const [cancelNote, setCancelNote] = useState('');

  // Seller review modal (Figma 1422:3520)
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [rating, setRating] = useState(5);
  const [selectedTags, setSelectedTags] = useState(['Đáng tin cậy', 'Giao hàng đúng hẹn']);
  const [reviewComment, setReviewComment] = useState('');

  const timersRef = useRef([]);
  const messagesEndRef = useRef(null);

  const active = conversations.find((c) => c.id === activeId) || conversations[0];
  const badge = TX_BADGE[active.txStatus] || TX_BADGE.NEW;

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => clearTimeout(id));
    };
  }, []);

  useEffect(() => {
    if (isLoggedIn) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [isLoggedIn, active.id, active.messages.length]);

  function scheduleReply(delayMs, fn) {
    const id = setTimeout(() => {
      fn();
    }, delayMs);
    timersRef.current.push(id);
  }

  if (!isLoggedIn) {
    return (
      <div className="chat-auth-gate">
        <strong>Vui lòng đăng nhập</strong>
        <p className="muted" style={{ margin: '0.35rem 0 0.85rem', fontSize: '0.84rem' }}>
          Đăng nhập bằng email <strong>@gm.uit.edu.vn</strong> để nhắn tin và hẹn nhận sách.
        </p>
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
          <Link to="/login" className="btn btn-primary" onClick={onClose}>
            Đăng nhập
          </Link>
          <Link to="/register" className="btn btn-outline-green" onClick={onClose}>
            Đăng ký
          </Link>
        </div>
      </div>
    );
  }

  const visibleConvs = conversations.filter((c) => {
    if (roleFilter !== 'ALL' && c.role !== roleFilter) return false;
    if (searchConv && !c.partner.toLowerCase().includes(searchConv.trim().toLowerCase())) return false;
    return true;
  });

  function updateConv(id, updater) {
    setConversations((prev) => prev.map((c) => (c.id === id ? updater(c) : c)));
  }

  // Send message + conditional auto-reply matching Figma MA & AT scripts
  function handleSend(event) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;

    const convId = active.id;
    const currentRole = active.role;
    const currentStatus = active.txStatus;
    const currentStage = active.stepStage;

    updateConv(convId, (c) => ({
      ...c,
      messages: [...c.messages, { id: `m-${Date.now()}`, sender: 'me', text }],
    }));
    setDraft('');

    // Kịch bản MA (Buyer):
    // Condition 1: Buyer sent message while PENDING -> Seller auto-confirms after 1.6s
    if (convId === 'conv-ma' && currentStatus === 'PENDING') {
      scheduleReply(1600, () => {
        updateConv('conv-ma', (c) => {
          if (c.txStatus !== 'PENDING') return c;
          return {
            ...c,
            txStatus: 'IN_PROGRESS',
            stepStage: 2,
            messages: [
              ...c.messages,
              { id: `ma-acpt-${Date.now()}`, sender: 'system', text: 'Minh Anh đã xác nhận yêu cầu' },
            ],
          };
        });
      });
    }

    // Condition 2: Buyer messages meetup time while IN_PROGRESS -> MA auto-replies "ok nha :))" after 1.5s
    if (convId === 'conv-ma' && currentStatus === 'IN_PROGRESS' && currentStage < 3) {
      scheduleReply(1500, () => {
        updateConv('conv-ma', (c) => {
          if (c.txStatus !== 'IN_PROGRESS' || c.stepStage >= 3) return c;
          return {
            ...c,
            stepStage: 3,
            meetupScheduled: true,
            messages: [
              ...c.messages,
              { id: `ma-rep-${Date.now()}`, sender: 'them', text: 'ok nha :))' },
              { id: `ma-time-${Date.now() + 1}`, sender: 'system', text: 'Minh Anh đã hẹn gặp vào 16/11/2026 lúc 11h45' },
            ],
          };
        });
      });
    }

    // Kịch bản AT (Seller): Seller replies "Ok bạn nha" -> enables Hẹn giờ / Đã trao hàng
    if (convId === 'conv-at' && currentRole === 'SELLER' && currentStatus === 'IN_PROGRESS' && !active.meetupScheduled) {
      scheduleReply(1200, () => {
        updateConv('conv-at', (c) => ({
          ...c,
          meetupScheduled: true,
          messages: [
            ...c.messages,
            { id: `at-sys-time-${Date.now()}`, sender: 'system', text: 'Đã chốt hẹn gặp vào 16/11/2026 lúc 12h00' },
          ],
        }));
      });
    }
  }

  // Kịch bản MA: Buyer clicks "Hẹn gặp" -> PENDING -> if no msg after 2.2s, MA auto-confirms too
  function handleBuyerRequestMeetup() {
    updateConv(active.id, (c) => ({
      ...c,
      txStatus: 'PENDING',
      stepStage: 1,
      messages: [
        ...c.messages,
        { id: `sys-${Date.now()}`, sender: 'system', text: `${myName} đã gửi yêu cầu hẹn gặp` },
      ],
    }));

    if (active.id === 'conv-ma') {
      scheduleReply(2400, () => {
        updateConv('conv-ma', (c) => {
          if (c.txStatus !== 'PENDING') return c;
          return {
            ...c,
            txStatus: 'IN_PROGRESS',
            stepStage: 2,
            messages: [
              ...c.messages,
              { id: `ma-acpt-${Date.now()}`, sender: 'system', text: 'Minh Anh đã xác nhận yêu cầu' },
            ],
          };
        });
      });
    }
  }

  function handleBuyerCancelRequest() {
    updateConv(active.id, (c) => ({
      ...c,
      txStatus: 'NEW',
      stepStage: 0,
      messages: [
        ...c.messages,
        { id: `sys-${Date.now()}`, sender: 'system', text: `${myName} đã hủy yêu cầu hẹn gặp` },
      ],
    }));
  }

  // Kịch bản AT: Seller confirms -> IN_PROGRESS + locks Hải Đăng (BR-09) + AT auto-messages after 1.5s!
  function handleSellerConfirm() {
    const targetId = active.id;
    const targetListing = active.listingId;

    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === targetId) {
          return {
            ...c,
            txStatus: 'IN_PROGRESS',
            stepStage: 1,
            messages: [
              ...c.messages,
              { id: `sys-${Date.now()}`, sender: 'system', text: `${myName} đã xác nhận yêu cầu hẹn gặp` },
            ],
          };
        }
        if (c.listingId === targetListing && c.txStatus === 'PENDING') {
          return {
            ...c,
            txStatus: 'LOCKED',
            messages: [
              ...c.messages,
              { id: `lock-${Date.now()}`, sender: 'system', text: 'Sản phẩm này đang giao dịch với người khác.' },
            ],
          };
        }
        return c;
      })
    );

    if (targetId === 'conv-at') {
      scheduleReply(1500, () => {
        updateConv('conv-at', (c) => {
          if (c.txStatus !== 'IN_PROGRESS') return c;
          return {
            ...c,
            stepStage: 2,
            messages: [
              ...c.messages,
              { id: `at-msg-${Date.now()}`, sender: 'them', text: 'Bạn ơi, mình lấy hàng 12h trưa th2 16/11 được kh á' },
            ],
          };
        });
      });
    }
  }

  function handleSellerReject() {
    updateConv(active.id, (c) => ({
      ...c,
      txStatus: 'NEW',
      messages: [
        ...c.messages,
        { id: `sys-${Date.now()}`, sender: 'system', text: `${myName} đã từ chối yêu cầu hẹn gặp` },
      ],
    }));
  }

  function handleSellerScheduleMeetup() {
    updateConv(active.id, (c) => ({
      ...c,
      meetupScheduled: true,
      messages: [
        ...c.messages,
        { id: `sys-time-${Date.now()}`, sender: 'system', text: `${myName} đã hẹn gặp vào 16/11/2026 lúc 12h00` },
      ],
    }));
  }

  function handleConfirmHandover() {
    const convId = active.id;
    const isBuyer = active.role === 'BUYER';
    updateConv(convId, (c) => ({
      ...c,
      messages: [
        ...c.messages,
        {
          id: `sys-ho-${Date.now()}`,
          sender: 'system',
          text: isBuyer ? `${myName} đã xác nhận Đã nhận hàng` : `${myName} đã xác nhận Đã trao hàng`,
        },
      ],
    }));

    // Auto-confirm from partner after 1.4s -> COMPLETED
    scheduleReply(1400, () => {
      updateConv(convId, (c) => {
        if (c.txStatus !== 'IN_PROGRESS') return c;
        return {
          ...c,
          txStatus: 'COMPLETED',
          messages: [
            ...c.messages,
            {
              id: `sys-done-${Date.now()}`,
              sender: 'system',
              text: `${c.partner} đã xác nhận giao nhận. Giao dịch Hoàn tất!`,
            },
          ],
        };
      });
    });
  }

  function handleConfirmCancelModal() {
    const reasonText = cancelNote.trim()
      ? `${selectedReason} (${cancelNote.trim()})`
      : selectedReason;

    const targetId = active.id;
    const targetListing = active.listingId;

    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === targetId) {
          return {
            ...c,
            txStatus: 'CANCELLED',
            messages: [
              ...c.messages,
              { id: `sys-c-${Date.now()}`, sender: 'system', text: `Giao dịch đã hủy — Lý do: ${reasonText}` },
            ],
          };
        }
        if (c.listingId === targetListing && c.txStatus === 'LOCKED') {
          return {
            ...c,
            txStatus: 'PENDING',
            messages: [
              ...c.messages,
              { id: `sys-u-${Date.now()}`, sender: 'system', text: 'Sản phẩm đã mở bán lại.' },
            ],
          };
        }
        return c;
      })
    );

    setShowCancelModal(false);
    setCancelNote('');
  }

  function toggleReviewTag(tag) {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }

  function handleSubmitReview() {
    updateConv(active.id, (c) => ({
      ...c,
      reviewed: true,
      messages: [
        ...c.messages,
        {
          id: `sys-rv-${Date.now()}`,
          sender: 'system',
          text: `Bạn đã đánh giá ${rating}★ cho ${c.partner} (${selectedTags.join(', ')}).`,
        },
      ],
    }));
    setShowReviewModal(false);
    setReviewComment('');
  }

  return (
    <div className={`chat-window${isExpanded ? ' chat-window-full' : ''}`}>
      {/* Window Top Bar */}
      <div className="chat-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <span style={{ color: 'var(--color-orange-cta)', fontWeight: 800 }}>💬</span>
          <strong style={{ fontSize: '0.92rem' }}>Tin nhắn</strong>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          {onToggleExpand && (
            <button
              type="button"
              className="chat-win-btn"
              onClick={onToggleExpand}
              title={isExpanded ? 'Thu nhỏ khung chat' : 'Mở toàn màn hình'}
              aria-label={isExpanded ? 'Thu nhỏ khung chat' : 'Mở toàn màn hình'}
            >
              {isExpanded ? '🗗' : '⛶'}
            </button>
          )}
          {onClose && (
            <button
              type="button"
              className="chat-win-btn"
              onClick={onClose}
              title="Thu gọn khung chat"
              aria-label="Đóng khung chat"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      <div className="chat-body-grid">
        {/* Left Conversation List */}
        <aside className="chat-sidebar">
          <div style={{ padding: '0.55rem', display: 'grid', gap: '0.4rem', borderBottom: '1px solid var(--border-subtle)' }}>
            <input
              className="input"
              style={{ minHeight: 32, fontSize: '0.8rem' }}
              placeholder="Tìm kiếm"
              value={searchConv}
              onChange={(e) => setSearchConv(e.target.value)}
            />
            <div style={{ display: 'flex', gap: '0.25rem' }}>
              {[
                { key: 'ALL', label: 'Tất cả' },
                { key: 'BUYER', label: 'Mua' },
                { key: 'SELLER', label: 'Bán' },
              ].map((f) => (
                <button
                  key={f.key}
                  type="button"
                  className={`chip-btn${roleFilter === f.key ? ' active' : ''}`}
                  style={{ flex: 1, fontSize: '0.72rem' }}
                  onClick={() => setRoleFilter(f.key)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ overflowY: 'auto', flex: 1 }}>
            {visibleConvs.map((conv) => (
              <button
                key={conv.id}
                type="button"
                className={`chat-conv-item${conv.id === active.id ? ' active' : ''}`}
                onClick={() => {
                  setActiveId(conv.id);
                  setShowCancelModal(false);
                  setShowReviewModal(false);
                }}
              >
                <span className="avatar-circle" style={{ width: 34, height: 34, fontSize: '0.74rem' }}>
                  {conv.initials}
                </span>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.25rem' }}>
                    <strong style={{ fontSize: '0.82rem' }}>{conv.partner}</strong>
                    <span
                      className={`badge ${conv.role === 'BUYER' ? 'badge-blue' : 'badge-orange'}`}
                      style={{ fontSize: '0.64rem', padding: '0.1rem 0.35rem' }}
                    >
                      {conv.role === 'BUYER' ? 'Mua' : 'Bán'}
                    </span>
                  </div>
                  <span className="muted" style={{ fontSize: '0.72rem', display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {conv.messages[conv.messages.length - 1]?.text || conv.bookTitle}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </aside>

        {/* Right Active Conversation */}
        <div className="chat-main" style={{ position: 'relative' }}>
          <div className="chat-partner-bar">
            <span className="avatar-circle" style={{ width: 30, height: 30, fontSize: '0.72rem' }}>
              {active.initials}
            </span>
            <strong style={{ fontSize: '0.86rem' }}>{active.partner}</strong>
          </div>

          {/* Pinned Product & Transaction Card (Figma 1054:2463..1083:4578) */}
          {active.txStatus !== 'COMPLETED' && active.txStatus !== 'CANCELLED' && (
            <div className="chat-pinned-card">
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', minWidth: 0 }}>
                <img
                  src={active.img}
                  alt={active.bookTitle}
                  style={{ width: 46, height: 46, objectFit: 'cover', borderRadius: 6, flexShrink: 0 }}
                />
                <div style={{ minWidth: 0 }}>
                  <div className="badge-row">
                    <strong style={{ fontSize: '0.78rem' }}>Sản phẩm</strong>
                    <span className={`badge ${active.role === 'BUYER' ? 'badge-blue' : 'badge-orange'}`}>
                      {active.role === 'BUYER' ? 'Mua' : 'Bán'}
                    </span>
                    <span className={`badge ${badge.className}`}>{badge.text}</span>
                  </div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600 }}>{active.bookTitle}</div>
                  <div className="price-text" style={{ fontSize: '0.88rem' }}>
                    {active.price.toLocaleString('vi-VN')} đ
                  </div>
                </div>
              </div>

              <div className="badge-row">
                {active.txStatus === 'LOCKED' && (
                  <span className="muted" style={{ fontSize: '0.74rem' }}>Đang giao dịch với người khác</span>
                )}

                {active.role === 'BUYER' && active.txStatus === 'NEW' && (
                  <button
                    type="button"
                    className="btn btn-outline-blue"
                    style={{ minHeight: 30, padding: '0.25rem 0.75rem', fontSize: '0.78rem' }}
                    onClick={handleBuyerRequestMeetup}
                  >
                    Hẹn gặp
                  </button>
                )}

                {active.role === 'BUYER' && active.txStatus === 'PENDING' && (
                  <button
                    type="button"
                    className="btn btn-outline"
                    style={{ minHeight: 30, padding: '0.25rem 0.75rem', fontSize: '0.78rem' }}
                    onClick={handleBuyerCancelRequest}
                  >
                    Hủy yêu cầu
                  </button>
                )}

                {active.role === 'SELLER' && active.txStatus === 'PENDING' && (
                  <>
                    <button
                      type="button"
                      className="btn btn-outline"
                      style={{ minHeight: 30, padding: '0.25rem 0.7rem', fontSize: '0.78rem' }}
                      onClick={handleSellerReject}
                    >
                      Từ chối
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-blue"
                      style={{ minHeight: 30, padding: '0.25rem 0.75rem', fontSize: '0.78rem' }}
                      onClick={handleSellerConfirm}
                    >
                      Xác nhận
                    </button>
                  </>
                )}

                {active.txStatus === 'IN_PROGRESS' && (
                  <>
                    <button
                      type="button"
                      className="btn btn-outline"
                      style={{ minHeight: 30, padding: '0.25rem 0.7rem', fontSize: '0.78rem' }}
                      onClick={() => setShowCancelModal(true)}
                    >
                      Hủy giao dịch
                    </button>

                    {active.role === 'BUYER' ? (
                      <button
                        type="button"
                        className="btn btn-outline-blue"
                        style={{ minHeight: 30, padding: '0.25rem 0.75rem', fontSize: '0.78rem' }}
                        onClick={handleConfirmHandover}
                      >
                        Đã nhận hàng
                      </button>
                    ) : !active.meetupScheduled ? (
                      <button
                        type="button"
                        className="btn btn-outline-blue"
                        style={{ minHeight: 30, padding: '0.25rem 0.75rem', fontSize: '0.78rem' }}
                        onClick={handleSellerScheduleMeetup}
                      >
                        Hẹn giờ
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="btn btn-outline-blue"
                        style={{ minHeight: 30, padding: '0.25rem 0.75rem', fontSize: '0.78rem' }}
                        onClick={handleConfirmHandover}
                      >
                        Đã trao hàng
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
          )}

          {/* Buyer Review Banner after COMPLETED (Figma 1054:3239) */}
          {active.txStatus === 'COMPLETED' && active.role === 'BUYER' && !active.reviewed && (
            <div className="chat-pinned-card" style={{ background: '#ecfdf5', borderColor: '#10b981' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#047857' }}>
                Giao dịch hoàn tất!
              </span>
              <button
                type="button"
                className="btn btn-primary"
                style={{ minHeight: 30, padding: '0.25rem 0.8rem', fontSize: '0.78rem' }}
                onClick={() => setShowReviewModal(true)}
              >
                Đánh giá
              </button>
            </div>
          )}

          <div className="chat-messages">
            <div className="muted" style={{ textAlign: 'center', fontSize: '0.7rem' }}>
              12:00 11/11/2026
            </div>
            {active.messages.map((msg) => (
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
            <div ref={messagesEndRef} />
          </div>

          <form className="chat-composer" onSubmit={handleSend}>
            <input
              className="input"
              style={{ minHeight: 34, fontSize: '0.84rem' }}
              placeholder={
                active.id === 'conv-ma' && active.txStatus === 'IN_PROGRESS'
                  ? 'VD: Mình hẹn 11h45 16/11 được k bạn...'
                  : 'Nhập nội dung tin nhắn'
              }
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            <button type="submit" className="btn btn-blue" style={{ minHeight: 34, padding: '0.3rem 0.85rem' }}>
              Gửi
            </button>
          </form>

          {/* Cancel Reason Full-Screen Center Overlay (Figma 1165:3023) */}
          {showCancelModal && (
            <div className="chat-modal-backdrop" onClick={() => setShowCancelModal(false)}>
              <div className="chat-modal-card" onClick={(e) => e.stopPropagation()}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '1.08rem' }}>Lý do hủy giao dịch</strong>
                  <button type="button" className="chat-win-btn" onClick={() => setShowCancelModal(false)}>
                    ✕
                  </button>
                </div>
                <div className="form-grid" style={{ gap: '0.6rem' }}>
                  {CANCEL_REASONS.map((reason) => (
                    <label key={reason} className="checkbox-item">
                      <input
                        type="radio"
                        name="cancelReason"
                        checked={selectedReason === reason}
                        onChange={() => setSelectedReason(reason)}
                      />
                      <span>{reason}</span>
                    </label>
                  ))}
                </div>
                <textarea
                  rows={3}
                  className="textarea"
                  placeholder="Ghi chú thêm (không bắt buộc)"
                  value={cancelNote}
                  onChange={(e) => setCancelNote(e.target.value)}
                />
                <div style={{ display: 'flex', gap: '0.65rem' }}>
                  <button
                    type="button"
                    className="btn btn-outline"
                    style={{ flex: 1 }}
                    onClick={() => setShowCancelModal(false)}
                  >
                    Thoát
                  </button>
                  <button
                    type="button"
                    className="btn btn-blue"
                    style={{ flex: 1 }}
                    onClick={handleConfirmCancelModal}
                  >
                    Xác nhận hủy
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Review Full-Screen Center Overlay (Figma 1422:3520) */}
          {showReviewModal && (
            <div className="chat-modal-backdrop" onClick={() => setShowReviewModal(false)}>
              <div
                className="chat-modal-card chat-review-modal"
                style={{ textAlign: 'center' }}
                onClick={(e) => e.stopPropagation()}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '1.1rem' }}>Chấm điểm cho người bán</strong>
                  <button type="button" className="chat-win-btn" onClick={() => setShowReviewModal(false)}>
                    ✕
                  </button>
                </div>
                <div style={{ display: 'grid', justifyItems: 'center', gap: '0.35rem' }}>
                  <span className="avatar-circle" style={{ width: 64, height: 64, fontSize: '1.25rem' }}>
                    {active.initials}
                  </span>
                  <strong style={{ fontSize: '1.05rem' }}>{active.partner}</strong>
                  <div style={{ display: 'flex', gap: '0.35rem' }}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: star <= rating ? '#0ea5e9' : '#cbd5e1',
                          fontSize: '1.85rem',
                          padding: '0 2px',
                        }}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                  <span style={{ fontSize: '0.92rem', fontWeight: 700 }}>{STAR_LABELS[rating]}</span>
                  <span className="muted" style={{ fontSize: '0.84rem' }}>
                    Hãy gửi lời khen đến người bán!
                  </span>
                </div>

                <div className="option-pills" style={{ justifyContent: 'center' }}>
                  {REVIEW_TAGS.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      className={`chip-btn${selectedTags.includes(tag) ? ' active' : ''}`}
                      style={{ padding: '0.4rem 0.75rem', fontSize: '0.84rem' }}
                      onClick={() => toggleReviewTag(tag)}
                    >
                      {tag}
                    </button>
                  ))}
                </div>

                <textarea
                  rows={3}
                  className="textarea"
                  placeholder="Hãy chia sẻ nhận xét tại đây."
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                />

                <div style={{ display: 'flex', gap: '0.65rem' }}>
                  <button
                    type="button"
                    className="btn btn-outline"
                    style={{ flex: 1 }}
                    onClick={() => setShowReviewModal(false)}
                  >
                    Để sau
                  </button>
                  <button
                    type="button"
                    className="btn btn-blue"
                    style={{ flex: 1 }}
                    onClick={handleSubmitReview}
                  >
                    Gửi
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ChatWidget() {
  const { isLoggedIn, openAuthPrompt } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <>
      {isOpen && (
        <div className={`chat-dock${isExpanded ? ' chat-dock-expanded' : ''}`}>
          <ChatPanel
            isExpanded={isExpanded}
            onToggleExpand={() => setIsExpanded((prev) => !prev)}
            onClose={() => {
              setIsOpen(false);
              setIsExpanded(false);
            }}
          />
        </div>
      )}

      {!isOpen && (
        <button
          type="button"
          className="floating-chat-btn"
          onClick={() => {
            if (!isLoggedIn) {
              openAuthPrompt(
                '/messages',
                'Vui lòng đăng nhập tài khoản Studex UIT để nhắn tin và hẹn nhận sách tại trường.'
              );
              return;
            }
            setIsOpen(true);
          }}
          title="Mở khung chat"
          aria-label="Mở khung chat"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
            <path d="M12 3a9 9 0 0 0-7.79 13.5L3 21l4.5-1.21A9 9 0 1 0 12 3Z" />
            <circle cx="8.5" cy="12" r="1" fill="currentColor" stroke="none" />
            <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
            <circle cx="15.5" cy="12" r="1" fill="currentColor" stroke="none" />
          </svg>
        </button>
      )}
    </>
  );
}
