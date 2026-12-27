import { useState } from 'react';
import { DAYS, SYNCED_UIT_CLASSES, formatHour } from './scheduleUtils';

const START_HOUR = 7;
const END_HOUR = 19;
const HOUR_MARKS = Array.from({ length: END_HOUR - START_HOUR + 1 }, (_, i) => START_HOUR + i);
const ROW_HEIGHT = 34;

export function WeeklyScheduleBoard({
  isSynced,
  onToggleSync,
  freeBlocks,
  onChangeFreeBlocks,
  readOnly = false,
  previewPublic = false,
}) {
  const [dragRange, setDragRange] = useState(null);
  const visiblePrivate = isSynced && !previewPublic && !readOnly ? SYNCED_UIT_CLASSES : [];

  function snapHalfHour(clientY, colEl) {
    const rect = colEl.getBoundingClientRect();
    const relY = Math.max(0, Math.min(rect.height, clientY - rect.top));
    const rawHour = START_HOUR + relY / ROW_HEIGHT;
    return Math.round(rawHour * 2) / 2;
  }

  function overlapsPrivate(day, start, end) {
    if (!isSynced) return false;
    return SYNCED_UIT_CLASSES.some(
      (pc) => pc.day === day && Math.max(pc.start, start) < Math.min(pc.end, end)
    );
  }

  function handleColMouseDown(dayIdx, event) {
    if (readOnly || previewPublic) return;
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
      onChangeFreeBlocks([
        ...freeBlocks,
        { id: `fb-${Date.now()}`, day: dragRange.day, start, end },
      ]);
    }
    setDragRange(null);
  }

  function removeFreeBlock(id) {
    if (readOnly || previewPublic) return;
    onChangeFreeBlocks(freeBlocks.filter((b) => b.id !== id));
  }

  return (
    <div className="form-grid" style={{ gap: '0.85rem' }}>
      {!readOnly && onToggleSync && (
        <div className="sync-schedule-bar">
          <div>
            <strong style={{ fontSize: '0.9rem' }}>Đồng bộ với lịch học</strong>
            <div className="muted" style={{ fontSize: '0.8rem' }}>
              {isSynced
                ? 'Đã đồng bộ TKB UIT (các ô xám chỉ hiển thị riêng cho bạn). Kéo dọc trên ô trống để chọn khung rảnh.'
                : 'Chưa đồng bộ lịch học. Bấm "Đồng bộ lịch học" để tự đánh dấu các tiết học bận (màu xám).'}
            </div>
          </div>
          <button
            type="button"
            className={isSynced ? 'btn btn-outline' : 'btn btn-outline-blue'}
            onClick={onToggleSync}
          >
            {isSynced ? 'Hủy đồng bộ' : 'Đồng bộ lịch học'}
          </button>
        </div>
      )}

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
              <div key={h} className="cal-time-label" style={{ height: ROW_HEIGHT }}>
                {`${String(h).padStart(2, '0')}:00`}
              </div>
            ))}
          </div>

          <div className="cal-days-grid">
            {DAYS.map((day, dayIdx) => {
              const dayPrivate = visiblePrivate.filter((b) => b.day === dayIdx);
              const dayFree = freeBlocks.filter((b) => b.day === dayIdx);
              const activeDrag = dragRange && dragRange.day === dayIdx ? dragRange : null;

              return (
                <div
                  key={day}
                  className="cal-day-col"
                  style={{
                    height: (END_HOUR - START_HOUR) * ROW_HEIGHT,
                    cursor: readOnly || previewPublic ? 'default' : 'crosshair',
                  }}
                  onMouseDown={(e) => handleColMouseDown(dayIdx, e)}
                  onMouseMove={(e) => handleColMouseMove(dayIdx, e)}
                >
                  {HOUR_MARKS.slice(0, -1).map((h) => (
                    <div key={h} className="cal-hour-cell" style={{ height: ROW_HEIGHT }} />
                  ))}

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
                      {!readOnly && !previewPublic && (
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

                  {activeDrag && (
                    <div
                      className="cal-block cal-block-dragging"
                      style={{
                        top:
                          (Math.min(activeDrag.anchor, activeDrag.current) - START_HOUR) * ROW_HEIGHT + 2,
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

      <span className="muted" style={{ fontSize: '0.78rem' }}>
        {readOnly || previewPublic
          ? 'Chỉ hiển thị các khung giờ rảnh công khai màu xanh (lịch học cá nhân được bảo mật theo BR-11).'
          : 'Xanh: có thể giao nhận · Xám: có lịch học (chỉ bạn thấy) · Trắng: nhấn giữ & kéo dọc để chọn khung giờ rảnh.'}
      </span>
    </div>
  );
}

export function ScheduleModal({
  title,
  subtitle,
  isSynced = false,
  onToggleSync,
  freeBlocks = [],
  onChangeFreeBlocks,
  readOnly = false,
  meetupLocation,
  onClose,
  onSave,
}) {
  return (
    <div className="chat-modal-backdrop" onClick={onClose}>
      <div className="schedule-modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.15rem', color: 'var(--color-dark-bg)' }}>{title}</h2>
            {subtitle && (
              <p className="muted" style={{ margin: '0.2rem 0 0', fontSize: '0.82rem' }}>
                {subtitle}
              </p>
            )}
          </div>
          <button type="button" className="chat-win-btn" onClick={onClose} aria-label="Đóng">
            ✕
          </button>
        </div>

        {meetupLocation && (
          <div className="badge-row">
            <span className="badge badge-green">📍 Điểm hẹn ưu tiên: {meetupLocation}</span>
          </div>
        )}

        <WeeklyScheduleBoard
          isSynced={isSynced}
          onToggleSync={onToggleSync}
          freeBlocks={freeBlocks}
          onChangeFreeBlocks={onChangeFreeBlocks}
          readOnly={readOnly}
          previewPublic={readOnly}
        />

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.65rem' }}>
          <button type="button" className="btn btn-outline" onClick={onClose}>
            {readOnly ? 'Đóng' : 'Hủy'}
          </button>
          {!readOnly && (
            <button type="button" className="btn btn-blue" onClick={onSave || onClose}>
              Lưu lịch rảnh
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
