//Ho tên : Phan Tuấn Anh
// MSSV :2122110381
//Ngày làm : 16/05/2026
using System.ComponentModel.DataAnnotations.Schema;

namespace CMS.Data.Entities
{
    public class CategoryProduct
    {
        public int CategoryId { get; set; }
        public virtual Category? Category { get; set; }

        public int ProductId { get; set; }
        public virtual Product? Product { get; set; }
    }
}