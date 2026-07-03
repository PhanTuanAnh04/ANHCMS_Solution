//Ho tên : Phan Tuấn Anh
// MSSV :2122110381
//Ngày làm : 16/05/2026
using CMS.Data;
using CMS.Data.Entities;
using CMS.Backend.Services;
using Microsoft.AspNetCore.Mvc;
using System.Text;

namespace CMS.Backend.Controllers
{
    [ApiController]
    [Route("api/orders")]
    public class OrdersApiController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly IEmailService _emailService;

        public OrdersApiController(ApplicationDbContext context, IEmailService emailService)
        {
            _context = context;
            _emailService = emailService;
        }

        // GET: api/orders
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
                                 o.Status == 1 ? "Đang giao" :
                                 o.Status == 2 ? "Đã xong" : "Đã hủy",
                    o.Notes,
                    CustomerName = o.Customer.FullName
                })
                .ToList();
            return Ok(orders);
        }

        // GET: api/orders/5
        [HttpGet("{id}")]
        public IActionResult GetDetail(int id)
        {
            var order = _context.Orders
                .Select(o => new {
                    o.Id,
                    o.OrderDate,
                    o.Status,
                    StatusText = o.Status == 0 ? "Chờ duyệt" :
                                 o.Status == 1 ? "Đang giao" :
                                 o.Status == 2 ? "Đã xong" : "Đã hủy",
                    o.Notes,
                    CustomerName = o.Customer.FullName,
                    Items = o.OrderDetails.Select(d => new {
                        d.ProductId,
                        ProductName = d.Product.Name,
                        ImageUrl = d.Product.ImageUrl,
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

        // POST: api/orders
        [HttpPost]
        public async Task<IActionResult> CreateOrder([FromBody] OrderRequest model)
        {
            var customer = _context.Customers
                .FirstOrDefault(c => c.Phone == model.Phone);

            if (customer == null)
            {
                try
                {
                    customer = new Customer
                    {
                        FullName = model.CustomerName,
                        Email = model.Phone + "@guest.com",
                        Phone = model.Phone,
                        Address = model.Address,
                        Password = BCrypt.Net.BCrypt.HashPassword("123456")
                    };
                    _context.Customers.Add(customer);
                    _context.SaveChanges();
                }
                catch
                {
                    customer = _context.Customers.FirstOrDefault(c => c.Phone == model.Phone);
                    if (customer == null)
                        return BadRequest(new { message = "Không thể tạo khách hàng!" });
                }
            }

            var order = new Order
            {
                CustomerId = customer.Id,
                OrderDate = DateTime.Now,
                Status = 0,
                Notes = model.Note
            };
            _context.Orders.Add(order);
            _context.SaveChanges();

            // Danh sách sản phẩm để build nội dung email
            var emailItemsBuilder = new StringBuilder();
            decimal emailTotal = 0;

            foreach (var item in model.Items)
            {
                var product = _context.Products.Find(item.ProductId);
                if (product == null)
                    return BadRequest(new { message = "Sản phẩm không tồn tại!" });
                if (product.StockQuantity < item.Quantity)
                    return BadRequest(new { message = $"Sản phẩm '{product.Name}' không đủ số lượng trong kho!" });

                product.StockQuantity = product.StockQuantity - item.Quantity;

                var detail = new OrderDetail
                {
                    OrderId = order.Id,
                    ProductId = item.ProductId,
                    Quantity = item.Quantity,
                    UnitPrice = item.UnitPrice
                };
                _context.OrderDetails.Add(detail);

                var lineTotal = item.Quantity * item.UnitPrice;
                emailTotal += lineTotal;
                emailItemsBuilder.Append(
                    $"<tr>" +
                    $"<td style='padding:8px;border:1px solid #ddd;'>{product.Name}</td>" +
                    $"<td style='padding:8px;border:1px solid #ddd;text-align:center;'>{item.Quantity}</td>" +
                    $"<td style='padding:8px;border:1px solid #ddd;text-align:right;'>{item.UnitPrice:N0}đ</td>" +
                    $"<td style='padding:8px;border:1px solid #ddd;text-align:right;'>{lineTotal:N0}đ</td>" +
                    $"</tr>");
            }
            _context.SaveChanges();

            // Gửi email xác nhận đơn hàng cho khách
            try
            {
                var emailBody =
                    $"<h2>Cảm ơn bạn đã đặt hàng tại ANHTECH Store!</h2>" +
                    $"<p>Xin chào <b>{customer.FullName}</b>,</p>" +
                    $"<p>Đơn hàng <b>#{order.Id}</b> của bạn đã được ghi nhận với thông tin sau:</p>" +
                    $"<table style='border-collapse:collapse;width:100%;'>" +
                    $"<tr style='background:#f0f0f0;'>" +
                    $"<th style='padding:8px;border:1px solid #ddd;'>Sản phẩm</th>" +
                    $"<th style='padding:8px;border:1px solid #ddd;'>SL</th>" +
                    $"<th style='padding:8px;border:1px solid #ddd;'>Đơn giá</th>" +
                    $"<th style='padding:8px;border:1px solid #ddd;'>Thành tiền</th>" +
                    $"</tr>" +
                    emailItemsBuilder.ToString() +
                    $"</table>" +
                    $"<p style='margin-top:15px;'><b>Tổng cộng: {emailTotal:N0}đ</b></p>" +
                    $"<p>Địa chỉ giao hàng: {customer.Address}</p>" +
                    $"<p>Chúng tôi sẽ liên hệ với bạn sớm để xác nhận giao hàng!</p>";

                await _emailService.SendEmailAsync(customer.Email, $"Xác nhận đơn hàng #{order.Id} - ANHTECH Store", emailBody);
            }
            catch
            {
                // Không để lỗi gửi email làm hỏng luồng đặt hàng
            }

            return Ok(new { message = "Đặt hàng thành công!", orderId = order.Id });
        }

        // PUT: api/orders/5/cancel
        [HttpPut("{id}/cancel")]
        public IActionResult Cancel(int id)
        {
            var order = _context.Orders.Find(id);
            if (order == null) return NotFound();
            if (order.Status != 0)
                return BadRequest(new { message = "Chỉ có thể hủy đơn hàng đang chờ duyệt!" });
            order.Status = 3;
            _context.SaveChanges();
            return Ok(new { message = "Đã hủy đơn hàng!" });
        }

    }

    public class OrderRequest
    {
        public string CustomerName { get; set; }
        public string Phone { get; set; }
        public string Address { get; set; }
        public string? Note { get; set; }
        public List<OrderItemRequest> Items { get; set; }
    }

    public class OrderItemRequest
    {
        public int ProductId { get; set; }
        public int Quantity { get; set; }
        public decimal UnitPrice { get; set; }
    }
}