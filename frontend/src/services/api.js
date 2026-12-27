const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

// Diverse UIT student sellers & their public free slots (BR-11: only FREE_PUBLIC exposed)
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
    seller: {
      id: 'u-minhanh',
      full_name: 'Minh Anh',
      initials: 'MA',
      major: 'Hệ thống Thông tin',
      avg_rating: 4.8,
      review_count: 12,
      meetup_location: 'Cổng A UIT (ĐHQG-HCM)',
      public_free_blocks: [
        { id: 'ma1', day: 0, start: 11.5, end: 13 },
        { id: 'ma2', day: 2, start: 11.5, end: 13 },
        { id: 'ma3', day: 4, start: 16.5, end: 18 },
      ],
    },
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
    seller: {
      id: 'u-thaovy',
      full_name: 'Trần Thảo Vy',
      initials: 'TV',
      major: 'Kỹ thuật Phần mềm',
      avg_rating: 5.0,
      review_count: 8,
      meetup_location: 'Thư viện UIT',
      public_free_blocks: [
        { id: 'tv1', day: 1, start: 10, end: 11.5 },
        { id: 'tv2', day: 3, start: 14, end: 16 },
      ],
    },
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
    seller: {
      id: 'u-giahuy',
      full_name: 'Phạm Gia Huy',
      initials: 'GH',
      major: 'Khoa học Máy tính',
      avg_rating: 4.8,
      review_count: 9,
      meetup_location: 'Sảnh tòa C UIT',
      public_free_blocks: [
        { id: 'gh1', day: 0, start: 15, end: 17 },
        { id: 'gh2', day: 4, start: 11.5, end: 13 },
      ],
    },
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
    seller: {
      id: 'u-hoangnam',
      full_name: 'Lê Hoàng Nam',
      initials: 'HN',
      major: 'An toàn Thông tin',
      avg_rating: 4.9,
      review_count: 5,
      meetup_location: 'Căn tin UIT',
      public_free_blocks: [
        { id: 'hn1', day: 1, start: 11.5, end: 12.5 },
        { id: 'hn2', day: 5, start: 9, end: 11 },
      ],
    },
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
    seller: {
      id: 'u-minhquan',
      full_name: 'Nguyễn Minh Quân',
      initials: 'MQ',
      major: 'Công nghệ Thông tin Việt-Nhật',
      avg_rating: 4.9,
      review_count: 14,
      meetup_location: 'KTX khu B ĐHQG',
      public_free_blocks: [
        { id: 'mq1', day: 2, start: 16, end: 18 },
        { id: 'mq2', day: 6, start: 9, end: 11 },
      ],
    },
  },
  {
    id: 'demo-6',
    course_code: 'IT003',
    category_name: 'Slide & Bài giảng',
    title: 'Slide in màu Cấu trúc Dữ liệu & Giải thuật + Đề cuối kỳ',
    listing_type: 'SELL',
    price: 30000,
    status: 'AVAILABLE',
    cover_image: '/images/book-pldc.png',
    condition_attributes: {
      newness: 'Mới 100%',
      notes: 'Không ghi chú',
      spine: 'Gáy nguyên vẹn',
    },
    seller: {
      id: 'u-nhatlinh',
      full_name: 'Đỗ Nhật Linh',
      initials: 'NL',
      major: 'Trí tuệ Nhân tạo',
      avg_rating: 4.7,
      review_count: 6,
      meetup_location: 'Thư viện UIT',
      public_free_blocks: [
        { id: 'nl1', day: 3, start: 11.5, end: 13 },
        { id: 'nl2', day: 4, start: 13.5, end: 15 },
      ],
    },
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
