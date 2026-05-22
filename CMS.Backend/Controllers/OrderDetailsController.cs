//Ho tên : Phan Tuấn Anh
// MSSV :2122110381
//Ngày làm : 16/05/2026
using CMS.Data;
using Microsoft.AspNetCore.Mvc;

namespace CMS.Backend.Controllers
{
    public class OrderDetailsController : Controller
    {
        private readonly ApplicationDbContext _context;

        // Hàm Index: Hiển thị danh sách chi tiết đơn hàng
        public OrderDetailsController(ApplicationDbContext context)
        {
            _context = context;
        }

        public IActionResult Index()
        {
            var orderDetails = _context.OrderDetails.ToList(); // Lấy tất cả chi tiết đơn hàng
            return View(orderDetails);
        }
    }
}