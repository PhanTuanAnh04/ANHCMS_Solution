//Ho tên : Phan Tuấn Anh
// MSSV :2122110381
//Ngày làm : 16/05/2026
using Microsoft.AspNetCore.Mvc;
using CMS.Data.Entities;
using CMS.Data;

namespace CMS.Backend.Controllers
{
    public class UserController : Controller
    {
        private readonly ApplicationDbContext _context;

        public UserController(ApplicationDbContext context)
        {
            _context = context;
        }
        
        // Hàm Index: Hiển thị danh sách thành viên quản trị
        public IActionResult Index()
        {
            var User = _context.Users.ToList();
            return View(User);
        }

        // GET: /User/Create — Hiển thị form thêm thành viên
        public IActionResult Create()
        {
            return View();
        }

        // POST: /User/Create — Nhận dữ liệu form và lưu vào database
        [HttpPost]
        public IActionResult Create(User model)
        {
            // Kiểm tra xem tên đăng nhập đã tồn tại chưa
            var checkExist = _context.Users.Any(u => u.Username == model.Username);
            if (checkExist)
            {
                ModelState.AddModelError("Username", "Tên đăng nhập này đã có người dùng!");
                return View(model);
            }

            // Lưu User mới vào Database
            _context.Users.Add(model);
            _context.SaveChanges();
            return RedirectToAction("Index");
        }

        // ✅ GET: /User/Edit/5 — Hiển thị form sửa thành viên
        public IActionResult Edit(int id)
        {
            var user = _context.Users.Find(id);
            if (user == null) return NotFound();
            return View(user);
        }

        // ✅ POST: /User/Edit/5 — Lưu thông tin đã sửa
        [HttpPost]
        public IActionResult Edit(User model)
        {
            var user = _context.Users.Find(model.Id);
            if (user == null) return NotFound();

            user.FullName = model.FullName;
            user.Role = model.Role;

            // Chỉ đổi mật khẩu nếu có nhập mới
            if (!string.IsNullOrWhiteSpace(model.PasswordHash))
            {
                user.PasswordHash = model.PasswordHash;
            }

            _context.SaveChanges();
            return RedirectToAction("Index");
        }

        // ✅ GET: /User/Delete/5 — Xóa thành viên
        public IActionResult Delete(int id)
        {
            var user = _context.Users.Find(id);
            if (user == null) return NotFound();

            _context.Users.Remove(user);
            _context.SaveChanges();
            return RedirectToAction("Index");
        }
    }
}