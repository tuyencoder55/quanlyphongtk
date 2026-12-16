# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Quản trị viên / Quản lý Bộ phận Thiết Kế (Admin):** Quản lý trực tiếp khoảng 15 nhân sự (gồm nhóm Thiết Kế `TK` và `CTP`) tại Công ty TNHH Bao Bì Lập Thịnh. Hằng ngày mở hệ thống để chấm công, theo dõi tăng ca, lập biểu báo cơm, xuất Excel/in A4 nộp kế toán và nhân sự, quản lý hồ sơ nhân viên và phân quyền tài khoản.
- **Thành viên Bộ phận Thiết Kế (Member):** Nhân viên trong phòng đăng nhập bằng tài khoản cá nhân để xem công, xem phiếu tăng ca, xem biểu báo cơm; một số thành viên được Admin cấp quyền `can_edit` / `can_delete` có thể hỗ trợ nhập liệu.

## Product Purpose

Công cụ nội bộ hợp nhất toàn bộ nghiệp vụ quản lý nhân sự vận hành hằng ngày và hằng tháng của Bộ phận Thiết Kế thay cho các file Excel rời rạc:
- Chấm công theo tháng bám sát bố cục bảng Excel song ngữ Việt–Trung gốc.
- Quản lý và in Giấy Đề Nghị Tăng Ca (kèm nhập liệu nhanh và quét AI).
- Lập và lưu trữ lịch sử Biểu Báo Cơm hằng ngày theo tháng/năm trên Cloud.
- Quản lý danh sách nhân viên song ngữ Việt–Trung và phân quyền truy cập.

Thành công nghĩa là quản lý và nhân viên có thể quét mắt nắm ngay tình hình trong ngày/tháng, nhập liệu nhanh gọn ít thao tác thừa, và in/xuất file chuẩn mẫu công ty mà không phải căn chỉnh thủ công lại trên Excel.

## Positioning

Hệ thống quản lý nội bộ may đo riêng cho quy trình và biểu mẫu song ngữ Việt–Trung của Bộ phận Thiết Kế — Công ty TNHH Bao Bì Lập Thịnh (gồm quy tắc công/tăng ca/nghỉ phép nửa buổi, quy tắc giờ Chủ Nhật, và biểu mẫu in A4 chuẩn form `QMS.GL-4005-1` và biểu báo cơm).

## Operating Context

- **Thiết bị chính:** Máy tính văn phòng (Desktop) là môi trường làm việc chủ yếu; điện thoại chỉ dùng để xem nhanh khi cần.
- **Ngôn ngữ:** Giao diện ứng dụng bằng tiếng Việt; các biểu mẫu bảng chấm công, giấy đề nghị tăng ca và biểu báo cơm giữ song ngữ Việt–Trung theo chuẩn công ty.
- **Đầu ra vật lý:** Thường xuyên in trực tiếp từ trình duyệt (khổ A4 ngang cho Bảng Chấm Công, A4 dọc 1 trang cho Giấy Đề Nghị Tăng Ca và Biểu Báo Cơm) và xuất file `.xlsx`.

## Capabilities and Constraints

- **Các màn hình chính:** Trang Chủ (Dashboard), Bảng Chấm Công, Đề Nghị Tăng Ca, Biểu Báo Cơm, Quản Lý Nhân Viên, Tài Khoản & Phân Quyền, và Đăng Nhập.
- **Chế độ hiển thị (Theme):** Hỗ trợ chuyển đổi giữa nền tối (Dark Mode) và nền sáng (Light Mode) để phù hợp thói quen của từng người dùng.
- **Ràng buộc tuyệt đối:**
  - Không thay đổi chức năng, logic nghiệp vụ, công thức tính công/tăng ca/báo cơm, hay cấu trúc cơ sở dữ liệu Supabase.
  - Giữ nguyên bố cục và cấu trúc biểu mẫu in A4 song ngữ Việt–Trung (`@media print`, cột sticky và cấu trúc 2 dòng Công/Tăng ca của Bảng Chấm Công, mẫu Giấy Đề Nghị Tăng Ca, mẫu Biểu Báo Cơm 1 trang A4).
  - Giao diện cần gọn, mật độ thông tin hợp lý, dễ quét mắt (chế độ Operate / Dashboard).

## Brand Commitments

- **Đơn vị:** Công ty TNHH Bao Bì Lập Thịnh (`立盛包装责任有限公司`) — Bộ phận Thiết Kế.
- **Tài sản thương hiệu:** Logo công ty tại `src/assets/logo/lapthinh.png` và `src/assets/logo/lapthinhBase64.js`.
- **Giọng điệu:** Tiếng Việt công sở rõ ràng, trực tiếp, không dùng thuật ngữ kỹ thuật gây khó hiểu cho người dùng không chuyên.

## Evidence on Hand

- Ứng dụng web đang vận hành thực tế với dữ liệu thật trên Supabase (`employees`, `timesheet_periods`, `timesheet_entries`, `overtime_entries`, `meal_entries`, `leave_types`, `profiles`).
- Logo công ty (`src/assets/logo/lapthinh.png`), đặc tả `SPEC.md`, và quy tắc bảng chấm công `.agents/rules/ui-ux.md`.

## Product Principles

1. **Quét mắt nhanh, ít nhiễu:** Ưu tiên cấu trúc bảng, thẻ số liệu và phân cấp chữ rõ ràng để nhìn lướt biết ngay trạng thái công, tăng ca, báo cơm.
2. **Thao tác mượt cho người dùng hằng ngày:** Giảm click thừa khi chấm công liên tục nhiều ô, chuyển tháng, hoặc lọc dữ liệu.
3. **Tin cậy và khớp chuẩn biểu mẫu:** Mọi dữ liệu hiển thị và bản in A4 phải chính xác, nhất quán với quy trình kế toán/nhân sự của công ty.
4. **Linh hoạt theo thói quen cá nhân:** Hỗ trợ cả Dark Mode và Light Mode dễ chịu cho mắt khi làm việc nhiều giờ trên màn hình desktop.

## Accessibility & Inclusion

- Đảm bảo độ tương phản chữ/nền dễ đọc cho cả hai chế độ nền tối và nền sáng (tối thiểu chuẩn WCAG AA cho chữ nội dung và bảng số liệu).
- Không chỉ dựa vào màu sắc để truyền đạt trạng thái (mã nghỉ phép, ngày Chủ Nhật, trạng thái lưu Cloud luôn đi kèm nhãn chữ/biểu tượng rõ ràng).
