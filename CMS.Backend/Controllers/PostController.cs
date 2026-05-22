//Ho tên : Phan Tuấn Anh
// MSSV :2122110381
//Ngày làm : 16/05/2026
using CMS.Data;
using CMS.Data.Entities;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.EntityFrameworkCore;

namespace CMS.Backend.Controllers
{
    public class PostController : Controller
    {
        private readonly ApplicationDbContext _context;

        // Khởi tạo controller với DbContext để kết nối Database
        public PostController(ApplicationDbContext context)
        {
            _context = context;
        }

        // ===================== INDEX =====================
        // GET: Post/Index - Lấy danh sách tất cả bài viết, sắp xếp mới nhất lên đầu
        public IActionResult Index()
        {
            var posts = _context.Posts
                        .OrderByDescending(p => p.CreatedDate) // Sắp xếp theo ngày giảm dần
                        .Include(p => p.Category)              // Kèm thông tin danh mục
                        .ToList();
            return View(posts);
        }

        // ===================== DETAILS =====================
        // GET: Post/Details/5 - Xem chi tiết một bài viết theo Id
        public IActionResult Details(int id)
        {
            // Tìm bài viết theo Id, kèm thông tin danh mục
            var post = _context.Posts
                .Include(p => p.Category)
                .FirstOrDefault(p => p.Id == id);

            // Nếu không tìm thấy thì trả về trang lỗi 404
            if (post == null) return NotFound();

            return View(post);
        }

        // ===================== CREATE =====================
        // GET: Post/Create - Hiển thị form tạo mới bài viết
        [HttpGet]
        public IActionResult Create()
        {
            // Lấy danh sách danh mục đổ vào ViewBag để hiển thị dropdown
            ViewBag.CategoryList = new SelectList(_context.Categories, "Id", "Name");
            return View();
        }

        // POST: Post/Create - Xử lý lưu bài viết mới vào Database
        [HttpPost]
        public IActionResult Create(Post model, IFormFile uploadImage)
        {
            // Kiểm tra nếu người dùng có upload ảnh
            if (uploadImage != null && uploadImage.Length > 0)
            {
                // Bước 1: Xác định thư mục lưu ảnh: wwwroot/uploads
                string folder = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads");

                // Tạo thư mục nếu chưa tồn tại
                if (!Directory.Exists(folder)) Directory.CreateDirectory(folder);

                // Bước 2: Tạo tên file duy nhất để tránh bị đè
                string fileName = Guid.NewGuid().ToString() + Path.GetExtension(uploadImage.FileName);
                string filePath = Path.Combine(folder, fileName);

                // Bước 3: Chép file vào thư mục trên máy chủ
                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    uploadImage.CopyTo(stream);
                }

                // Bước 4: Lưu đường dẫn ảnh vào Database
                model.ImageUrl = "/uploads/" + fileName;
            }

            // Gán ngày đăng là thời điểm hiện tại
            model.CreatedDate = DateTime.Now;

            // Thêm bài viết vào danh sách chờ và lưu xuống SQL Server
            _context.Posts.Add(model);
            _context.SaveChanges();

            // Chuyển hướng về trang danh sách
            return RedirectToAction("Index");
        }

        // ===================== EDIT =====================
        // GET: Post/Edit/5 - Hiển thị form sửa kèm dữ liệu cũ
        [HttpGet]
        public IActionResult Edit(int id)
        {
            // Tìm bài viết theo Id
            var post = _context.Posts.Find(id);
            if (post == null) return NotFound();

            // Chuẩn bị danh sách danh mục, chọn sẵn danh mục hiện tại
            ViewBag.CategoryList = new SelectList(_context.Categories, "Id", "Name", post.CategoryId);
            return View(post);
        }

        // POST: Post/Edit/5 - Xử lý cập nhật bài viết
        [HttpPost]
        public IActionResult Edit(Post model, IFormFile uploadImage)
        {
            // Kiểm tra nếu người dùng upload ảnh mới
            if (uploadImage != null && uploadImage.Length > 0)
            {
                // Thực hiện quy trình upload giống trang Create
                string folder = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads");
                if (!Directory.Exists(folder)) Directory.CreateDirectory(folder);

                string fileName = Guid.NewGuid().ToString() + Path.GetExtension(uploadImage.FileName);
                string filePath = Path.Combine(folder, fileName);

                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    uploadImage.CopyTo(stream);
                }

                // Cập nhật đường dẫn ảnh mới vào model
                model.ImageUrl = "/uploads/" + fileName;
            }
            else
            {
                // Quan trọng: Nếu không upload ảnh mới thì giữ lại ảnh cũ
                // Lấy lại ImageUrl từ Database để tránh bị ghi đè thành rỗng
                var oldPost = _context.Posts.AsNoTracking().FirstOrDefault(p => p.Id == model.Id);
                if (oldPost != null && string.IsNullOrEmpty(model.ImageUrl))
                {
                    model.ImageUrl = oldPost.ImageUrl;
                }
            }

            // Cập nhật toàn bộ thông tin bài viết và lưu xuống SQL Server
            _context.Posts.Update(model);
            _context.SaveChanges();

            // Chuyển hướng về trang danh sách
            return RedirectToAction("Index");
        }

        // ===================== DELETE =====================
        // GET: Post/Delete/5 - Xóa bài viết theo Id
        public IActionResult Delete(int id)
        {
            // Bước 1: Tìm bài viết theo Id
            var post = _context.Posts.Find(id);

            if (post != null)
            {
                // Bước 2: Xóa khỏi bộ nhớ tạm
                _context.Posts.Remove(post);

                // Bước 3: Cập nhật xuống SQL Server
                _context.SaveChanges();
            }

            // Chuyển hướng về trang danh sách sau khi xóa
            return RedirectToAction("Index");
        }
    }
}