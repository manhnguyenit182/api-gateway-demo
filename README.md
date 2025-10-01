# Microservice Architecture Project

Dự án này là một hệ thống microservice được xây dựng với Node.js, Express.js và Docker, bao gồm các service độc lập cho authentication, chat và giao diện người dùng.

## 🏗️ Kiến trúc

```
microservice/
├── apps/
│   ├── auth-service/     # Service xác thực người dùng
│   ├── chat-service/     # Service chat real-time
│   └── ui/              # Giao diện người dùng React
├── docker-compose.yml   # Cấu hình Docker Compose
├── nginx.conf          # Cấu hình Nginx reverse proxy
└── package.json        # Dependencies chung
```

## 🚀 Services

### Auth Service

- **Port**: 3001
- **Chức năng**: Xác thực người dùng, quản lý JWT tokens
- **Technologies**: Node.js, Express.js, JWT
- **API Endpoints**:
  - `POST /api/auth/register` - Đăng ký tài khoản
  - `POST /api/auth/login` - Đăng nhập
  - `GET /api/auth/profile` - Thông tin người dùng

### Chat Service

- **Port**: 3002
- **Chức năng**: Chat real-time giữa các người dùng
- **Technologies**: Node.js, Socket.io
- **Features**: Real-time messaging, rooms

### UI Service

- **Port**: 3000
- **Chức năng**: Giao diện người dùng
- **Technologies**: React, JSX
- **Features**: Authentication UI, Chat interface

## 🛠️ Cài đặt và Chạy

### Yêu cầu hệ thống

- Node.js 16+
- Docker & Docker Compose
- npm hoặc yarn

### 1. Clone repository

```bash
git clone <repository-url>
cd microservice
```

### 2. Cài đặt dependencies

```bash
# Cài đặt dependencies cho toàn bộ project
npm install

# Cài đặt dependencies cho từng service
cd apps/auth-service && npm install
cd ../chat-service && npm install
cd ../ui && npm install
```

### 3. Chạy với Docker Compose (Khuyến nghị)

```bash
# Chạy tất cả services
docker-compose up -d

# Xem logs
docker-compose logs -f

# Dừng services
docker-compose down
```

### 4. Chạy development mode

```bash
# Terminal 1: Auth Service
cd apps/auth-service
npm run dev

# Terminal 2: Chat Service
cd apps/chat-service
npm run dev

# Terminal 3: UI
cd apps/ui
npm start
```

## 🌐 Truy cập ứng dụng

- **UI**: http://localhost:3000
- **Auth Service**: http://localhost:3001
- **Chat Service**: http://localhost:3002
- **Nginx Proxy**: http://localhost (nếu chạy với Docker)

## 📊 API Documentation

### Auth Service API

Xem tài liệu chi tiết tại: `apps/auth-service/docs/SLIDES.md`

Postman Collection: `apps/auth-service/postman/Express JWT Auth.postman_collection.json`

## 🔧 Development

### Cấu trúc thư mục mỗi service:

```
service/
├── src/              # Source code
├── package.json      # Dependencies
├── Dockerfile       # Docker configuration
└── README.md        # Service documentation
```

### Environment Variables

Tạo file `.env` trong mỗi service với các biến cần thiết:

**Auth Service:**

```env
PORT=3001
JWT_SECRET=your-secret-key
NODE_ENV=development
```

**Chat Service:**

```env
PORT=3002
NODE_ENV=development
```

**UI:**

```env
PORT=3000
REACT_APP_AUTH_SERVICE_URL=http://localhost:3001
REACT_APP_CHAT_SERVICE_URL=http://localhost:3002
```

## 🐳 Docker Commands

```bash
# Build tất cả images
docker-compose build

# Chạy specific service
docker-compose up auth-service

# Xem container đang chạy
docker-compose ps

# Xóa tất cả containers và volumes
docker-compose down -v
```

## 🧪 Testing

```bash
# Test auth service
cd apps/auth-service
npm test

# Test chat service
cd apps/chat-service
npm test

# Test UI
cd apps/ui
npm test
```

## 📝 Logs

```bash
# Xem logs của tất cả services
docker-compose logs

# Xem logs của service cụ thể
docker-compose logs auth-service
docker-compose logs chat-service
docker-compose logs ui
```

## 🔒 Security

- JWT tokens được sử dụng cho authentication
- CORS được cấu hình cho cross-origin requests
- Input validation được thực hiện ở tất cả endpoints
- Passwords được hash trước khi lưu trữ

## 🚦 Health Checks

Tất cả services đều có health check endpoints:

- Auth Service: `GET /health`
- Chat Service: `GET /health`
- UI: `GET /health`

## 📈 Monitoring

- Logs được centralized thông qua Docker Compose
- Health checks cho container monitoring
- Error tracking trong từng service

## 🤝 Contributing

1. Fork repository
2. Tạo feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Tạo Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 📞 Contact

Project Link: [https://github.com/your-username/microservice](https://github.com/your-username/microservice)

## 🙏 Acknowledgments

- [Express.js](https://expressjs.com/)
- [React](https://reactjs.org/)
- [Docker](https://www.docker.com/)
- [Socket.io](https://socket.io/)
- [JWT](https://jwt.io/)
