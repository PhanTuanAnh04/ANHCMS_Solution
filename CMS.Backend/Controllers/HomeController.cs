//Ho tên : Phan Tuan Anh
// MSSV :2122110381
//Ngày làm : 03/06/2026
using CMS.Backend.Models;
using CMS.Data;
using Microsoft.AspNetCore.Mvc;
using System.Diagnostics;

namespace CMS.Backend.Controllers
{
    public class HomeController : Controller
    {
        private readonly ILogger<HomeController> _logger;
        private readonly ApplicationDbContext _context; 

        public HomeController(ILogger<HomeController> logger, ApplicationDbContext context)
        {
            _logger = logger;
            _context = context;
        }

        public IActionResult Index()
        {
            ViewBag.TotalPosts = _context.Posts.Count();
            ViewBag.TotalProducts = _context.Products.Count();
            ViewBag.TotalCustomers = _context.Customers.Count();
            ViewBag.TotalOrders = _context.Orders.Count();

            ViewBag.LatestPosts = _context.Posts
                .OrderByDescending(p => p.Id)
                .Take(5)
                .ToList();

            ViewBag.LatestProducts = _context.Products
                .OrderByDescending(p => p.Id)
                .Take(5)
                .ToList();

            ViewBag.LatestOrders = _context.Orders
                .OrderByDescending(o => o.Id)
                .Take(5)
                .ToList();

            return View();
        }

        public IActionResult Privacy()
        {
            return View();
        }

        [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
        public IActionResult Error()
        {
            return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
        }
    }
}