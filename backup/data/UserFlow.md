1. Luồng Khám phá & Chuyển đổi Khách (Guest Exploration & Conversion Flow)
Bao gồm: UC.01, UC.02, UC.03, UC.04
    Bắt đầu: Khách (Guest) truy cập vào trang chủ hệ thống.
        Rẽ nhánh 1: Trải nghiệm Chatbot (UC.01)
            1, Khách mở giao diện Chatbot -> Nhập câu hỏi chung.
            2, [Kiểm tra hệ thống]: Số lượt chat còn <= 5?
                2.1, Có: AI trả lời -> Hệ thống trừ đi 1 lượt chat -> Cập nhật hiển thị số lượt còn lại.
                2.2, Không (Hết 5 lượt): Hệ thống chặn chat -> Hiển thị Popup Đăng ký/Đăng nhập (Chuyển sang Luồng Đăng nhập).
            3, [Ngoại lệ]: Khách hỏi thông tin cá nhân hóa -> AI từ chối khéo -> Yêu cầu đăng nhập.
        Rẽ nhánh 2: Tra cứu thông tin (UC.02)
            1, Khách vào trang "Tra cứu" -> Nhập từ khóa hoặc chọn bộ lọc (Năm, Khối thi).
            2, Hệ thống trả kết quả -> Khách xem thông tin đại chúng.
        Rẽ nhánh 3: Click vào tính năng khóa (UC.03)
            1, Khách nhấn vào tính năng nâng cao (Phân tích OCR, Gợi ý ngành...).
            2, Hệ thống nhận diện chưa đăng nhập -> Hiển thị Modal giới thiệu & Yêu cầu Đăng nhập.
            3, Khách chọn "Đăng ký ngay" -> Điều hướng sang Trang Authentication.

2. Luồng Xác thực & Quản lý Tài khoản (Authentication & Security Flow)
Bao gồm: UC.04, UC.05
    Bắt đầu: Người dùng ở trang Authentication.
        Rẽ nhánh 1: Đăng ký (UC.04)
            1, Nhập thông tin (Email, Pass, Tên) HOẶC chọn "Tiếp tục với Google".
            2, [Kiểm tra hệ thống]: Email đã tồn tại chưa?
                2.1, Rồi: Báo lỗi.
                2.2, Chưa: Tạo tài khoản -> Gửi Email xác thực -> Chuyển hướng tới Dashboard chính.
        Rẽ nhánh 2: Đăng nhập (UC.04)
            1, Nhập thông tin đăng nhập.
            2, [Kiểm tra hệ thống]: Sai pass hoặc tài khoản không tồn tại -> Báo lỗi.
            3, Xác thực thành công -> Cấp Token -> Chuyển hướng tới Dashboard chính.
        Rẽ nhánh 3: Quên mật khẩu (UC.05)
            1, Chọn "Quên mật khẩu" -> Nhập Email.
            2, Hệ thống gửi OTP.
            3, Nhập OTP -> Tạo mật khẩu mới -> Cập nhật thành công -> Yêu cầu đăng nhập lại.

3. Luồng Tạo Hồ sơ & Số hóa Học bạ OCR (Profile Creation & OCR Flow)
Bao gồm: UC.06, UC.07
    Bắt đầu: Thí sinh đã đăng nhập, ở trang "Hồ sơ của tôi".
        Bước 1: Tải học bạ -> Chọn tải file ảnh/PDF lên.
        Bước 2: Xử lý OCR -> Hệ thống hiển thị thanh tiến trình -> Engine OCR chạy ngầm.
            1, [Kiểm tra hệ thống]: File có hợp lệ, đọc được không?
                1.1, Lỗi (mờ, sai định dạng): Báo lỗi -> Yêu cầu tải lại hoặc nhập thủ công.
                1.2, Thành công: Thông báo "Xử lý hoàn tất" -> Hiển thị bảng dữ liệu nháp.
        Bước 3: Chỉnh sửa & Bổ sung -> Thí sinh đối chiếu dữ liệu OCR với học bạ gốc -> Sửa điểm sai 
                (nếu có).
        Bước 4: Nhập bổ sung -> Nhập điểm thi THPT, Chứng chỉ, Sở thích (Ngành, Khu vực).
        Bước 5: Hoàn tất -> Bấm "Lưu và Xác nhận hồ sơ" -> Hệ thống đóng gói dữ liệu cho AI.

4. Luồng Gợi ý Tuyển sinh & So sánh (Smart Recommendation & Comparison Flow)
Bao gồm: UC.08, UC.10
    Bắt đầu: Thí sinh đã có hồ sơ điểm số, truy cập "Gợi ý tuyển sinh".
        Bước 1: Nhận gợi ý -> AI đối chiếu điểm số với dữ liệu các trường -> Trả về danh sách phân   
                loại: An toàn, Phù hợp, Rủi ro.
        Bước 2: Phân tích chi tiết -> Thí sinh click vào 1 ngành cụ thể.
            1, AI sinh văn bản/biểu đồ giải thích lý do (tại sao phù hợp, xu hướng điểm).
            2, Thí sinh có thể chọn "Lưu lại" (Yêu thích).
        Bước 3: So sánh (UC.10) -> Thí sinh tick chọn 2-3 trường/ngành (từ tìm kiếm hoặc gợi ý) -> Bấm  
                "So sánh".
        Bước 4: Xem so sánh -> Hệ thống hiển thị bảng so sánh cạnh nhau (Điểm chuẩn, Học phí, Tổ hợp, 
                Tỷ lệ đỗ dự kiến).

5. Luồng Tư vấn Cá nhân hóa bằng AI (Personalized AI Consultation Flow)
Bao gồm: UC.09
    Bắt đầu: Thí sinh đang đăng nhập, đã có hồ sơ hệ thống.
        Bước 1: Thí sinh mở cửa sổ Chat AI.
        Bước 2: Thí sinh đặt câu hỏi tư vấn cá nhân (VD: "Mình nên nộp trường A không?").
        Bước 3: Hệ thống lấy Context -> Truy xuất dữ liệu hồ sơ của thí sinh (Điểm, sở thích, chứng 
                chỉ) nạp vào AI.
        Bước 4: AI phân tích Context -> Đưa ra lời khuyên hành động chuyên sâu, cá nhân hóa cho riêng 
                thí sinh.

6. Luồng Quản lý Dashboard & Lịch sử (Dashboard & History Management Flow)
Bao gồm: UC.11, UC.12
    Bắt đầu: Người dùng đăng nhập thành công.
        Bước 1: Xem Dashboard (UC.11) -> Hệ thống hiển thị giao diện tổng quan gồm các Widget:
            - Trạng thái hồ sơ (% hoàn thiện).
            - Trường/Ngành đang quan tâm (đã lưu).
            - Cập nhật tin tức tuyển sinh.
            - Lối tắt mở Chatbot.
        Bước 2: Quản lý Lịch sử (UC.12) -> Người dùng điều hướng sang mục "Lịch sử hoạt động / Lịch sử 
                Chat".
        Bước 3: Tương tác với lịch sử -> Hệ thống hiển thị Timeline các phiên chat & báo cáo cũ.
        Bước 4: Tái tiếp tục -> Người dùng click vào 1 phiên Chat cũ -> Hệ thống tải lại nội dung ->   
                Người dùng có thể đọc lại hoặc chat tiếp tục ngữ cảnh của phiên đó.