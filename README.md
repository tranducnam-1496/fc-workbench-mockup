# F88 Risk OS & FC Workbench — Bản Mockup Tương Tác cho Team

Bản mô phỏng giao diện tương tác tĩnh (không chứa dữ liệu khách hàng hay mã nguồn nội bộ) để đội ngũ QTRR trải nghiệm trực tiếp trên trình duyệt.

- **F88 Risk OS tổng thể (10 phân hệ · 10 hồi hoạt cảnh 60fps):** https://tranducnam-1496.github.io/fc-workbench-mockup/
- **Dự báo FC Workbench đầy đủ (3 bước Khối 5 · đồng bộ GitHub Primer + hoạt cảnh 60fps):** https://tranducnam-1496.github.io/fc-workbench-mockup/fc-workbench.html
- **Tài liệu Giới thiệu Tổng thể F88 Risk OS (PDF 16 trang · Concept Núi Lãng Lãng):** https://tranducnam-1496.github.io/fc-workbench-mockup/Tai_lieu_Gioi_thieu_F88_Risk_OS.pdf

## Điểm nổi bật trong bản cập nhật mới nhất
- **10 phân hệ bám sát khung 14 Khối**: `Tổng quan`, `Báo cáo & Tracking` (14 báo cáo, 7 Dashboard HTML, 6 insight cảnh báo), `Vận hành định kỳ` (5 luồng Daily + `Drilldown ngày` + Đầu tháng `M00–M20`), `Danh mục chuẩn` (139 chỉ số + cổng `Poli88`), `Dự báo`, `Giao việc`, `Phản biện` (7 trục), `Kho tri thức` (687 nút), `Xuất bản & Git`, `Quản trị`.
- **Đồng bộ trọn vẹn màn hình `Dự báo FC` (`fc-workbench.html`)**: dùng chung hệ thiết kế GitHub Primer, bộ icon nét mảnh thống nhất, thanh tiêu đề hoạt cảnh gọn nút xổ `⚙ ▾`, 7 hồi hoạt cảnh FC theo khung giờ/dịp lễ và ô lời thoại giấy ấm sắc nét.
- **10 hồi hoạt cảnh phim Núi Lãng Lãng 60fps**: tự động đổi bầu trời theo khung giờ thực (`Sáng / Trưa / Chiều / Tối`) và dịp lễ (`Giáng Sinh & Cuối năm`, `Tết Nguyên Đán`, `Trung Thu`, `Ngày lễ lớn`, `Hội Đầu tháng`, `Ngày thường`), có nút `⚙ ▾` mở tùy chỉnh hồi, chế độ `Ngẫu nhiên`, và ô lời thoại giấy ấm 100% rõ chữ.
- **Hỗ trợ liên kết trực tiếp từng tab (Deep-Link)**: ví dụ `?mod=reporting&tab=dashboards`, `?mod=ops&tab=drill`, `?mod=registry&tab=poli88`.
