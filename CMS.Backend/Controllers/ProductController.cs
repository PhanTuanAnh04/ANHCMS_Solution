using CMS.Data;
using CMS.Data.Entities;
using Microsoft.AspNetCore.Mvc;
namespace CMS.Backend.Controllers
{
    public class ProductController : Controller
    {
        private readonly ApplicationDbContext _context;
        public ProductController(ApplicationDbContext context)
        {
            _context = context;
        }
        public IActionResult Index()
        {
            var list = _context.Products.ToList();
            return View(list);
        }
        public IActionResult Create() => View();
        [HttpPost]
        public async Task<IActionResult> Create(Product model, IFormFile imageFile)
        {
            if (imageFile != null && imageFile.Length > 0)
            {
                var fileName = Guid.NewGuid().ToString() + Path.GetExtension(imageFile.FileName);
                var savePath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot/images", fileName);
                using (var stream = new FileStream(savePath, FileMode.Create))
                {
                    await imageFile.CopyToAsync(stream);
                }
                model.ImageUrl = "/images/" + fileName;
            }
            ModelState.Clear();
            _context.Products.Add(model);
            _context.SaveChanges();
            return RedirectToAction("Index");
        }
        public IActionResult Edit(int id)
        {
            var item = _context.Products.Find(id);
            if (item == null) return NotFound();
            return View(item);
        }
        [HttpPost]
        public async Task<IActionResult> Edit(Product model, IFormFile imageFile)
        {
            // Lấy sản phẩm gốc từ DB
            var existing = _context.Products.Find(model.Id);
            if (existing == null) return NotFound();

            // Cập nhật thông tin
            existing.Name = model.Name;
            existing.Description = model.Description;
            existing.Price = model.Price;
            existing.StockQuantity = model.StockQuantity;

            // Chỉ đổi ảnh nếu có upload ảnh mới
            if (imageFile != null && imageFile.Length > 0)
            {
                var fileName = Guid.NewGuid().ToString() + Path.GetExtension(imageFile.FileName);
                var savePath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot/images", fileName);
                using (var stream = new FileStream(savePath, FileMode.Create))
                {
                    await imageFile.CopyToAsync(stream);
                }
                existing.ImageUrl = "/images/" + fileName;
            }

            _context.Products.Update(existing);
            _context.SaveChanges();
            return RedirectToAction("Index");
        }
        public IActionResult Delete(int id)
        {
            var item = _context.Products.Find(id);
            if (item == null) return NotFound();
            _context.Products.Remove(item);
            _context.SaveChanges();
            return RedirectToAction("Index");
        }
    }
}