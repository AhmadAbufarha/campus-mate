namespace BinXStudentPlatform.API.Dtos.Auth;

public record AuthUserDto(int Id, string FullName, string University);

public class AuthResponse
{
    public bool Success { get; set; } = true;
    public string? Message { get; set; }
    public string Token { get; set; } = string.Empty;
    public int? UserId { get; set; }
    public AuthUserDto? User { get; set; }
}