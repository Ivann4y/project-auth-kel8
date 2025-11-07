using Microsoft.AspNetCore.Mvc;

namespace bl_dotnet.Controllers
{
    [ApiController]
    [Route("auth")]
    public class AuthController : ControllerBase
    {
        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginRequest request)
        {
            // Untuk sekarang dummy dulu
            if (request.Username == "ivan" && request.Password == "12345")
            {
                return Ok(new { message = "Login berhasil ✅" });
            }

            return Unauthorized(new { message = "Username atau password salah ❌" });
        }
    }

    public class LoginRequest
    {
        public string Username { get; set; } = "";
        public string Password { get; set; } = "";
    }
}
