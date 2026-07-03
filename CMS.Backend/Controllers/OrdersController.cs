//Ho tên : Phan Tuấn Anh
// MSSV :2122110381
//Ngày làm : 16/05/2026
using CMS.Data;
using CMS.Data.Entities;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CMS.Backend.Controllers
{
    public class OrdersController : Controller
    {
        private readonly ApplicationDbContext _context;

        public OrdersController(ApplicationDbContext context)
        {
            _context = context;
        }

        // Danh sách đơn hàng kèm tên khách hàng
        public IActionResult Index()
        {
            var orders = _context.Orders
                .Include(o => o.Customer)
                .ToList();
            return View(orders);
        }

        // Chi tiết đơn hàng
        public IActionResult Details(int id)
        {
            var order = _context.Orders
                .Include(o => o.Customer)
                .Include(o => o.OrderDetails)
                    .ThenInclude(od => od.Product)
                .FirstOrDefault(o => o.Id == id);

            if (order == null) return NotFound();
            return View(order);
        }

        // Form sửa - GET
        public IActionResult Edit(int id)
        {
            var order = _context.Orders
                .Include(o => o.Customer)        // ← thêm: load thông tin khách hàng
                .Include(o => o.OrderDetails)    // ← thêm: load chi tiết đơn hàng
                    .ThenInclude(od => od.Product) // ← thêm: load sản phẩm
                .FirstOrDefault(o => o.Id == id); // ← đổi Find() → FirstOrDefault()

            if (order == null) return NotFound();
            return View(order);
        }

        // Form sửa - POST
        [HttpPost]
        public IActionResult Edit(Order model)
        {
            ModelState.Remove("Customer");
            ModelState.Remove("OrderDetails");

            if (ModelState.IsValid)
            {
                var existing = _context.Orders.Find(model.Id);
                if (existing == null) return NotFound();

                existing.OrderDate = model.OrderDate;
                existing.Status = model.Status;
                existing.Notes = model.Notes;
                _context.SaveChanges();

                return RedirectToAction("Index");
            }

            // Nếu lỗi validation, cần load lại Customer và OrderDetails để View hiển thị đúng
            var order = _context.Orders
                .Include(o => o.Customer)
                .Include(o => o.OrderDetails)
                    .ThenInclude(od => od.Product)
                .FirstOrDefault(o => o.Id == model.Id);

            return View(order);
        }

        // Xóa
        public IActionResult Delete(int id)
        {
            var order = _context.Orders.Find(id);
            if (order == null) return NotFound();
            _context.Orders.Remove(order);
            _context.SaveChanges();
            return RedirectToAction("Index");
        }
    }
}