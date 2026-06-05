//Ho tên : Phan Tuấn Anh
// MSSV :2122110381
//Ngày làm : 16/05/2026
using CMS.Data;
using Microsoft.AspNetCore.Mvc;

namespace CMS.Backend.Controllers
{
    [ApiController]
    [Route("api/orders")]
    public class OrdersApiController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public OrdersApiController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/orders - Lấy tất cả đơn hàng
        [HttpGet]
        public IActionResult GetAll()
        {
            var orders = _context.Orders
                .OrderByDescending(o => o.Id)
                .Select(o => new {
                    o.Id,
                    o.OrderDate,
                    o.Status,
                    StatusText = o.Status == 0 ? "Chờ duyệt" :
                                 o.Status == 1 ? "Đang giao" : "Đã xong",
                    o.Notes,
                    CustomerName = o.Customer.FullName
                })
                .ToList();

            return Ok(orders);
        }

        // GET: api/orders/5 - Lấy chi tiết 1 đơn hàng
        [HttpGet("{id}")]
        public IActionResult GetDetail(int id)
        {
            var order = _context.Orders
                .Select(o => new {
                    o.Id,
                    o.OrderDate,
                    o.Status,
                    StatusText = o.Status == 0 ? "Chờ duyệt" :
                                 o.Status == 1 ? "Đang giao" : "Đã xong",
                    o.Notes,
                    CustomerName = o.Customer.FullName,
                    Items = o.OrderDetails.Select(d => new {
                        d.ProductId,
                        ProductName = d.Product.Name,
                        d.Quantity,
                        d.UnitPrice,
                        Total = d.Quantity * d.UnitPrice
                    })
                })
                .FirstOrDefault(o => o.Id == id);

            if (order == null)
                return NotFound(new { message = "Không tìm thấy đơn hàng này" });

            return Ok(order);
        }
    }
}