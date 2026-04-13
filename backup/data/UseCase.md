
UC.01: Trải nghiệm Chatbot giới hạn (Từ US.01)
    Tác nhân: Khách (Guest)
    Mô tả: Cho phép khách trải nghiệm tính năng hỏi đáp thông tin tuyển sinh tổng quát với AI (tối đa 5 
           tin nhắn) mà không cần tạo tài khoản.
    Tiền điều kiện: Người dùng truy cập hệ thống nhưng chưa đăng nhập.
    Luồng chính:
        1, Khách truy cập vào giao diện Chatbot.
        2, Khách nhập câu hỏi về thông tin tuyển sinh chung.
        3, Hệ thống kiểm tra số lượt chat (còn <= 5 lượt).
        4, AI phân tích và trả về câu trả lời tổng quát.
        5, Hệ thống cập nhật và hiển thị số lượt chat còn lại.
    Luồng thay thế/Ngoại lệ:
        - (Luồng ngoại lệ) Nếu câu hỏi yêu cầu phân tích dữ liệu cá nhân (điểm số cụ thể để dự đoán): AI phản hồi từ chối khéo và yêu cầu người dùng đăng nhập để cá nhân hóa.
        - (Luồng thay thế) Khi khách gửi tin nhắn thứ 6 (hết lượt): Hệ thống chặn khung chat và hiển thị Popup/Form Đăng ký/Đăng nhập.
    Hậu điều kiện: Khách nhận được thông tin giải đáp; hệ thống lưu trữ tạm thời phiên chat (session) cho đến khi đóng trình duyệt.

UC.02: Tra cứu thông tin tuyển sinh cơ bản (Từ US.02)
    Tác nhân: Khách (Guest)
    Luồng chính:
        1, Khách điều hướng đến trang "Tra cứu".
        2. Khách nhập từ khóa (tên trường, tên ngành) hoặc chọn bộ lọc (năm, khối thi).
        4, Hệ thống truy xuất cơ sở dữ liệu và hiển thị danh sách kết quả (tên trường, ngành, điểm chuẩn các năm).
    Hậu điều kiện: Khách xem được thông tin đại chúng.

UC.03: Chuyển đổi Khách thành Người dùng (Từ US.03)
    Tác nhân: Khách (Guest)
    Luồng chính:
        1, Khách click vào các tính năng bị khóa (ví dụ: "Phân tích học bạ OCR", "Gợi ý ngành theo năng lực").
        2, Hệ thống nhận diện trạng thái chưa đăng nhập.
        3, Hệ thống hiển thị Modal/Popup giới thiệu lợi ích của tính năng này và yêu cầu Đăng ký/Đăng nhập.
        4, Khách click "Đăng ký ngay" và được chuyển hướng sang trang Authentication.

UC.04: Đăng ký & Đăng nhập (Từ US.04)
    Tác nhân: Người dùng mới / Khách
    Tiền điều kiện: Người dùng có email hợp lệ hoặc tài khoản mạng xã hội (Google/Facebook).
    Luồng chính (Đăng ký):
        1, Người dùng nhập thông tin (Email, Mật khẩu, Họ tên) hoặc chọn "Tiếp tục với Google".
        2, Hệ thống kiểm tra tính hợp lệ của dữ liệu.
        3, Hệ thống tạo tài khoản và gửi email xác thực.
    Luồng chính (Đăng nhập):
        1, Người dùng nhập thông tin đăng nhập.
        2, Hệ thống xác thực và cấp quyền truy cập (Token).
        3, Điều hướng người dùng vào Dashboard chính.
    Luồng ngoại lệ: Nhập sai mật khẩu hoặc email đã tồn tại -> Hiển thị thông báo lỗi cụ thể.

UC.05: Quản lý bảo mật tài khoản (Từ US.05)
    Tác nhân: Người dùng đã đăng nhập (Đổi mật khẩu) / Khách (Quên mật khẩu)
    Luồng chính (Quên mật khẩu):
        1, Khách chọn "Quên mật khẩu" và nhập Email.
        2, Hệ thống gửi mã OTP hoặc Link đặt lại mật khẩu.
        3, Khách nhập mã/click link, sau đó tạo mật khẩu mới.
        4, Hệ thống cập nhật mật khẩu và yêu cầu đăng nhập lại.

UC.06: Số hóa học bạ bằng OCR và Theo dõi xử lý (Từ US.06 & US.07)
    Tác nhân: Thí sinh (đã đăng nhập)
    Tiền điều kiện: Thí sinh ở trang "Hồ sơ của tôi" và có file ảnh/PDF học bạ.
    Luồng chính:
        1, Thí sinh chọn tải lên file ảnh/PDF học bạ.
        2, Hệ thống tiếp nhận file, hiển thị thanh tiến trình xử lý (Đang chờ -> Đang phân tích).
        3, Engine OCR chạy nền để bóc tách thông tin (Điểm môn học, lớp, trường).
        4, Hệ thống thông báo "Xử lý hoàn tất" và hiển thị bảng dữ liệu nháp đã trích xuất.
    Luồng ngoại lệ:
        File mờ, không đúng định dạng -> Chuyển trạng thái sang "Lỗi", yêu cầu thí sinh tải lại file khác hoặc nhập thủ công.

