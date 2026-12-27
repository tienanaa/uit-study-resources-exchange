export const DAYS = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ nhật'];

export const SYNCED_UIT_CLASSES = [
  { id: 'pc1', day: 0, start: 8, end: 11, title: 'Cơ sở dữ liệu', timeLabel: '08:00 – 11:00' },
  { id: 'pc2', day: 1, start: 8, end: 10, title: 'Lập trình Web', timeLabel: '08:00 – 10:00' },
  { id: 'pc3', day: 2, start: 13, end: 16, title: 'Mạng máy tính', timeLabel: '13:00 – 16:00' },
  { id: 'pc4', day: 3, start: 9, end: 11, title: 'Tiếng Anh', timeLabel: '09:00 – 11:00' },
  { id: 'pc5', day: 4, start: 8, end: 11, title: 'Công nghệ PM', timeLabel: '08:00 – 11:00' },
];

const SCHEDULE_STORAGE_KEY = 'studex_uit_my_schedule';

export function formatHour(val) {
  const h = Math.floor(val);
  const m = Math.round((val - h) * 60);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function formatBlocksSummary(blocks) {
  if (!blocks || blocks.length === 0) return 'Chưa thiết lập khung giờ rảnh';
  return blocks
    .slice(0, 3)
    .map((b) => `${DAYS[b.day]} · ${formatHour(b.start)}–${formatHour(b.end)}`)
    .join(' | ')
    .concat(blocks.length > 3 ? ` (+${blocks.length - 3})` : '');
}

export function loadMySchedule() {
  try {
    const raw = localStorage.getItem(SCHEDULE_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return { isSynced: false, freeBlocks: [] };
}

export function saveMySchedule(data) {
  try {
    localStorage.setItem(SCHEDULE_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore
  }
}
