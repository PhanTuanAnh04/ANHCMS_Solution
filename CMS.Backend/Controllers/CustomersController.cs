//Ho tên : Phan Tuấn Anh
// MSSV :2122110381
//Ngày làm : 16/05/2026
using CMS.Data;
using CMS.Data.Entities;
using Microsoft.AspNetCore.Mvc;

namespace CMS.Backend.Controllers
{
    public class CustomersController : Controller
    {
        private readonly ApplicationDbContext _context;

        public CustomersController(ApplicationDbContext context)
        {
            _context = context;
        }

        // Hiển thị danh sách khách hàng
        public IActionResult Index()
        {
            var customers = _context.Customers.ToList();
            return View(customers);
        }

        // Form thêm mới
        public IActionResult Create() => View();

        [HttpPost]
        public IActionResult Create(Customer model)
        {
            ModelState.Remove("Password");
            if (ModelState.IsValid)
            {
                _context.Customers.Add(model);
                _context.SaveChanges();
                return RedirectToAction("Index");
            }
            return View(model);
        }

        // Form sửa
        public IActionResult Edit(int id)
        {
            var item = _context.Customers.Find(id);
            if (item == null) return NotFound();
            return View(item);
        }

        [HttpPost]
        public IActionResult Edit(Customer model)
        {
            ModelState.Remove("Password");
            if (ModelState.IsValid)
            {
                var existing = _context.Customers.Find(model.Id);
                if (existing == null) return NotFound();

                existing.FullName = model.FullName;
                existing.Email = model.Email;
                existing.Phone = model.Phone;
                existing.Address = model.Address;

                _context.SaveChanges();
                return RedirectToAction("Index");
            }
            return View(model);
        }

        // Xóa
        public IActionResult Delete(int id)
        {
            var item = _context.Customers.Find(id);
            if (item == null) return NotFound();
            _context.Customers.Remove(item);
            _context.SaveChanges();
            return RedirectToAction("Index");
        }
    }
}