# TÀI LIỆU PHÂN TÍCH NGHIỆP VỤ & ĐẶC TẢ SẢN PHẨM (PRD / BA SPEC)
## DỰ ÁN: STUDEX UIT — NỀN TẢNG MUA, BÁN VÀ TRAO ĐỔI HỌC LIỆU CŨ CHO SINH VIÊN UIT

---

## 1. Thông tin tài liệu

| Thuộc tính | Chi tiết |
|---|---|
| **Tên dự án** | Studex UIT (`uit-study-resources-exchange` — Đồ án môn học IE310) |
| **Phiên bản** | v2.0 (Cập nhật ngày 27/12/2026 — Đồng bộ mã nguồn hiện tại) |
| **Trạng thái** | Demo MVP Frontend hoàn chỉnh + Khung Backend & SQL Schema sẵn sàng kết nối |
| **Tài liệu liên quan** | [studex_uit_system_architecture.md](studex_uit_system_architecture.md); [Figma Prototype](https://www.figma.com/design/702XgPkrGrPfCD57byEwMa/ie310?node-id=199-390) |

---

## 2. Tổng quan & Mục tiêu sản phẩm

### 2.1. Bài toán & Giá trị cốt lõi
Sinh viên UIT hiện mua bán, trao đổi học liệu cũ tự phát trên các nhóm mạng xã hội dẫn đến 4 vấn đề chính:
1. **Đứt gãy cung – cầu:** Bài đăng nhanh trôi, khó tìm đúng mã môn học (`SS007`, `SS008`, `IT003`...).
2. **Rào cản đăng bán:** Ngại mô tả tình trạng, khó định giá, phải trả lời lặp lại các câu hỏi giống nhau.
3. **Thiếu minh bạch & niềm tin:** Tài khoản ẩn danh, sách nhận về không đúng mô tả.
4. **Khó hẹn giao nhận:** Lệch lịch học giữa các lớp, ngại công khai thời khóa biểu cá nhân.

**Studex UIT** giải quyết bằng nền tảng nội bộ xác thực sinh viên UIT (`@gm.uit.edu.vn`), chuẩn hóa thông tin học liệu theo mã môn & danh mục, hỗ trợ gợi ý giá, khớp nhu cầu theo trọng số và hẹn giao nhận theo khung giờ rảnh giữa các tiết học.

### 2.2. Chỉ số kỳ vọng (KPIs mục tiêu khi triển khai thực tế)

| Nhóm chỉ số | Chỉ số cụ thể | Mục tiêu (6 tháng sau Go-live) |
|---|---|---|
| **Tăng trưởng** | Số tài khoản SV UIT xác thực (MAU) | ≥ 1.500 sinh viên |
| **Thanh khoản** | Tỷ lệ bài đăng giao dịch thành công trong 14 ngày | ≥ 45% |
| **Hiệu quả đăng bán** | Thời gian trung bình hoàn thành biểu mẫu đăng bán | < 3 phút |
| **Trải nghiệm giao nhận** | Tỷ lệ hoàn tất so với tổng lịch hẹn đã xác nhận | ≥ 80% |
| **Độ tin cậy** | Tỷ lệ giao dịch phát sinh báo cáo sai mô tả / bùng hẹn | < 3% |

---

## 3. Phạm vi & Trạng thái Triển khai Thực tế

| Hạng mục | Trạng thái hiện tại | Phạm vi & Ghi chú |
|---|---|---|
| **Landing Page & Khám phá** | Đã triển khai UI (dữ liệu mẫu) | Landing Page 8 khối (hiệu ứng marquee + nảy số), trang `/products` lọc đa tiêu chí, thẻ bài theo `BR-05`, hỏi đáp công khai. |
| **Xác thực SV UIT (`BR-01`)** | Đã triển khai UI + Khung API | Đăng nhập/Đăng ký tách sẵn đuôi `@gm.uit.edu.vn`, bước nhập OTP 6 số, Overlay yêu cầu đăng nhập khi dùng chức năng cá nhân. *(Dự tính: nối Supabase Auth gửi OTP email thật).* |
| **Quầy của tôi (Bài bán & Cần mua)** | Đã triển khai UI + Khung API | Tab `Bài bán` (Form 5 bước + Template 3 danh mục + Overlay *Cơ sở gợi ý giá* + Live Preview) và Tab `Cần mua` (Form 5 bước + Trợ lý Studex). |
| **Gợi ý theo nhu cầu (`BR-07`)** | Đã triển khai UI mô phỏng + Khung API | Khối *Gợi ý theo nhu cầu của bạn* (4 thẻ chấm `% phù hợp`, nhãn *Khớp đổi 2 chiều*, Overlay *Chi tiết độ phù hợp* 7 trọng số). *(Dự tính: nâng cấp thuật toán & AI thật tại `ai_service/`).* |
| **Hồ sơ 4 tab & Lịch rảnh (`BR-11`)** | Đã triển khai UI + Khung API | 4 tab (*Thông tin cá nhân*, *Thời gian rảnh*, *Đơn giao dịch*, *Đánh giá*). Lịch tuần kéo chọn từng vùng, nút *Đồng bộ / Hủy đồng bộ lịch học*, mở lịch dạng Overlay khi đăng bài và khi xem lịch người bán. |
| **Chat gắn thẻ & Giao dịch (`BR-09`)** | Đã triển khai UI kịch bản + SQL RPC | Khung chat popup bám mép dưới (phóng to toàn màn hình), tách kịch bản Người mua / Người bán, khóa 1-N, modal *Lý do hủy* & *Chấm điểm người bán*. *(Dự tính: nối Supabase Realtime thật & `pg_cron` 48h).* |
| **Thông báo** | Đã triển khai UI mô phỏng | Dropdown Thông báo trên Header, trang `/notifications` (6 bộ lọc) và 2 Overlay viền gradient (*Có 4 bài mới phù hợp*, *Đã đến giờ hẹn*). |
| **Quản trị & Kiểm duyệt (Admin)** | Dự tính làm (chưa triển khai UI) | Bảng `reports` đã có trong SQL Schema; trang duyệt báo cáo & khóa tài khoản dự tính triển khai ở giai đoạn tiếp theo. |
| **Ngoài phạm vi (Won't-have)** | Không triển khai | Thanh toán online / ví điện tử trung gian; giao hàng bên thứ 3; chấm độ mới riêng từng cuốn trong bài Combo. |

---

## 4. Vai trò & Phân quyền (RBAC)

| Chức năng | Khách vãng lai (Guest) | Sinh viên UIT (Đã đăng nhập) | Quản trị viên (Admin — Dự tính) |
|---|:---:|:---:|:---:|
| Xem Landing Page, danh sách & chi tiết sản phẩm | Có | Có | Có |
| Xem lịch rảnh công khai của người bán (ẩn TKB cá nhân) | Có | Có | Có |
| Đăng bài bán / Đổi / Free / Nhu cầu tìm mua | Yêu cầu đăng nhập (Overlay) | Có | Chỉ quản trị |
| Đặt câu hỏi công khai, nhắn tin, hẹn gặp, xem thông báo | Yêu cầu đăng nhập (Overlay) | Có | Xử lý vi phạm |
| Đánh giá người bán sau giao dịch hoàn tất | Không | Có (chỉ Người mua) | Ẩn đánh giá spam |
| Quản lý danh mục môn học, duyệt báo cáo, khóa tài khoản | Không | Không | Có |

---

## 5. Vòng đời Giao dịch & Đồng bộ Trạng thái

```mermaid
stateDiagram-v2
    [*] --> Moi: "Người mua bấm Liên hệ"
    Moi --> ChoXacNhan: "Người mua gửi Hẹn gặp"
    ChoXacNhan --> Moi: "Người mua Hủy yêu cầu"
    ChoXacNhan --> TuChoi: "Người bán Từ chối"
    ChoXacNhan --> DangGiaoDich: "Người bán Xác nhận (Khóa & Ẩn bài đăng)"
    DangGiaoDich --> HoanTat: "Hai bên xác nhận Đã trao/Đã nhận (hoặc Auto-complete 48h)"
    DangGiaoDich --> DaHuy: "Một bên Hủy + chọn lý do (Mở bán lại bài đăng)"
    TuChoi --> [*]
    HoanTat --> [*]
    DaHuy --> [*]
```

| Trạng thái Giao dịch | Trạng thái Bài đăng | Thanh ghim trong khung chat | Thao tác chính |
|---|---|---|---|
| **Mới** | `AVAILABLE` | Nhãn `Mới` + nút **Hẹn gặp** (Người mua) | Nhắn tin, gửi Hẹn gặp |
| **Chờ xác nhận** | `AVAILABLE` | Người mua: **Hủy yêu cầu**; Người bán: **Xác nhận / Từ chối** | Chờ phản hồi |
| **Đang giao dịch** | `RESERVED` (Ẩn khỏi danh sách) | Người mua: **Đã nhận hàng / Hủy**; Người bán: **Hẹn giờ / Đã trao hàng / Hủy** | Khóa nút ở mọi box chat khác (`BR-09`) |
| **Hoàn tất** | `SOLD` / `EXCHANGED` | Tự biến mất | Mở nút **Đánh giá** (chỉ Người mua, `BR-12`) |
| **Đã hủy** | Quay lại `AVAILABLE` | Tự biến mất (ghi lịch sử kèm lý do) | Tự mở khóa nút ở các box chat khác |

---

## 6. Quy tắc Nghiệp vụ Cốt lõi (Business Rules)

* **BR-01 (Xác thực nội bộ UIT):** Chỉ chấp nhận email `@gm.uit.edu.vn` có xác thực OTP (hiệu lực 5 phút).
* **BR-02 (Danh mục 2 cấp & Template động):** 3 danh mục cha (`BOOK`, `PRINTED_DOC`, `DEVICE`) tự động đổi bộ thuộc tính tình trạng tương ứng.
* **BR-03 (Bài Combo):** Cho phép chọn nhiều danh mục con, dùng đánh giá tình trạng tổng thể.
* **BR-04 (Bài Free / Tặng):** Tự động khóa `price = 0 đ` và gắn nhãn `Free`.
* **BR-05 (Thẻ sản phẩm ngoài danh sách):** Hiển thị tối đa 2 nhãn tình trạng chính + badge `+{n}`; ẩn năm xuất bản/phiên bản ngoài thẻ.
* **BR-06 (Ưu tiên lọc đa danh mục):** Khi lọc ≥ 2 danh mục, ưu tiên bài `Combo` khớp đủ trước bài lẻ.
* **BR-07 (Chấm điểm khớp nhu cầu):** Tổng trọng số 100%: **Chi phí (30%)**, **Ghi chú (20%)**, **Độ mới (15%)**, **Địa điểm (15%)**, **Lịch rảnh (10%)**, **Gáy sách (5%)**, **Phiên bản (5%)**; tự gắn nhãn *Khớp đổi 2 chiều* nếu trùng sách trong Quầy của tôi.
* **BR-08 (Gợi ý giá tham khảo):** Tính Thấp nhất / Trung vị / Cao nhất từ giao dịch hoàn tất 90 ngày gần nhất; nếu `< 3` mẫu trả về `fallback: true` (50%–70% giá gốc).
* **BR-09 (Khóa 1 bán – N mua):** Tại 1 thời điểm, 1 bài đăng chỉ có tối đa 1 giao dịch `IN_PROGRESS`; khi chốt tự ẩn bài và khóa các box chat khác; khi Đổi sách 2 chiều thì khóa & mở đồng thời cả 2 bài.
* **BR-10 (Chống treo giao dịch):** Tự động hoàn tất sau **48 giờ** kể từ khi 1 bên đã xác nhận nếu bên kia không Hủy/Báo cáo *(dự tính chạy qua `pg_cron`)*.
* **BR-11 (Riêng tư Thời khóa biểu):** Tách `PRIVATE_CLASS` và `FREE_PUBLIC` ở tầng DB/RLS; mọi API và chế độ xem công khai chỉ trả về `FREE_PUBLIC`.
* **BR-12 (Đánh giá):** Chỉ Người mua trong giao dịch `COMPLETED` được đánh giá Người bán (1 lần, trong vòng 7 ngày).

---

## 7. Cấu trúc Danh mục 2 cấp & Template Tình trạng

| Danh mục cha (`template_type`) | Danh mục con | Trường đánh giá tình trạng |
|---|---|---|
| **1. Sách & Giáo trình** (`BOOK`) | Sách giáo trình; Sách tham khảo; Sách ngoại ngữ | Độ mới (`100%` / `90-99%` / `70-89%` / `Dưới 70%`); Mức ghi chú (`Không có` / `Ít` / `Nhiều`); Gáy sách (`Nguyên vẹn` / `Hơi cong` / `Bung gáy`); Phiên bản (tùy chọn). |
| **2. Tài liệu in & Ôn thi** (`PRINTED_DOC`) | Đề thi & Đề cương; Slide & Bài giảng; Tài liệu khác | Chất lượng bản in (`Rõ nét` / `Hơi mờ`); Màu sắc (`Trắng đen` / `In màu`); Tình trạng giấy (`Nguyên vẹn` / `Rách nhẹ` / `Cong mép`); Mức ghi chú *(bỏ trường Gáy sách)*. |
| **3. Dụng cụ & Thiết bị** (`DEVICE`) | Máy tính cầm tay; Chuột; Khác | Độ mới ngoại hình; Tình trạng hoạt động (`Bình thường` / `Lỗi nhẹ`); Phụ kiện (`Đầy đủ` / `Thiếu`). |

---

## 8. Hạng mục dự tính triển khai tiếp theo (Roadmap)
1. Kết nối project **Supabase** thật (chạy migration SQL + thêm trigger đồng bộ `auth.users` → `public.users`, bật gửi email OTP thật và upload ảnh lên Supabase Storage).
2. Bật **Supabase Realtime** thay thế kịch bản chat/thông báo mô phỏng hiện tại và cấu hình `pg_cron` cho `BR-10` (auto-complete 48h).
3. Xây dựng giao diện **Admin** duyệt báo cáo vi phạm (`reports`) và quản lý danh mục môn học UIT.
4. Nghiên cứu tích hợp mô hình AI thật vào thư mục `ai_service/` (gợi ý tình trạng sách từ ảnh chụp & tối ưu matching).
