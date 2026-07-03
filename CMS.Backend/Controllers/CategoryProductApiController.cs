// Ho tên : Phan Tuấn Anh
// MSSV: 2122110381
using CMS.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CMS.Backend.Controllers
{
    [Route("api/CategoriesProducts")]
    [ApiController]
    public class CategoryProductApiController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public CategoryProductApiController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/CategoriesProducts
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var list = await _context.CategoriesProducts.ToListAsync();
            return Ok(list);
        }

        // GET: api/CategoriesProducts/5
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var item = await _context.CategoriesProducts.FindAsync(id);
            if (item == null) return NotFound();
            return Ok(item);
        }
    }
}