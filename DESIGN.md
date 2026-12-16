---
name: "Hệ thống Quản lý Bộ phận Thiết Kế — Lập Thịnh"
description: "Hệ thống vận hành nội bộ cho Bộ phận Thiết Kế (Chấm công, Tăng ca, Báo cơm, Nhân sự) với bố cục gọn, dễ quét mắt và biểu mẫu in A4 song ngữ Việt–Trung."
colors:
  canvas-obsidian: "hsl(224, 71%, 4%)"
  surface-navy: "hsl(224, 71%, 6%)"
  surface-slate: "hsl(222, 47%, 11%)"
  border-steel: "hsl(216, 34%, 17%)"
  ink-ice: "hsl(213, 31%, 91%)"
  ink-muted: "hsl(215, 20%, 65%)"
  brand-azure: "hsl(210, 100%, 52%)"
  sunday-cerulean: "#0070c0"
  summary-rose: "#f43f5e"
  summary-sky: "#0284c7"
  leave-crimson: "#ef4444"
  leave-amber: "#eab308"
  leave-pewter: "#94a3b8"
  danger-maroon: "hsl(0, 63%, 31%)"
typography:
  display:
    fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  title:
    fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.35
  caption:
    fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.3
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "12px"
  2xl: "16px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.brand-azure}"
    textColor: "#ffffff"
    rounded: "{rounded.xl}"
    padding: "8px 14px"
  button-secondary:
    backgroundColor: "{colors.surface-slate}"
    textColor: "{colors.ink-ice}"
    rounded: "{rounded.xl}"
    padding: "8px 14px"
  card-panel:
    backgroundColor: "{colors.surface-navy}"
    textColor: "{colors.ink-ice}"
    rounded: "{rounded.2xl}"
    padding: "16px"
  input-field:
    backgroundColor: "{colors.surface-slate}"
    textColor: "{colors.ink-ice}"
    rounded: "{rounded.xl}"
    padding: "10px 16px"
---

# Design System: Hệ thống Quản lý Bộ phận Thiết Kế — Lập Thịnh

## Overview

**Creative North Star: "Bàn Điều Hành Xưởng In Sắc Nét" (The Precision Print-Shop Ledger)**

Giao diện hiện tại được xây dựng theo hướng dashboard nền tối (Dark Mode) đậm đặc thông tin trên nền xanh đen sâu (`canvas-obsidian`), nổi bật các khu vực thao tác bằng thẻ viền mảnh (`border-steel`) và điểm nhấn xanh dương sáng (`brand-azure`). Khi chuyển sang bản in A4, toàn bộ hệ thống tự động tách biệt hoàn toàn sang nền trắng tuyệt đối, chữ đen sắc nét và kẻ ô lưới chuẩn mực theo biểu mẫu song ngữ Việt–Trung của Công ty TNHH Bao Bì Lập Thịnh.

Hệ thống đang trong giai đoạn chuẩn hóa từ giao diện phát triển ban đầu lên trải nghiệm vận hành mượt mà hơn: cần tinh gọn khoảng cách, thống nhất phân cấp chữ và chuẩn bị đầy đủ token nền sáng (Light Mode) song song với nền tối (Dark Mode) theo nhu cầu sử dụng thực tế của từng nhân sự trong phòng.

**Key Characteristics:**
- Bố cục điều hướng trái thu gọn được (`64px` / `256px`) nhằm nhường tối đa chiều ngang cho Bảng Chấm Công 31 ngày.
- Hệ màu nghiệp vụ tách biệt rõ ràng giữa giao diện màn hình (tối sâu) và biểu mẫu in A4 (giấy trắng mực đen).
- Mã màu trạng thái chấm công bám sát quy ước Excel gốc (Chủ Nhật xanh dương, Phép năm đỏ, Phép thường vàng, Không phép xám).
- Hỗ trợ chuyển đổi qua lại giữa Dark Mode và Light Mode (đang là yêu cầu nâng cấp ở đợt làm mới giao diện này).

## Colors

Bảng màu hiện tại dùng nền xanh đen lạnh độ tương phản cao kết hợp một màu nhấn xanh dương chính và nhóm màu ngữ nghĩa riêng cho bảng chấm công.

### Primary
- **Brand Azure** (`hsl(210, 100%, 52%)`): Màu nhấn chính cho nút hành động chính, trạng thái đang chọn trên menu điều hướng, vòng focus của ô nhập liệu và đường liên kết nổi bật.

