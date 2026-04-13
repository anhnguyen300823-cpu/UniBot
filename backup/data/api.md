openapi: 3.0.3
info:
  title: AI University Admission Assistant API
  description: API documentation cho hệ thống tư vấn tuyển sinh đại học tích hợp AI và OCR.
  version: 1.0.0
servers:
  - url: https://api.admission-assistant.vn/v1
    description: Production Server

tags:
  - name: Auth
    description: Quản lý đăng ký, đăng nhập và bảo mật (UC.04, UC.05)
  - name: Chat
    description: Chatbot AI cho khách và người dùng (UC.01, UC.09, UC.12)
  - name: Admissions
    description: Tra cứu dữ liệu đại chúng và so sánh (UC.02, UC.10)
  - name: Profile & OCR
    description: Quản lý hồ sơ, điểm số và số hóa học bạ (UC.06, UC.07, UC.11)
  - name: Recommendations
    description: AI gợi ý trường ngành và phân tích (UC.08)

paths:
  # ==========================================
  # AUTHENTICATION
  # ==========================================
  /auth/login:
    post:
      tags: [Auth]
      summary: Đăng nhập hệ thống (UC.04)
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                email: { type: string }
                password: { type: string }
      responses:
        '200':
          description: Đăng nhập thành công, trả về JWT Token.
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/AuthResponse'

  /auth/register:
    post:
      tags: [Auth]
      summary: Đăng ký tài khoản mới (UC.04)
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/RegisterRequest'
      responses:
        '201':
          description: Đăng ký thành công.

  # ==========================================
  # CHAT SYSTEM
  # ==========================================
  /chat/sessions:
    post:
      tags: [Chat]
      summary: Tạo phiên chat mới (UC.01, UC.09)
      description: Nếu request không có Bearer Token, hệ thống tự cấp guest_session_id.
      responses:
        '201':
          description: Trả về thông tin Session.
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ChatSession'
    get:
      tags: [Chat]
      summary: Lấy lịch sử các phiên chat (UC.12)
      security:
        - bearerAuth: []
      responses:
        '200':
          description: Danh sách các phiên chat.

  /chat/sessions/{sessionId}/messages:
    post:
      tags: [Chat]
      summary: Gửi tin nhắn đến AI (UC.01, UC.09)
      parameters:
        - name: sessionId
          in: path
          required: true
          schema: { type: string }
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                content: { type: string }
      responses:
        '200':
          description: AI trả lời. Sẽ báo lỗi 403 nếu Guest vượt quá 5 tin nhắn.
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ChatMessage'

  # ==========================================
  # ADMISSIONS & MASTER DATA
  # ==========================================
  /admissions/search:
    get:
      tags: [Admissions]
      summary: Tra cứu thông tin trường, ngành, điểm chuẩn (UC.02)
      parameters:
        - name: keyword
          in: query
          schema: { type: string }
        - name: year
          in: query
          schema: { type: integer }
      responses:
        '200':
          description: Danh sách kết quả tra cứu.

  /admissions/compare:
    get:
      tags: [Admissions]
      summary: So sánh các trường/ngành (UC.10)
      parameters:
        - name: uni_major_ids
          in: query
          required: true
          schema:
            type: string
            description: Các ID cách nhau bởi dấu phẩy
      responses:
        '200':
          description: Bảng so sánh thông tin.

  # ==========================================
  # PROFILE & OCR
  # ==========================================
  /profile:
    get:
      tags: [Profile & OCR]
      summary: Lấy thông tin hồ sơ học thuật và tiến độ (UC.07, UC.11)
      security:
        - bearerAuth: []
      responses:
        '200':
          description: Trả về User Profile kèm theo AcademicRecords.
    put:
      tags: [Profile & OCR]
      summary: Cập nhật thủ công điểm số và nguyện vọng (UC.07)
      security:
        - bearerAuth: []
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/ProfileUpdateRequest'
      responses:
        '200':
          description: Cập nhật hồ sơ thành công.

  /profile/ocr:
    post:
      tags: [Profile & OCR]
      summary: Upload học bạ để bóc tách OCR (UC.06)
      security:
        - bearerAuth: []
      requestBody:
        content:
          multipart/form-data:
            schema:
              type: object
              properties:
                file:
                  type: string
                  format: binary
      responses:
        '202':
          description: Đã tiếp nhận yêu cầu, trả về OCR Request ID để polling trạng thái.
          content:
            application/json:
              schema:
                type: object
                properties:
                  request_id: { type: string, format: uuid }
                  status: { type: string }

  /profile/ocr/{requestId}:
    get:
      tags: [Profile & OCR]
      summary: Kiểm tra trạng thái xử lý OCR (UC.06)
      security:
        - bearerAuth: []
      parameters:
        - name: requestId
          in: path
          required: true
          schema: { type: string, format: uuid }
      responses:
        '200':
          description: Trả về trạng thái, nếu completed sẽ kèm data nháp.

  # ==========================================
  # RECOMMENDATIONS
  # ==========================================
  /recommendations:
    post:
      tags: [Recommendations]
      summary: Chạy AI sinh báo cáo gợi ý ngành (UC.08)
      security:
        - bearerAuth: []
      responses:
        '201':
          description: Báo cáo gợi ý thành công.
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/RecommendationReport'
    get:
      tags: [Recommendations]
      summary: Lấy lịch sử các báo cáo gợi ý (UC.12)
      security:
        - bearerAuth: []
      responses:
        '200':
          description: Danh sách báo cáo.

components:
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT

  schemas:
    AuthResponse:
      type: object
      properties:
        token: { type: string }
        user:
          type: object
          properties:
            id: { type: string, format: uuid }
            email: { type: string }
            full_name: { type: string }
            
    RegisterRequest:
      type: object
      properties:
        email: { type: string }
        password: { type: string }
        full_name: { type: string }

    ChatSession:
      type: object
      properties:
        id: { type: string, format: uuid }
        title: { type: string }
        is_guest: { type: boolean }
        messages_remaining: { type: integer, description: "Dành cho guest (<=5)" }

    ChatMessage:
      type: object
      properties:
        id: { type: string, format: uuid }
        sender_type: { type: string, enum: [user, guest, ai] }
        content: { type: string }
        created_at: { type: string, format: date-time }

    ProfileUpdateRequest:
      type: object
      properties:
        target_area: { type: string }
        interested_fields: { type: string }
        academic_records:
          type: array
          items:
            type: object
            properties:
              grade_level: { type: integer }
              subject: { type: string }
              score: { type: number }

    RecommendationReport:
      type: object
      properties:
        id: { type: string, format: uuid }
        created_at: { type: string, format: date-time }
        details:
          type: array
          items:
            type: object
            properties:
              uni_major_id: { type: string, format: uuid }
              category: { type: string, enum: [Safe, Match, Risk] }
              ai_explanation: { type: string }