using CMS.Data;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class PostsController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public PostsController(ApplicationDbContext context)
    {
        _context = context;
    }

    // ========== BƯỚC 1: LẤY TẤT CẢ BÀI VIẾT MỚI NHẤT ==========
    [HttpGet]
    public IActionResult GetAll()
    {
        var posts = _context.Posts
            .OrderByDescending(p => p.Id)
            .Select(p => new {
                p.Id,
                p.Title,
                p.ImageUrl,
                p.CreatedDate,
                CategoryName = p.Category.Name
            })
            .ToList();

        return Ok(posts);
    }

    // ========== BƯỚC 2: LẤY BÀI VIẾT THEO DANH MỤC ==========
    [HttpGet("category/{categoryId}")]
    public IActionResult GetByCategory(int categoryId)
    {
        var posts = _context.Posts
            .Where(p => p.CategoryId == categoryId)
            .Select(p => new {
                p.Id,
                p.Title,
                p.ImageUrl,
                p.CreatedDate
            })
            .ToList();

        return Ok(posts);
    }

    // ========== BƯỚC 3: LẤY CHI TIẾT 1 BÀI VIẾT ==========
    [HttpGet("{id}")]
    public IActionResult GetDetail(int id)
    {
        var post = _context.Posts
            .FirstOrDefault(p => p.Id == id);

        if (post == null)
        {
            return NotFound(new { message = "Không tìm thấy bài viết này trong hệ thống" });
        }

        return Ok(post);
    }
}