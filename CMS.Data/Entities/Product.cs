//Ho tên : Phan Tuấn Anh
// MSSV :2122110381
//Ngày làm : 16/05/2026

using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CMS.Data.Entities
{
    public class Product
    {
        [Key]

        public int Id { get; set; }


        [Required(ErrorMessage = "Tên sản phẩm không được để trống")]

        public string Name { get; set; }


        public string? Description { get; set; }


        [Range(0, double.MaxValue)]

        [Column(TypeName = "decimal(18,2)")]

        public decimal Price { get; set; }


        public int StockQuantity { get; set; }


        public string? ImageUrl { get; set; }


        // Khóa ngoại nối tới CategoryProduct

        public int CategoryProductId { get; set; }


        [ForeignKey("CategoryProductId")]

        public virtual CategoryProduct? CategoryProduct { get; set; }
    }
}
