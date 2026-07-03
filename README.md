# ANHCMS_Solution

Hệ thống quản trị nội dung (CMS) được xây dựng theo mô hình tách lớp gồm Backend API (.NET), tầng dữ liệu (Data) và Frontend riêng biệt.

## 📁 Cấu trúc dự án

```
ANHCMS_Solution/
├── CMS.Backend/       # Dự án API/Backend (.NET)
├── CMS.Data/          # Tầng truy cập dữ liệu (Entity, DbContext, Repository...)
├── cms.frontend/       # Dự án giao diện người dùng (Frontend)
├── ANHCMS_Solution.sln # File solution chính
├── .gitattributes
└── .gitignore
```

## 🚀 Công nghệ sử dụng

- **Backend:** ASP.NET Core (C#)
- **Data:** Entity Framework Core / SQL Server
- **Frontend:** *(bổ sung công nghệ cụ thể, ví dụ: React / Angular / Vue)*

## ⚙️ Yêu cầu cài đặt

- [.NET SDK](https://dotnet.microsoft.com/download) (phiên bản phù hợp với dự án)
- [Node.js](https://nodejs.org/) (nếu frontend dùng npm/yarn)
- SQL Server hoặc hệ quản trị CSDL tương ứng
- Visual Studio 2022 hoặc VS Code

## 🔧 Hướng dẫn cài đặt và chạy dự án

### 1. Clone repository

```bash
git clone https://github.com/PhanTuanAnh04/ANHCMS_Solution.git
cd ANHCMS_Solution
```

### 2. Cấu hình Backend

```bash
cd CMS.Backend
dotnet restore
dotnet build
```

- Cập nhật connection string trong `appsettings.json`
- Chạy migration (nếu dùng EF Core):

```bash
dotnet ef database update
```

- Khởi chạy API:

```bash
dotnet run
```

### 3. Cấu hình Frontend

```bash
cd cms.frontend
npm install
npm start
```

## 🌿 Nhánh (Branches)

Dự án hiện có nhiều nhánh phát triển, nhánh mặc định là `Buoi1`. Vui lòng tạo nhánh mới từ `main`/nhánh phù hợp trước khi thực hiện thay đổi:

```bash
git checkout -b feature/ten-tinh-nang
```

## 🤝 Đóng góp

1. Fork repository
2. Tạo nhánh mới cho tính năng/sửa lỗi
3. Commit thay đổi với message rõ ràng
4. Tạo Pull Request để review

## 📄 License

*(Bổ sung thông tin license nếu có)*

## 📬 Liên hệ

- Tác giả: **PhanTuanAnh04**
- Repository: [ANHCMS_Solution](https://github.com/PhanTuanAnh04/ANHCMS_Solution)
