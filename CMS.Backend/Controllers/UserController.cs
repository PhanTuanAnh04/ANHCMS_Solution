//Ho tên : Phan Tuấn Anh
// MSSV :2122110381
//Ngày làm : 16/05/2026

using Microsoft.AspNetCore.Mvc;
using CMS.Data.Entities;
using CMS.Data; // Phải có dòng này để dùng lớp User

namespace CMS.Backend.Controllers
{
    public class UserController : Controller
    {

        private readonly ApplicationDbContext _context;

        // Hàm Index: Hiển thị danh sách thành viên quản trị
        public UserController(ApplicationDbContext context)
        {
            _context = context;
        }
        public IActionResult Index()
        {
            var User = _context.Users.ToList(); // Lấy tất cả bài viết
            return View(User);
        }
    }
}
