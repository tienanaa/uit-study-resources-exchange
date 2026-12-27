const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

// Sample fallback listings aligned with Figma & UIT courses before Supabase is connected
export const SAMPLE_LISTINGS = [
  {
    id: 'demo-1',
    course_code: 'SS008',
    category_name: 'Sách giáo trình',
    title: 'Môn Kinh tế chính trị Mác–Lênin',
    listing_type: 'SELL',
    price: 22000,
    status: 'AVAILABLE',
    cover_image: '/images/book-ktct.png',
    condition_attributes: {
      newness: 'Mới 90-99%',
      notes: 'Ít đánh dấu',
      spine: 'Gáy nguyên vẹn',
      edition: 'NXB Chính trị Quốc gia 2023',
    },
    seller: { full_name: 'Anh Kỳ', avg_rating: 4.9, review_count: 15 },
  },
  {
    id: 'demo-2',
    course_code: 'SS008',
    category_name: 'Sách giáo trình',
    title: 'Combo giáo trình Kinh tế chính trị + Slide & Bài giảng',
    listing_type: 'COMBO',
    price: 45000,
    status: 'AVAILABLE',
    cover_image: '/images/book-ktct.png',
    condition_attributes: {
      newness: 'Mới 90-99%',
      notes: 'Ít đánh dấu',
      extra1: 'Đề cương ôn thi',
      extra2: 'Slide in màu',
      spine: 'Gáy nguyên vẹn',
    },
    seller: { full_name: 'Trần Thảo Vy', avg_rating: 5.0, review_count: 8 },
  },
  {
    id: 'demo-3',
    course_code: 'SS008',
    category_name: 'Sách giáo trình',
    title: 'Giáo trình Kinh tế chính trị Mác–Lênin (Nhận đổi sách)',
    listing_type: 'EXCHANGE',
    price: 35000,
    desired_exchange_course: 'SS007',
    status: 'AVAILABLE',
    cover_image: '/images/book-ktct.png',
    condition_attributes: {
      newness: 'Mới 90-99%',
      notes: 'Ít đánh dấu',
      spine: 'Gáy nguyên vẹn',
    },
    seller: { full_name: 'Phạm Gia Huy', avg_rating: 4.8, review_count: 9 },
  },
  {
    id: 'demo-4',
    course_code: 'SS006',
    category_name: 'Đề thi & Đề cương',
    title: 'Bộ câu hỏi Pháp luật đại cương (Tặng sinh viên UIT)',
    listing_type: 'FREE',
    price: 0,
    status: 'AVAILABLE',
    cover_image: '/images/book-pldc.png',
    condition_attributes: {
      newness: 'Mới 90-99%',
      notes: 'Ít đánh dấu',
      spine: 'Rõ nét · Cong mép tài liệu',
    },
    seller: { full_name: 'Lê Hoàng Nam', avg_rating: 4.8, review_count: 5 },
  },
  {
    id: 'demo-5',
    course_code: 'JP001',
    category_name: 'Sách ngoại ngữ',
    title: 'Combo 5 sách tiếng Nhật N5 Minna no Nihongo',
    listing_type: 'COMBO',
    price: 280000,
    status: 'AVAILABLE',
    cover_image: '/images/book-jp.png',
    condition_attributes: {
      newness: 'Mới 90-99%',
      notes: 'Ít đánh dấu',
      spine: 'Gáy nguyên vẹn',
    },
    seller: { full_name: 'Nguyễn Minh Quân', avg_rating: 4.9, review_count: 12 },
  },
  {
    id: 'demo-6',
    course_code: 'IT003',
    category_name: 'Slide & Bài giảng',
    title: 'Slide in màu Cấu trúc Dữ liệu & Giải thuật + Đề cuối kỳ',
    listing_type: 'SELL',
    price: 30000,
    status: 'RESERVED',
    cover_image: '/images/book-pldc.png',
    condition_attributes: {
      newness: 'Mới 100%',
      notes: 'Không ghi chú',
      spine: 'Gáy nguyên vẹn',
    },
    seller: { full_name: 'Anh Kỳ', avg_rating: 4.9, review_count: 15 },
  },
];

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload.message || 'Yêu cầu thất bại');
    error.code = payload.error;
    error.status = response.status;
    throw error;
  }
  return payload;
}

export async function fetchListings(params = {}) {
  const qs = new URLSearchParams(
    Object.entries(params).filter(([, value]) => value !== '' && value !== undefined)
  ).toString();
  try {
    return await request(`/listings${qs ? `?${qs}` : ''}`);
  } catch {
    return { items: SAMPLE_LISTINGS, total: SAMPLE_LISTINGS.length, isFallback: true };
  }
}

export async function fetchListingById(id) {
  try {
    return await request(`/listings/${id}`);
  } catch {
    return SAMPLE_LISTINGS.find((item) => item.id === id) || SAMPLE_LISTINGS[0];
  }
}

export function registerStudent(body) {
  return request('/auth/register', { method: 'POST', body: JSON.stringify(body) });
}

export function loginStudent(body) {
  return request('/auth/login', { method: 'POST', body: JSON.stringify(body) });
}

export function createListing(body) {
  return request('/listings', { method: 'POST', body: JSON.stringify(body) });
}

export function createDemand(body) {
  return request('/demands', { method: 'POST', body: JSON.stringify(body) });
}
