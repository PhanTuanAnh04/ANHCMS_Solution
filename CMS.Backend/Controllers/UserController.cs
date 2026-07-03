//Ho tên : Phan Tuấn Anh
// MSSV :2122110381
//Ngày làm : 29/05/2026
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using CMS.Data.Entities;
using CMS.Data;
using Microsoft.EntityFrameworkCore;
namespace CMS.Backend.Controllers
{
    [Authorize(Roles = "Admin")]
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
            var checkExist = _context.Users.Any(u => u.Username == model.Username);
            if (checkExist)
            {
                ModelState.AddModelError("Username", "Tên đăng nhập này đã có người dùng!");
                return View(model);
            }
            // Mã hóa mật khẩu bằng BCrypt trước khi lưu
            model.PasswordHash = BCrypt.Net.BCrypt.HashPassword(model.PasswordHash);
            _context.Users.Add(model);
            _context.SaveChanges();
            return RedirectToAction("Index");
        }
        // GET: Hiển thị form kèm dữ liệu cũ của User
        [HttpGet]
        public IActionResult Edit(int id)
        {
            var user = _context.Users.Find(id);
            if (user == null) return NotFound();
            return View(user);
        }
        // POST: Thực hiện lưu thay đổi
        [HttpPost]
        public IActionResult Edit(User model, string NewPassword)
        {
            var existingUser = _context.Users.AsNoTracking().FirstOrDefault(u => u.Id == model.Id);
            if (existingUser == null) return NotFound();
            if (!string.IsNullOrEmpty(NewPassword))
            {
                // Mã hóa mật khẩu mới bằng BCrypt trước khi lưu
                model.PasswordHash = BCrypt.Net.BCrypt.HashPassword(NewPassword);
            }
            else
            {
                model.PasswordHash = existingUser.PasswordHash;
            }
            _context.Users.Update(model);
            _context.SaveChanges();
            return RedirectToAction("Index");
        }
        // Xóa thành viên theo Id
        public IActionResult Delete(int id)
        {
            var user = _context.Users.Find(id);
            if (user != null)
            {
                _context.Users.Remove(user);
                _context.SaveChanges();
            }
            return RedirectToAction("Index");
        }
    }
}