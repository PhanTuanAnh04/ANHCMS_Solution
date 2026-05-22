//Ho tên : Phan Tuấn Anh
// MSSV :2122110381
//Ngày làm : 16/05/2026
using CMS.Data;
using Microsoft.AspNetCore.Mvc;

namespace CMS.Backend.Controllers
{
    public class CustomersController : Controller
    {
        private readonly ApplicationDbContext _context;

        // Hàm Index: Hiển thị danh sách khách hàng
        public CustomersController(ApplicationDbContext context)
        {
            _context = context;
        }

        public IActionResult Index()
        {
            var customers = _context.Customers.ToList(); // Lấy tất cả khách hàng
            return View(customers);
        }
    }
}