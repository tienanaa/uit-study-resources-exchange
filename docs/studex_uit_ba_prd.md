# TÀI LIỆU PHÂN TÍCH NGHIỆP VỤ & ĐẶC TẢ SẢN PHẨM (PRD / BA SPEC)
## DỰ ÁN: STUDEX UIT — NỀN TẢNG MUA, BÁN VÀ TRAO ĐỔI HỌC LIỆU CŨ CHO SINH VIÊN UIT

---

## 1. Thông tin tài liệu (Document Control)

| Thuộc tính | Chi tiết |
|---|---|
| **Tên dự án** | Studex UIT (`uit-study-resources-exchange` — Web Application) |
| **Phiên bản** | v1.1 (Đồng bộ hiện trạng mã nguồn `uit-study-resources-exchange` ngày 26/12/2026) |
| **Trạng thái** | In Progress – Mới khởi tạo khung dự án (Scaffolding), chưa triển khai nghiệp vụ |
| **Người lập** | Business Analyst (BA) |
| **Đối tượng đọc** | Product Owner, UI/UX Designer, Frontend/Backend Dev, QA/QC |
| **Tài liệu liên quan** | Báo cáo Tư duy Thiết kế IE310; [Figma Prototype](https://www.figma.com/design/702XgPkrGrPfCD57byEwMa/ie310?node-id=199-390); `studex_uit_system_architecture.md` |

---

## 2. Tổng quan & Mục tiêu kinh doanh (Product Overview & KPIs)

### 2.1. Bài toán & Giá trị cốt lõi
Sinh viên UIT hiện mua bán, trao đổi học liệu cũ tự phát trên các nhóm Facebook dẫn đến 4 nỗi đau chính (từ khảo sát $n=81$ và phỏng vấn sâu 10 SV):
1. **Đứt gãy cung – cầu:** Bài đăng phân tán, nhanh trôi (51,6%), khó tìm đúng mã môn (53,1%).
2. **Rào cản đăng bán:** Ngại chụp ảnh, ngại định giá, mất công trả lời tin nhắn lặp lại (35,9%).
3. **Thiếu minh bạch & niềm tin:** Bài ẩn danh, giấu giá, 26,6% từng gặp sách không đúng mô tả.
4. **Khó hẹn giao nhận:** Lệch lịch học giữa các lớp khiến 37,5% khó sắp xếp thời gian gặp trực tiếp tại trường.

**Studex UIT** giải quyết bằng nền tảng nội bộ xác thực sinh viên UIT, chuẩn hóa thông tin học liệu theo mã môn & danh mục, hỗ trợ gợi ý giá, khớp nhu cầu hai chiều và hẹn giao nhận theo khung giờ rảnh giữa các tiết học.

### 2.2. Chỉ số đo lường thành công (Success Metrics / KPIs)

| Nhóm chỉ số | Chỉ số cụ thể | Mục tiêu (6 tháng đầu sau Go-live) |
|---|---|---|
| **Tăng trưởng** | Số tài khoản SV UIT xác thực (MAU) | $\ge 1.500$ sinh viên |
| **Thanh khoản** | Tỷ lệ bài đăng được giao dịch thành công trong 14 ngày | $\ge 45\%$ |
| **Hiệu quả đăng bán** | Thời gian trung bình hoàn thành biểu mẫu đăng bán | $< 3$ phút |
| **Trải nghiệm giao nhận** | Tỷ lệ giao dịch hoàn tất so với tổng số lịch hẹn đã xác nhận | $\ge 80\%$ |
| **Độ tin cậy** | Tỷ lệ giao dịch phát sinh báo cáo sai mô tả / bùng hẹn | $< 3\%$ |

---

## 3. Phạm vi dự án & Lộ trình phát hành (Scope – MoSCoW)

Để tránh phình phạm vi (*scope creep*) khi lập trình, các tính năng được phân tách rõ giữa **MVP (Phase 1)** và **Phase 2**:

| Hạng mục | MVP (Phase 1 – Must-have) | Phase 2 (Should/Could-have) | Ngoài phạm vi (Won't-have) |
|---|---|---|---|
| **Xác thực & Tài khoản** | Đăng ký/Đăng nhập email SV UIT (`@gm.uit.edu.vn`), Hồ sơ & Điểm đánh giá | Đồng bộ tự động TKB từ cổng đào tạo UIT | Thanh toán online / Ví điện tử trung gian |
| **Đăng bài & Danh mục** | 3 Danh mục cha + Template động; Hình thức Bán lẻ / Combo / Free / Đổi sách; Gợi ý giá tham khảo | Tích hợp AI gợi ý tình trạng từ ảnh chụp | Chấm độ mới riêng từng cuốn trong bài Combo |
| **Tìm kiếm & Chi tiết** | Lọc đa chọn (Mã môn, Danh mục, Tình trạng, Hình thức, Giá, Còn sách); Ưu tiên bài Combo khớp đủ; Hỏi đáp công khai | Tab riêng "Săn đồ 0đ" (Free) để đẩy tương tác | Bộ đếm lượt xem bài đăng |
| **Nhờ tìm sách & Matching** | Đăng nhu cầu mua/đổi theo mã môn; Hệ thống gợi ý theo trọng số (`% phù hợp`) + Khớp đổi 2 chiều | Thông báo đẩy (Web Push / Mobile App) | — |
| **Nhắn tin & Giao dịch** | Chat gắn thẻ SP (1-1); Vòng đời 4 giai đoạn; Khóa nút khi 1 bán – $N$ mua; Lịch rảnh ẩn TKB; Đánh giá sau giao nhận | Thanh ghim gộp nhiều giao dịch trong cùng 1 khung chat | Giao hàng qua đơn vị vận chuyển bên thứ 3 |
| **Quản trị & An toàn** | Báo cáo bài đăng/người dùng; Admin ẩn bài, khóa tài khoản vi phạm | Điểm uy tín tự động trừ khi bùng hẹn nhiều lần | — |

### 3.1. Đối chiếu Hiện trạng Mã nguồn Thực tế (`uit-study-resources-exchange`)

> [!IMPORTANT]
> Tại thời điểm đối chiếu (commit `e7ed411` trên nhánh `main`), dự án đang ở giai đoạn **khởi tạo khung thư mục (scaffolding)**. Chưa có màn hình UI hoàn chỉnh, API endpoint, hay migration SQL nào được triển khai trong mã nguồn.

| Phân hệ / Hạng mục | Trạng thái thực tế | Chi tiết trong mã nguồn hiện tại |
|---|---|---|
| **Hạ tầng Frontend** | Đang làm (Khung) | Đã cài **React 19 + Vite 8 + React Router DOM 7** (JSX, CSS thuần). `App.jsx` & `main.jsx` mới chỉ là mã thử nghiệm cơ bản. |
| **Hạ tầng Backend** | Đang làm (Khung) | Đã cài **Express 5 + CORS + `@supabase/supabase-js`**, đã tạo `backend/.env` (`SUPABASE_URL`, `SUPABASE_KEY`). `server.js`, `config/supabase.js`, `controllers/`, `routes/` đều đang trống (`0 bytes`). |
| **Database (Supabase)** | Chưa đồng bộ vào repo | Kết nối qua Supabase nhưng **chưa có file SQL schema / migration** trong repository. |
| **AI Service (`ai_service/`)** | Mới tạo thư mục | Đã tách thư mục `ai_service/` (hiện chỉ có `.gitkeep`) — cần chốt rõ phạm vi dùng ở MVP hay Phase 2. |
| **Epic 1: Auth & Hồ sơ** | Mới tạo file rỗng | Đã tạo `Login.jsx`, `Register.jsx`, `Profile.jsx` (`0 bytes`). Chưa có màn hình/component Lịch rảnh riêng (dự kiến gộp trong `Profile.jsx`). |
| **Epic 2: Đăng bài & Gợi ý giá** | Mới tạo file rỗng | Đã tạo `Composer.jsx` (`0 bytes`), `MyProducts.jsx` (`0 bytes`). Chưa có logic form 4 bước và gợi ý giá. |
| **Epic 3: Tìm kiếm & Chi tiết** | Mới tạo file rỗng | Đã tạo `Home.jsx`, `ProductDetail.jsx`, `ProductCard.jsx`, `Navbar.jsx`, `Footer.jsx`, `Guide.jsx` (`0 bytes`). |
| **Epic 4: Nhờ tìm sách & Matching** | Chưa làm | Chưa có file page/component hoặc route nào cho `Demands` / `Matching`. |
| **Epic 5: Chat & Giao dịch 4 giai đoạn** | Chưa làm / **Lệch hướng** | Chưa có trang Chat/Transactions; **tuy nhiên** trong `frontend/src/pages/` lại đang có `Cart.jsx`, `Checkout.jsx`, `OrderSuccess.jsx` (mô hình giỏ hàng TMĐT, trái với luồng Chat & Hẹn gặp trực tiếp trong PRD). |
| **Epic 6: Đánh giá & Quản trị** | Chưa làm | Chưa có màn hình Đánh giá sau giao dịch, Báo cáo vi phạm và trang Admin. |

---

## 4. Vai trò & Ma trận Phân quyền (User Roles & RBAC)

| Chức năng | Khách vãng lai (Guest) | Sinh viên UIT (Đã xác thực) | Quản trị viên (Admin/Mod) |
|---|:---:|:---:|:---:|
| Xem danh sách & chi tiết sản phẩm | Có | Có | Có |
| Tìm kiếm & lọc sản phẩm | Có | Có | Có |
| Xem lịch rảnh công khai của người bán | Có (ẩn tên chi tiết) | Có | Có |
| Đăng bài bán / Đổi / Free / Nhờ tìm sách | Không | Có | Không (chỉ quản trị) |
| Đặt câu hỏi công khai dưới bài đăng | Không | Có | Có (xóa câu hỏi vi phạm) |
| Nhắn tin, gửi Hẹn gặp, Xác nhận giao dịch | Không | Có | Không |
| Đánh giá người bán sau giao dịch hoàn tất | Không | Có (chỉ Người mua) | Ẩn đánh giá spam |
| Báo cáo bài đăng / người dùng vi phạm | Không | Có | Xử lý báo cáo |
| Quản lý danh mục môn học & khóa tài khoản | Không | Không | Có |

---

## 5. Sơ đồ Luồng Nghiệp vụ & Vòng đời Trạng thái

### 5.1. Vòng đời Trạng thái Giao dịch & Tác động lên Bài đăng (State Machine)

```mermaid
stateDiagram-v2
    [*] --> Moi: "Người mua bấm Liên hệ"
    Moi --> ChoXacNhan: "Người mua gửi Hẹn gặp"
    ChoXacNhan --> Moi: "Người mua Hủy yêu cầu"
    ChoXacNhan --> TuChoi: "Người bán bấm Từ chối"
    ChoXacNhan --> DangGiaoDich: "Người bán bấm Xác nhận (Khóa & Ẩn bài đăng)"
    DangGiaoDich --> HoanTat: "Hai bên xác nhận Đã trao/Đã nhận (hoặc Auto-complete 48h)"
    DangGiaoDich --> DaHuy: "Một trong hai bên bấm Hủy + nhập lý do (Mở bán lại bài đăng)"
    TuChoi --> [*]
    HoanTat --> [*]
    DaHuy --> [*]
```

### 5.2. Bảng đồng bộ trạng thái giữa Giao dịch (`Transaction`) và Bài đăng (`Listing`)

| Trạng thái Giao dịch | Trạng thái Bài đăng | Hiển thị trên danh sách | Thanh ghim trên khung chat | Thao tác cho phép |
|---|---|---|---|---|
| **Mới** | `AVAILABLE` (Còn sách) | Hiển thị | Nhãn `Mới` + nút **Hẹn gặp** (Người mua) | Nhắn tin, gửi Hẹn gặp |
| **Chờ xác nhận** | `AVAILABLE` (Còn sách) | Vẫn hiển thị | Nhãn `Chờ xác nhận`: Người mua có nút **Hủy yêu cầu**; Người bán có **Xác nhận / Từ chối** | Chờ phản hồi |
| **Đang giao dịch** | `RESERVED` (Đang giao dịch) | **Ẩn khỏi danh sách** | Nhãn `Đang giao dịch`: Người mua có **Đã nhận hàng / Hủy**; Người bán có **Đã trao hàng / Hủy** | Khóa nút Hẹn gặp ở mọi box chat khác có gắn SP này |
| **Hoàn tất** | `SOLD` / `EXCHANGED` | **Ẩn vĩnh viễn** | **Tự biến mất** (chỉ giữ thẻ lịch sử `Hoàn tất` trong chat) | Người mua được bấm **Đánh giá** (1 lần) |
| **Đã hủy** | Quay lại `AVAILABLE` | **Hiển thị lại** | **Tự biến mất** (giữ thẻ lịch sử `Đã hủy` kèm lý do) | Tự mở khóa nút Hẹn gặp ở các box chat khác |

### 5.3. Luồng Đổi sách 2 chiều (Exchange Flow)

```mermaid
flowchart TD
    A["Người A xem bài Đổi sách của Người B (Sách Y)"] --> B["Người A bấm Liên hệ trao đổi và chọn Sách X từ Quầy của mình"]
    B --> C["Khung chat gắn cặp thẻ: Sách X <-> Sách Y"]
    C --> D["Người A gửi yêu cầu Hẹn gặp đổi sách"]
    D --> E{"Người B xác nhận?"}
    E -- "Từ chối" --> F["Thông báo Từ chối, cả 2 bài vẫn AVAILABLE"]
    E -- "Xác nhận" --> G["Khóa & Ẩn đồng thời cả Sách X và Sách Y (RESERVED)"]
    G --> H{"Giao nhận tại trường?"}
    H -- "Cả 2 xác nhận xong" --> I["Cả Sách X và Sách Y chuyển sang EXCHANGED (Hoàn tất)"]
    H -- "Hủy giao dịch" --> J["Cả Sách X và Sách Y quay lại AVAILABLE"]
```

---

## 6. Quy tắc Nghiệp vụ (Business Rules – BR)

* **BR-01 (Xác thực nội bộ UIT):** Chỉ cho phép đăng ký bằng email sinh viên UIT (`@gm.uit.edu.vn`) có xác thực qua mã OTP gửi về email (hiệu lực 5 phút, tối đa 5 lần gửi lại/giờ). Mỗi email chỉ gắn với 1 tài khoản duy nhất.
* **BR-02 (Cấu trúc Danh mục 2 cấp & Template động):** Hệ thống gồm 3 Danh mục cha và các Danh mục con (chi tiết tại Mục 7). Khi người bán chọn danh mục, biểu mẫu tự động hiển thị bộ trường đánh giá tình trạng tương ứng.
* **BR-03 (Quy tắc Bài Combo):**
  * Một bài đăng hình thức `Combo` cho phép chọn nhiều danh mục con.
  * Tên bài tự động gợi ý theo mã môn nếu người bán chọn mã môn; cho phép sửa tay tự do.
  * Do không khả thi để chấm tình trạng riêng từng cuốn trong Combo, bài Combo sử dụng **bộ đánh giá tình trạng tổng thể** (Độ mới chung + Mức ghi chú chung) và người bán liệt kê chi tiết các món vào ô Mô tả.
* **BR-04 (Quy tắc Bài tặng / Free):** Khi người bán chọn hình thức `Free / Tặng`, ô nhập giá tự động khóa về `0 đ` và gắn nhãn `Free`.
* **BR-05 (Hiển thị thẻ sản phẩm ngoài danh sách):** Mỗi thẻ bài chỉ hiển thị tối đa **2 nhãn tình trạng quan trọng nhất**; các nhãn còn lại gom thành badge `+{n}` (VD: `Mới 90-99%` `Ít ghi chú` `+2`). Trường *Phiên bản / Năm xuất bản* không hiện ngoài thẻ, chỉ hiện trong trang chi tiết.
* **BR-06 (Thứ tự ưu tiên khi lọc đa danh mục):** Khi người mua chọn $\ge 2$ danh mục trong bộ lọc, kết quả sắp xếp ưu tiên: **(1)** Các bài `Combo` chứa đủ tất cả danh mục đã chọn → **(2)** Các bài lẻ khớp từng danh mục.
* **BR-07 (Quy tắc Nhờ tìm sách & Chấm điểm khớp):**
  * 1 yêu cầu *Nhờ tìm sách* cho phép chọn nhiều danh mục trong **cùng 1 mã môn học**. Nếu tìm nhiều môn khác nhau, người dùng tạo từng yêu cầu riêng.
  * Điểm phù hợp (`%`) tính theo 7 tiêu chí với tổng trọng số 100%: **Chi phí (30%)**, **Mức ghi chú (20%)**, **Độ mới (15%)**, **Địa điểm hẹn (15%)**, **Lịch rảnh trùng (10%)**, **Tình trạng gáy (5%)**, **Phiên bản (5%)**.
  * Nếu bài đăng có hình thức `Đổi sách` khớp sách đang có trong *Quầy của tôi* của người mua, hệ thống tự gắn nhãn nổi bật **`Khớp đổi 2 chiều`**.
* **BR-08 (Quy tắc Gợi ý giá tham khảo):**
  * Tính 3 mốc **Thấp nhất – Trung vị – Cao nhất** dựa trên các giao dịch đã `Hoàn tất` trong **90 ngày gần nhất** có cùng `Mã môn` + `Danh mục` + `Mức độ mới tương đương`.
  * **Fallback (khi dữ liệu ít):** Nếu có $< 3$ giao dịch hoàn tất thỏa điều kiện, không hiển thị 3 mốc giá giả lập mà hiển thị thông báo *"Chưa đủ dữ liệu giao dịch cho môn này (gợi ý tham khảo: 50%–70% giá gốc)"*.
* **BR-09 (Xử lý xung đột 1 Người bán – $N$ Người mua):**
  * Nhiều người mua có thể cùng nhắn tin và gửi yêu cầu `Hẹn gặp` cho 1 bài đăng khi bài vẫn đang `AVAILABLE`.
  * Ngay tại thời điểm Người bán bấm **Xác nhận** với Người mua A, Backend thực thi khóa giao dịch (Database Transaction Lock): bài chuyển sang `RESERVED`, các yêu cầu `Chờ xác nhận` khác tự chuyển sang trạng thái tạm khóa, thanh ghim ở box chat của Người mua B, C biến mất và hiển thị thông báo hệ thống: *"Sản phẩm này đang giao dịch với người khác"*.
  * Nếu giao dịch với A bị **Hủy**, bài quay lại `AVAILABLE` và box chat của B, C tự mở khóa lại nút `Hẹn gặp` kèm thông báo *"Sản phẩm đã mở bán lại"*.
* **BR-10 (Xác nhận hoàn tất & Chống treo giao dịch):**
  * Giao dịch hoàn tất ngay khi cả 2 bên cùng bấm xác nhận (`Đã trao hàng` + `Đã nhận hàng`).
  * **Auto-complete:** Nếu 1 bên đã bấm xác nhận và bên kia không thao tác (cũng không bấm Hủy/Báo cáo) sau **48 giờ**, hệ thống tự động chuyển giao dịch sang `Hoàn tất`.
* **BR-11 (Bảo vệ quyền riêng tư Thời khóa biểu):** Các ô tiết học cá nhân (màu xám) chỉ phục vụ hiển thị nội bộ cho chủ tài khoản khi chọn lịch rảnh. API trả dữ liệu hồ sơ người bán ra ngoài **chỉ trả về mảng khung giờ rảnh (màu xanh)** và danh sách điểm hẹn ưu tiên.
* **BR-12 (Đánh giá & Chống gian lận):** Chỉ Người mua trong giao dịch ở trạng thái `Hoàn tất` mới được đánh giá Người bán (1 lần/giao dịch, trong vòng 7 ngày kể từ khi hoàn tất, gồm sao `1–5`, thẻ khen nhanh và nhận xét tự do).

---

## 7. Cấu trúc Danh mục & Template Động (Data Schema)

### 7.1. Danh mục 2 cấp & Bộ thuộc tính tình trạng

| Danh mục cha | Danh mục con | Các trường trong Template tình trạng |
|---|---|---|
| **1. Sách & Giáo trình** | Sách giáo trình; Sách tham khảo; Sách ngoại ngữ | • Độ mới: `100%` / `90-99%` / `70-89%` / `Dưới 70%`<br>• Mức ghi chú: `Không ghi chú` / `Ít đánh dấu` / `Nhiều ghi chú`<br>• Checkbox: `Ghi chú có giá trị` (tùy chọn)<br>• Tình trạng gáy sách: `Nguyên vẹn` / `Hơi lỏng` / `Bung gáy`<br>• Phiên bản / Năm XB: *(nhập tay, tùy chọn)* |
| **2. Tài liệu in & Ôn thi** | Đề thi & Đề cương; Slide & Bài giảng; Tài liệu khác | • *(Bỏ trường Gáy sách)*<br>• Chất lượng bản in: `Rõ nét` / `Hơi mờ`<br>• Màu sắc: `In trắng đen` / `In màu`<br>• Tình trạng giấy: `Nguyên vẹn` / `Rách nhẹ` / `Cong mép`<br>• Mức ghi chú: `Không ghi chú` / `Ít đánh dấu` / `Nhiều ghi chú` |
| **3. Dụng cụ & Thiết bị học tập** | Máy tính cầm tay; Chuột; Khác | • Độ mới ngoại hình: `100%` / `90-99%` / `70-89%` / `Dưới 70%`<br>• Tình trạng hoạt động: `Bình thường` / `Lỗi nhẹ` *(bắt buộc nhập mô tả nếu chọn Lỗi nhẹ)*<br>• Phụ kiện: `Đầy đủ` / `Thiếu` *(nhập mô tả nếu chọn Thiếu)*<br>• Checkbox tùy chọn: `Còn hộp / tem chính hãng / bảo hành`; `Cho phép test trực tiếp khi hẹn gặp` |

### 7.2. Quy chuẩn ảnh tải lên theo loại sản phẩm
* Tối thiểu **2 ảnh**, tối đa **6 ảnh** (định dạng JPG/PNG/WebP, $\le 5\text{ MB}$/ảnh).
* Gợi ý khung chụp ngay trong form: Với Sách → *Bìa trước, Bìa sau, 1 trang có ghi chú/gáy sách*; Với Thiết bị → *Toàn cảnh, Màn hình/mặt hoạt động, Phụ kiện*.

---

## 8. Product Backlog: Epics, User Stories & Acceptance Criteria

### Epic 1: Xác thực & Hồ sơ Lịch rảnh *(Trạng thái: Mới tạo file rỗng `Login.jsx`, `Register.jsx`, `Profile.jsx`)*
* **US-1.1 (Đăng ký bằng email UIT):** *Là một Sinh viên UIT, tôi muốn đăng ký bằng email `@gm.uit.edu.vn` và mã OTP, để đảm bảo cộng đồng giao dịch chỉ gồm sinh viên trong trường.*
  * **AC:** Từ chối mọi email khác đuôi `@gm.uit.edu.vn` với thông báo rõ ràng; OTP 6 số có hiệu lực 5 phút; đăng ký thành công tự tạo Hồ sơ cơ bản.
* **US-1.2 (Thiết lập & Xem trước lịch rảnh):** *Là một Người dùng, tôi muốn chọn nhiều khung giờ rảnh theo tiết học UIT và điểm hẹn ưu tiên, để hẹn gặp thuận tiện mà không lộ thời khóa biểu cá nhân.*
  * **AC:** Hỗ trợ click/kéo chọn nhiều khung giờ trên lưới Thứ 2 – CN; có nút **Xem trước người mua sẽ thấy** chỉ hiện khung xanh & điểm hẹn; bấm **Lưu lịch** hiển thị trạng thái *"Đã lưu"* và tự động áp dụng cho các bài đăng mới.

### Epic 2: Đăng bài bán & Gợi ý giá *(Trạng thái: Mới tạo file rỗng `Composer.jsx`, `MyProducts.jsx`)*
* **US-2.1 (Đăng bài bằng Template 4 bước):** *Là một Người bán, tôi muốn đăng bài bằng biểu mẫu chọn sẵn theo danh mục, để hoàn thành trong dưới 3 phút mà vẫn đủ thông tin minh bạch.*
  * **AC:** Bước 1 chọn Hình thức (`Bán lẻ`/`Combo`/`Free`/`Đổi sách`) + Mã môn + Danh mục; Bước 2 tự render đúng Template theo BR-02/BR-03 + tải ảnh; Bước 3 nhập giá (khóa `0 đ` nếu chọn `Free`) hoặc chọn sách muốn đổi; Bước 4 dùng lại lịch rảnh từ hồ sơ & xem trước thẻ bài trước khi đăng.
* **US-2.2 (Xem gợi ý giá & Cơ sở tính toán):** *Là một Người bán, tôi muốn xem 3 mốc giá tham khảo kèm giải thích cách tính, để định giá nhanh và hợp lý.*
  * **AC:** Hiển thị Thấp nhất / Trung vị / Cao nhất khi có $\ge 3$ giao dịch tương đồng trong 90 ngày; bấm vào mốc giá tự điền vào ô Giá bán; bấm nút *"Studex gợi ý giá như thế nào?"* mở popup giải thích số lượng mẫu & tiêu chí; hiển thị fallback theo BR-08 nếu thiếu dữ liệu.

### Epic 3: Tìm kiếm, Bộ lọc & Chi tiết sản phẩm *(Trạng thái: Mới tạo file rỗng `Home.jsx`, `ProductDetail.jsx`, `ProductCard.jsx`, `Guide.jsx`)*
* **US-3.1 (Tìm kiếm & Lọc đa tiêu chí):** *Là một Người mua, tôi muốn lọc học liệu theo mã môn, danh mục, tình trạng, hình thức và khoảng giá, để tìm đúng cuốn cần mua trong vài giây.*
  * **AC:** Hỗ trợ chọn nhiều danh mục; sắp xếp ưu tiên bài Combo khớp đủ theo BR-06; mặc định bật lọc `Chỉ hiện sách còn`; thẻ bài hiển thị tối đa 2 nhãn + `+{n}` theo BR-05.
* **US-3.2 (Xem chi tiết & Hỏi đáp công khai):** *Là một Người mua, tôi muốn xem đầy đủ tình trạng, ảnh chụp và hỏi đáp công khai dưới bài đăng, để không phải nhắn tin hỏi lại các câu trùng lặp.*
  * **AC:** Tách giao diện rõ giữa bài *Bán* và bài *Chỉ trao đổi* (hiển thị 2 phần *Sách mình đang có* và *Sách muốn nhận đổi*); mục *Hỏi đáp công khai* hiển thị cho mọi người và tách biệt hoàn toàn với nút *Liên hệ / Chat riêng*.

### Epic 4: Nhờ tìm sách & Matching tự động *(Trạng thái: Chưa triển khai)*
* **US-4.1 (Đăng nhu cầu & Nhận gợi ý theo trọng số):** *Là một Người mua, tôi muốn để lại yêu cầu tìm sách theo mã môn và tiêu chí ưu tiên, để hệ thống tự gợi ý bài đăng phù hợp và khớp đổi 2 chiều.*
  * **AC:** Form cho phép chọn 1 mã môn, nhiều danh mục, khoảng ngân sách từ–đến và mức ưu tiên tình trạng; khi có bài khớp, hiển thị thanh *Gợi ý theo nhu cầu* kèm `% phù hợp`, popup giải thích trọng số khi bấm icon `(i)` và nhãn `Khớp đổi 2 chiều` nếu trùng sách trong *Quầy của tôi*.

### Epic 5: Nhắn tin gắn thẻ & Quản lý Giao dịch *(Trạng thái: Chưa triển khai — Cần chốt lại với `Cart/Checkout/OrderSuccess`)*
* **US-5.1 (Chat gắn thẻ & Hẹn gặp 4 giai đoạn):** *Là một Người mua/Người bán, tôi muốn chốt lịch hẹn và xác nhận giao nhận ngay trong khung chat gắn thẻ sản phẩm, để theo dõi trạng thái rõ ràng.*
  * **AC:** Thực thi chính xác 5 trạng thái tại Mục 5.2; bấm Hủy giao dịch bắt buộc chọn/nhập lý do; khi Người bán xác nhận 1 người mua, mọi box chat khác có gắn sản phẩm đó tự khóa thao tác theo BR-09; tự động gỡ thanh ghim khi `Hoàn tất` hoặc `Đã hủy`.
* **US-5.2 (Quản lý Quầy của tôi & Lịch sử giao dịch):** *Là một Người dùng, tôi muốn xem tập trung sản phẩm đang bán, nhu cầu đang tìm và các giao dịch theo trạng thái, để quản lý dễ dàng.*
  * **AC:** Tách tab *Đang bán*, *Nhu cầu mua*, *Giao dịch* (lọc theo `Chờ xác nhận` / `Đang giao dịch` / `Hoàn tất` / `Đã hủy`).

### Epic 6: Đánh giá & Kiểm duyệt An toàn *(Trạng thái: Chưa triển khai)*
* **US-6.1 (Đánh giá người bán sau giao dịch):** *Là một Người mua, tôi muốn chấm điểm và gắn thẻ khen người bán sau khi nhận sách, để tạo cơ sở uy tín cho các sinh viên khác.*
  * **AC:** Chỉ mở nút *Đánh giá* khi giao dịch đạt `Hoàn tất` (theo BR-12); cập nhật điểm trung bình và số lượt đánh giá lên Hồ sơ người bán theo thời gian thực.
* **US-6.2 (Báo cáo vi phạm & Xử lý của Admin):** *Là một Người dùng, tôi muốn báo cáo bài đăng sai sự thật hoặc người dùng bùng hẹn, để Admin xử lý kịp thời.*
  * **AC:** Form báo cáo chọn lý do + đính kèm mô tả/ảnh; Admin có trang danh sách báo cáo để duyệt, ẩn bài đăng hoặc tạm khóa tài khoản vi phạm kèm thông báo lý do qua email.

---

## 9. Yêu cầu Phi chức năng (Non-Functional Requirements – NFR)

| Nhóm | Yêu cầu cụ thể |
|---|---|
| **Hiệu năng (Performance)** | Thời gian tải trang danh sách & kết quả lọc $< 1,5\text{ giây}$ (P95); Tin nhắn chat realtime có độ trễ $< 500\text{ ms}$; Hỗ trợ tối thiểu **500 người dùng đồng thời** (cao điểm đầu học kỳ). |
| **Bảo mật & Riêng tư** | Toàn bộ lưu lượng qua HTTPS/TLS; Mật khẩu băm bằng Argon2/bcrypt (qua Supabase Auth); Chống XSS, CSRF, SQL Injection; Áp dụng rate-limit cho API gửi OTP và đăng bài; Bảo mật tuyệt đối lịch học cá nhân theo BR-11. |
| **Độ tin cậy (Reliability)** | Uptime $\ge 99,5\%$ trong giai đoạn cao điểm đầu học kỳ (2 tuần đầu mỗi kỳ); Sao lưu Database tự động hàng ngày (RPO $\le 24\text{h}$). |
| **Tương thích (Compatibility)** | Responsive tốt trên Mobile Web (iOS Safari, Android Chrome — chiếm đa số sinh viên) và Desktop (Chrome, Edge, Safari). |

---

## 10. Danh mục câu hỏi cần chốt trước khi tiếp tục triển khai (Open Questions)

| ID | Câu hỏi cần chốt | Đề xuất của BA | Người quyết định |
|---|---|---|---|
| **OQ-01** | Thời gian tự động hoàn tất giao dịch (BR-10) nếu 1 bên quên bấm xác nhận nên là **48 giờ** hay **72 giờ**? | 48 giờ (có gửi nhắc nhở ở giờ thứ 24) | PO / Team |
| **OQ-02** | Có giới hạn số lượng bài đăng tối đa đang mở (`AVAILABLE`) cho mỗi sinh viên để chống thương lái/spam không? | Tối đa 20 bài đang mở / tài khoản | PO / Admin |
| **OQ-03** | Danh sách Mã môn học UIT sẽ lấy từ nguồn nào (nhập file CSV cố định đầu kỳ hay cho người dùng tự gõ môn mới)? | Admin import danh mục mã môn chuẩn UIT + cho phép chọn *"Môn khác"* | BA / Tech Lead |
| **OQ-04** | Có cần tích hợp thông báo qua Email khi có người gửi yêu cầu Hẹn gặp (tránh sinh viên không mở web bị lỡ hẹn) không? | **Nên có ở MVP** (rất ít công sức nhưng tăng mạnh tỷ lệ chốt đơn) | Tech Lead / PO |
| **OQ-05** | Trong `frontend/src/pages/` đang có sẵn `Cart.jsx`, `Checkout.jsx`, `OrderSuccess.jsx` theo luồng giỏ hàng TMĐT, trái với luồng Chat & Hẹn gặp trực tiếp (không thanh toán online) trong PRD. Nhóm giữ hay xóa 3 trang này? | **Xóa / thay thế** bằng `Messages.jsx` (Chat & Hẹn gặp) và `Demands.jsx` (Nhờ tìm sách) để bám đúng PRD & Figma | PO / Frontend |
| **OQ-06** | Repository đã tách sẵn thư mục `ai_service/`. Nhóm dự kiến đưa tính năng AI nào (gợi ý giá, chấm tình trạng ảnh, hay gợi ý matching) vào MVP hay để Phase 2? | Để khung chờ cho Phase 2 hoặc dùng cho gợi ý bài đăng/matching đơn giản nếu đủ thời gian | Tech Lead / AI |
| **OQ-07** | Database trên Supabase đã được tạo bảng thủ công trên Dashboard chưa? Cần lưu file SQL migration vào repo để cả nhóm đồng bộ. | Xuất schema hiện có (nếu đã tạo) hoặc chạy SQL migration từ tài liệu Kiến trúc vào `backend/supabase/migrations/` | Backend / Tech Lead |