### Neutral
- **Canvas Obsidian** (`hsl(224, 71%, 4%)`): Nền tổng thể toàn ứng dụng ở chế độ Dark Mode.
- **Surface Navy** (`hsl(224, 71%, 6%)`): Nền các thẻ nội dung (`card`), sidebar, và hộp thoại (`popover`).
- **Surface Slate** (`hsl(222, 47%, 11%)`): Nền nút phụ (`secondary`), ô chọn tháng/năm, ô nhập liệu và vùng thông tin nhẹ (`muted`).
- **Border Steel** (`hsl(216, 34%, 17%)`): Đường viền khung thẻ, đường ngăn cách header/sidebar và viền ô input.
- **Ink Ice** (`hsl(213, 31%, 91%)`): Màu chữ chính cho tiêu đề và dữ liệu quan trọng.
- **Ink Muted** (`hsl(215, 20%, 65%)`): Màu chữ phụ cho nhãn mô tả, gợi ý và tiêu đề nhỏ.

### Semantic (Bảng Chấm Công & Cảnh Báo)
- **Sunday Cerulean** (`#0070c0`): Đánh dấu cột ngày Chủ Nhật trong Bảng Chấm Công.
- **Summary Rose** (`#f43f5e`): Cột tổng hợp "Tổng Ngày Thường".
- **Summary Sky** (`#0284c7`): Cột tổng hợp "Tổng ngày CN".
- **Leave Crimson** (`#ef4444`): Mã nghỉ Phép Năm (`PN`).
- **Leave Amber** (`#eab308`): Mã nghỉ Phép Thường (`PT`).
- **Leave Pewter** (`#94a3b8`): Mã nghỉ Không Phép (`KP`).
- **Danger Maroon** (`hsl(0, 63%, 31%)`): Hành động xóa hoặc cảnh báo lỗi nghiêm trọng.

### Named Rules
- **The Print-Ink Separation Rule.** Giao diện màn hình có thể linh hoạt giữa Dark Mode và Light Mode, nhưng mọi biểu mẫu trong `@media print` (Bảng Chấm Công, Giấy Đề Nghị Tăng Ca, Biểu Báo Cơm) bắt buộc giữ nền `#ffffff`, chữ `#000000` và viền `0.5pt solid #000000`.
- **The Excel-Anchor Color Rule.** Không thay đổi ý nghĩa màu của 3 mã nghỉ cơ bản (`PN` đỏ, `PT` vàng, `KP` xám) và cột Chủ Nhật (xanh dương) vì nhân sự trong phòng đã quen mắt nhận diện tức thì.

## Typography

**Display / Body / Label Fonts:** `'Plus Jakarta Sans', system-ui, -apple-system, sans-serif` — kiểu chữ hình học hiện đại, hỗ trợ đầy đủ dấu tiếng Việt rõ nét ở cỡ nhỏ (`11px–13px`). Số liệu trong bảng và phiếu báo cơm dùng `font-mono` để các chữ số thẳng hàng khi quét mắt theo cột. Bản in sử dụng `Arial` và `font-serif` cho các dòng chữ Hán trang trọng.

### Hierarchy
- **Display** (`700`, `24px / 1.5rem`, line-height `1.25`, tracking `-0.025em`): Tiêu đề màn hình đăng nhập hoặc tiêu đề nổi bật đầu trang.
- **Headline** (`700`, `20px / 1.25rem`, line-height `1.3`, tracking `-0.02em`): Tiêu đề chính của từng module (Trang Chủ, Bảng Chấm Công, Biểu Báo Cơm, Nhân Viên).
- **Title** (`600`, `16px / 1rem`, line-height `1.4`): Tiêu đề thẻ thống kê, tiêu đề modal và phân khu.
- **Body** (`400`, `14px / 0.875rem`, line-height `1.5`): Nội dung mặc định trong form, bảng nhân viên và mô tả.
- **Label** (`600`, `12px / 0.75rem`, line-height `1.35`): Nhãn ô nhập liệu, nút hành động, badge trạng thái và tiêu đề cột bảng.

## Layout

- **Cấu trúc khung ứng dụng:** Thanh điều hướng cố định bên trái (`256px` khi mở rộng, `80px` khi thu gọn trên desktop `lg: 1024px+`; dạng drawer trượt kèm lớp phủ mờ trên mobile), kết hợp thanh tiêu đề trên cùng (`64px`) và vùng nội dung chính cuộn độc lập.
- **Mật độ & nhịp khoảng cách:** Các khối nội dung lớn cách nhau `24px` (`space-y-6`), thanh công cụ và thẻ nội dung đệm `16px` (`p-4`), khoảng cách giữa các nút cùng nhóm là `8px` (`gap-2`).
- **Tối ưu bảng rộng:** Bảng Chấm Công sử dụng cuộn ngang độc lập với các cột định danh (`STT`, `Mã số`, `Họ tên`) ghim cố định bên trái (`sticky`), ưu tiên chiều rộng màn hình desktop.

## Elevation & Depth