UC.07: Xác nhận, chỉnh sửa và Bổ sung hồ sơ thủ công (Từ US.08 & US.09)
    Tác nhân: Thí sinh
    Tiền điều kiện: OCR đã chạy xong (đối với học bạ) HOẶC thí sinh muốn tự tạo hồ sơ từ đầu.
    Luồng chính:
        1, Hệ thống hiển thị form thông tin cá nhân, điểm số các môn, và điểm chứng chỉ (IELTS, SAT...) đã được điền sẵn bởi OCR (nếu có).
        2, Thí sinh đối chiếu dữ liệu trên màn hình với học bạ gốc, thực hiện chỉnh sửa các ô điểm bị sai lệch.
        3, Thí sinh nhập thêm điểm thi THPT (nếu có), lựa chọn sở thích (Ngành quan tâm, Khu vực/Thành phố muốn học).
        4, Thí sinh bấm "Lưu và Xác nhận hồ sơ".
    Hậu điều kiện: 
        Dữ liệu điểm số và nguyện vọng được đóng gói, sẵn sàng làm đầu vào cho mô hình AI Gợi ý.

UC.08: Gợi ý trường/ngành thông minh và Giải thích (Từ US.10 & US.11)
    Tác nhân: Thí sinh
    Tiền điều kiện: Thí sinh đã có hồ sơ điểm số được lưu trên hệ thống.
    Luồng chính:
        1, Thí sinh truy cập mục "Gợi ý tuyển sinh".
        2, AI đối chiếu điểm số của thí sinh với phổ điểm, điểm chuẩn các năm của các trường.
        3, Hệ thống hiển thị danh sách các trường/ngành, chia làm 3 nhóm: An toàn (Tỉ lệ đỗ cao), Phù hợp (Vừa sức), Rủi ro (Thử thách).
        4, Thí sinh click vào nút "Phân tích chi tiết" tại một ngành cụ thể.
        5, AI sinh ra một đoạn văn bản/biểu đồ giải thích lý do (VD: "Điểm khối A00 của bạn là 24, cao hơn điểm chuẩn năm ngoái 1.5 điểm, xu hướng điểm năm nay dự kiến giảm nhẹ...").
    Hậu điều kiện: Thí sinh có thể "Lưu lại" ngành này vào danh sách yêu thích.

UC.09: Chat tư vấn cá nhân hóa (Từ US.12)
    Tác nhân: Thí sinh
    Tiền điều kiện: Thí sinh đang trong phiên đăng nhập và đã có hồ sơ.
    Luồng chính:
        1, Thí sinh mở cửa sổ Chat AI.
        2, Thí sinh đặt câu hỏi (VD: "Với hồ sơ của mình, mình có nên xét tuyển thẳng vào NEU không?").
        3, AI truy xuất hồ sơ của thí sinh (Điểm học bạ, chứng chỉ, sở thích) dưới dạng ngữ cảnh (context).
        4, AI tư vấn chuyên sâu dựa trên chính dữ liệu đó và đưa ra lời khuyên hành động.

UC.10: So sánh điểm chuẩn và lựa chọn (Từ US.13)
    Tác nhân: Thí sinh
    Luồng chính:
        1, Thí sinh chọn 2-3 trường/ngành từ danh sách tìm kiếm hoặc danh sách gợi ý.
        2, Bấm "So sánh".
        3, Hệ thống hiển thị bảng so sánh cạnh nhau bao gồm: Điểm chuẩn 3 năm gần nhất, Học phí, Tổ hợp môn xét tuyển, và đánh giá tỷ lệ đỗ của hệ thống.

UC.11: Truy cập và Quản lý Dashboard (Từ US.14)
    Tác nhân: Người dùng (Đã đăng nhập)
    Luồng chính:
        1, Người dùng đăng nhập thành công.
        2, Hệ thống hiển thị Dashboard bao gồm các widget tổng quan: Trạng thái hồ sơ (Hoàn thiện bao nhiêu %), Các trường đang quan tâm, Lối tắt đến Chatbot, và Cập nhật tuyển sinh mới.
        3, Người dùng dễ dàng điều hướng đến các chức năng khác từ Dashboard này.

UC.12: Tra cứu lịch sử hoạt động (Từ US.15)
    Tác nhân: Người dùng
    Luồng chính:
        1, Người dùng truy cập mục "Lịch sử hoạt động" hoặc "Lịch sử Chat".
        2, Hệ thống liệt kê các phiên chat trước đó theo thời gian (Timeline) và các báo cáo gợi ý tuyển sinh đã từng được AI tạo ra.
        3, Người dùng click vào một phiên cũ để đọc lại toàn bộ nội dung hoặc tiếp tục cuộc hội thoại đó (nếu là chat).