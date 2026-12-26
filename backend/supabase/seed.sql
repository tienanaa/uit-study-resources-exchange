-- ============================================================================
-- STUDEX UIT — Seed Data (Categories & Common UIT Courses)
-- Run after 001_initial_schema.sql in Supabase SQL Editor.
-- ============================================================================

-- 1. Parent Categories (BR-02)
INSERT INTO public.categories (id, parent_id, name, template_type) VALUES
    (1, NULL, 'Sách & Giáo trình', 'BOOK'),
    (2, NULL, 'Tài liệu in & Ôn thi', 'PRINTED_DOC'),
    (3, NULL, 'Dụng cụ & Thiết bị học tập', 'DEVICE')
ON CONFLICT (id) DO NOTHING;

-- 2. Child Categories (BR-02)
INSERT INTO public.categories (id, parent_id, name, template_type) VALUES
    (11, 1, 'Sách giáo trình', 'BOOK'),
    (12, 1, 'Sách tham khảo', 'BOOK'),
    (13, 1, 'Sách ngoại ngữ', 'BOOK'),
    (21, 2, 'Đề thi & Đề cương', 'PRINTED_DOC'),
    (22, 2, 'Slide & Bài giảng', 'PRINTED_DOC'),
    (23, 2, 'Tài liệu khác', 'PRINTED_DOC'),
    (31, 3, 'Máy tính cầm tay', 'DEVICE'),
    (32, 3, 'Chuột', 'DEVICE'),
    (33, 3, 'Khác', 'DEVICE')
ON CONFLICT (id) DO NOTHING;

SELECT setval(pg_get_serial_sequence('public.categories', 'id'), (SELECT MAX(id) FROM public.categories));

-- 3. Common UIT Courses
INSERT INTO public.courses (code, name, faculty) VALUES
    ('MA003', 'Đại số tuyến tính', 'Toán - Lý'),
    ('MA004', 'Cấu trúc rời rạc', 'Toán - Lý'),
    ('MA006', 'Giải tích', 'Toán - Lý'),
    ('IT001', 'Nhập môn Lập trình', 'Khoa học Máy tính'),
    ('IT002', 'Lập trình Hướng đối tượng', 'Kỹ thuật Phần mềm'),
    ('IT003', 'Cấu trúc Dữ liệu và Giải thuật', 'Khoa học Máy tính'),
    ('IT004', 'Cơ sở Dữ liệu', 'Hệ thống Thông tin'),
    ('IT005', 'Nhập môn Mạng máy tính', 'Mạng máy tính & Truyền thông'),
    ('IT006', 'Kiến trúc Máy tính', 'Kỹ thuật Máy tính'),
    ('IT007', 'Hệ điều hành', 'Kỹ thuật Máy tính'),
    ('SS003', 'Tư tưởng Hồ Chí Minh', 'Lý luận Chính trị'),
    ('SS006', 'Pháp luật đại cương', 'Lý luận Chính trị'),
    ('SS007', 'Triết học Mác - Lênin', 'Lý luận Chính trị'),
    ('SS008', 'Kinh tế chính trị Mác - Lênin', 'Lý luận Chính trị'),
    ('SS009', 'Chủ nghĩa xã hội khoa học', 'Lý luận Chính trị'),
    ('SS010', 'Lịch sử Đảng Cộng sản Việt Nam', 'Lý luận Chính trị'),
    ('IE310', 'Tư duy Thiết kế', 'Khoa học và Kỹ thuật Thông tin'),
    ('OTHER', 'Môn học khác', 'Khác')
ON CONFLICT (code) DO NOTHING;
