using CMS.Data;
using CMS.Data.Entities;
using Microsoft.AspNetCore.Mvc;
using BCrypt.Net;

namespace CMS.Backend.Controllers
{
    [Route("api/Customers")]
    [ApiController]
    public class CustomersApiController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        public CustomersApiController(ApplicationDbContext context)
        {
            _context = context;
        }

        // POST: api/Customers/register
        [HttpPost("register")]
        public IActionResult Register([FromBody] Customer model)
        {
            //Kiểm tra trùng Email
            if (_context.Customers.Any(c => c.Email == model.Email))
                return BadRequest(new { message = "Email đã được sử dụng!" });
            //Mã hóa mật khẩu tự động trước khi lưu: dòng
            model.Password = BCrypt.Net.BCrypt.HashPassword(model.Password);
            _context.Customers.Add(model);
            _context.SaveChanges();
            return Ok(new { message = "Đăng ký thành công!" });
        }

        // POST: api/Customers/login
        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginRequest model)
        {
            var customer = _context.Customers
                .FirstOrDefault(c => c.Email == model.Email);

            if (customer == null)
                return Unauthorized(new { message = "Email hoặc mật khẩu không đúng!" });

            if (!BCrypt.Net.BCrypt.Verify(model.Password, customer.Password))
                return Unauthorized(new { message = "Email hoặc mật khẩu không đúng!" });

            return Ok(new { message = "Đăng nhập thành công!", customer.FullName, customer.Email, customer.Phone, customer.Address });
        }
    }

    public class LoginRequest
    {
        public string Email { get; set; }
        public string Password { get; set; }
    }
}