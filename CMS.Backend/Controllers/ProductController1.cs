using CMS.Data;
using Microsoft.AspNetCore.Mvc;

namespace CMS.Backend.Controllers
{
    public class ProductController1 : Controller
    {
        private readonly ApplicationDbContext _context;

        // Hàm Index: Hiển thị danh sách thành viên quản trị
        public ProductController1(ApplicationDbContext context)
        {
            _context = context;
        }
        public IActionResult Index()
        {
            var Product = _context.Products.ToList(); // Lấy tất cả bài viết
            return View(Product);

        }
    }
}