using CMS.Backend.Services;

namespace CMS.Backend.Services
{
    // Bản giả lập: không gửi email thật, chỉ ghi log ra Console để demo
    // Khi nào có App Password thật, chỉ cần đổi dòng đăng ký ở Program.cs
    // từ FakeEmailService sang EmailService là chạy gửi thật ngay.
    public class FakeEmailService : IEmailService
    {
        private readonly ILogger<FakeEmailService> _logger;

        public FakeEmailService(ILogger<FakeEmailService> logger)
        {
            _logger = logger;
        }

        public Task SendEmailAsync(string toEmail, string subject, string htmlBody)
        {
            _logger.LogInformation("======== [GIẢ LẬP GỬI EMAIL] ========");
            _logger.LogInformation("Đến: {ToEmail}", toEmail);
            _logger.LogInformation("Tiêu đề: {Subject}", subject);
            _logger.LogInformation("Nội dung:\n{Body}", htmlBody);
            _logger.LogInformation("======================================");

            // Giả lập gửi thành công ngay lập tức
            return Task.CompletedTask;
        }
    }
}