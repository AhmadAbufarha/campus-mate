using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BinXStudentPlatform.API.Data;
using BinXStudentPlatform.API.Dtos;
using BinXStudentPlatform.API.Models;

namespace BinXStudentPlatform.API.Controllers;

[ApiController]
[Route("api/v1/users")]
[Authorize]
public class UsersController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly IPasswordHasher<User> _hasher;

    public UsersController(AppDbContext db, IPasswordHasher<User> hasher)
    {
        _db = db;
        _hasher = hasher;
    }

    [HttpGet("me")]
    public async Task<ActionResult<ApiResponse<UserDto>>> GetMe()
    {
        var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var user = await _db.Users.FindAsync(userId);
        if (user is null)
            return NotFound(new ApiResponse<UserDto> { Success = false });

        var dto = new UserDto(user.UserId, user.FullName, user.Email, user.UniversityId, user.Role.ToString());
        return Ok(new ApiResponse<UserDto> { Data = dto });
    }

    [HttpPut("me")]
    public async Task<ActionResult<ApiResponse<UserDto>>> UpdateMe([FromBody] UpdateProfileDto dto)
    {
        var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var user = await _db.Users.FindAsync(userId);
        if (user is null)
            return NotFound(new ApiResponse<UserDto> { Success = false });

        var universityExists = await _db.Universities.AnyAsync(u => u.UniversityId == dto.UniversityId);
        if (!universityExists)
            return BadRequest(new ApiResponse<UserDto> { Success = false });

        user.FullName = dto.FullName;
        user.UniversityId = dto.UniversityId;
        await _db.SaveChangesAsync();

        var result = new UserDto(user.UserId, user.FullName, user.Email, user.UniversityId, user.Role.ToString());
        return Ok(new ApiResponse<UserDto> { Data = result });
    }

    [HttpPost("me/change-password")]
    public async Task<ActionResult<ApiResponse<object>>> ChangePassword([FromBody] ChangePasswordDto dto)
    {
        var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var user = await _db.Users.FindAsync(userId);
        if (user is null)
            return NotFound(new ApiResponse<object> { Success = false });

        var verify = _hasher.VerifyHashedPassword(user, user.PasswordHash, dto.CurrentPassword);
        if (verify == PasswordVerificationResult.Failed)
            return BadRequest(new ApiResponse<object> { Success = false });

        user.PasswordHash = _hasher.HashPassword(user, dto.NewPassword);
        await _db.SaveChangesAsync();

        return Ok(new ApiResponse<object> { Data = null });
    }

    [HttpGet]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<ApiResponse<List<UserDto>>>> GetAll()
    {
        var users = await _db.Users.OrderBy(u => u.UserId).ToListAsync();
        var result = users.Select(u => new UserDto(u.UserId, u.FullName, u.Email, u.UniversityId, u.Role.ToString())).ToList();
        return Ok(new ApiResponse<List<UserDto>> { Data = result });
    }
}