Hệ thống chủ yếu phân tầng bằng chênh lệch sắc độ nền (`canvas-obsidian` → `surface-navy` → `surface-slate`) kết hợp đường viền mảnh `1px` (`border-steel`), hạn chế đổ bóng nặng trừ các lớp nổi (modal, popover, biểu mẫu giấy A4 mô phỏng trên nền tối).

- **Card Subtle:** `0 1px 2px rgba(0, 0, 0, 0.25)` — tạo tách bạch nhẹ cho thanh công cụ và thẻ bảng.
- **Modal / Sheet Lifted:** `0 20px 25px -5px rgba(0, 0, 0, 0.45)` — dành cho hộp thoại nhập liệu và tờ biểu mẫu giấy trắng (`OvertimeSheet`, `MealReportSheet`).
- **Primary Glow:** `0 10px 15px -3px rgba(37, 99, 235, 0.20)` — hiện dùng ở biểu tượng thương hiệu và một số nút nổi bật (cần tiết chế khi tinh gọn giao diện).

## Shapes

- **Bo góc thẻ & khung lớn:** `16px` (`rounded-2xl`) cho thẻ dashboard, thanh lọc, hộp thoại và tờ biểu mẫu trên màn hình.
- **Bo góc nút & ô nhập liệu:** `12px` (`rounded-xl`) cho nút bấm, ô chọn tháng/năm, ô tìm kiếm và nút điều hướng.
- **Bo góc chi tiết nhỏ:** `6px–8px` (`rounded-md` / `rounded-lg`) cho badge mã phép, nhãn song ngữ nhỏ và ô chọn nhanh.
- **Viền:** Chủ yếu dùng viền mảnh `1px` (`border-border/70` hoặc `border-border/80`); riêng bảng biểu mẫu in dùng viền đen `2px` ngoài khung và `1px` (`0.5pt` khi in) cho từng ô.

## Components

- **Primary Button:** Nút hành động chính trên thanh công cụ — bo góc `12px`, nền `brand-azure` (hoặc xanh lá `emerald-600` cho nút Xuất Excel), chữ trắng `12px` đậm `600`, đệm `8px 14px`, hover sáng hơn nhẹ.
- **Secondary Button:** Nút phụ (In Biểu A4, chuyển tháng, hủy) — bo góc `12px`, nền `surface-slate`, viền `border-steel`, chữ `ink-ice`, đệm `8px 14px`.
- **Card / Toolbar Panel:** Khung chứa bộ lọc hoặc thống kê — bo góc `16px`, nền `surface-navy`, viền `1px` `border-steel`, đệm `16px`.
- **Input & Select:** Ô nhập liệu và chọn kỳ — bo góc `12px`, nền `surface-slate`, viền `1px` `border-steel`, chữ `12px–14px`, trạng thái focus hiện vòng sáng `2px` màu `brand-azure`.
- **Sidebar Navigation:** Danh sách mục điều hướng dọc có icon `lucide-react` đi kèm nhãn tiếng Việt, mục đang mở có nền nhấn rõ ràng; hỗ trợ thu gọn chỉ còn icon trên desktop.
- **Paper Preview Sheet (Signature Component):** Khối mô phỏng tờ giấy A4 nền trắng chữ đen nằm giữa nền ứng dụng cho Giấy Đề Nghị Tăng Ca (`OvertimeSheet`) và Biểu Báo Cơm (`MealReportSheet`), cho phép nhập trực tiếp hoặc xem trước đúng bố cục in.

## Do's and Don'ts

### Do:
- **Do** giữ nguyên cấu trúc cột sticky, 2 dòng Công/Tăng ca và quy ước màu `PN` / `PT` / `KP` / Chủ Nhật của Bảng Chấm Công.
- **Do** sử dụng biến CSS semantic (`hsl(var(--background))`, `hsl(var(--card))`, `hsl(var(--foreground))`, `hsl(var(--border))`) thay vì mã màu cứng như `text-white` hay `bg-slate-900` để đảm bảo chuyển đổi mượt giữa Dark Mode và Light Mode.
- **Do** dùng chữ số đơn cách (`font-mono` / `tabular-nums`) cho mọi cột giờ công, số lượng cơm và mã nhân viên để dễ quét mắt theo chiều dọc.
- **Do** giữ nguyên toàn bộ quy tắc `@media print` đã căn chỉnh chuẩn 1 trang A4.

### Don't:
- **Don't** dùng hiệu ứng ánh sáng nhòe (`blur-3xl`), đổ bóng phát sáng quá tay hoặc gradient sặc sỡ trên nhiều nút cùng lúc gây rối mắt trên giao diện quản lý nội bộ.
- **Don't** dùng icon đứng một mình không có nhãn chữ (hoặc tooltip rõ ràng) ở các thao tác quan trọng.
- **Don't** thay đổi logic tính toán, cấu trúc dữ liệu Supabase, hoặc quy tắc in A4 khi chỉnh sửa giao diện.
