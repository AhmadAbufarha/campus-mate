using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BinXStudentPlatform.API.Data;
using BinXStudentPlatform.API.Dtos;
using BinXStudentPlatform.API.Models;

namespace BinXStudentPlatform.API.Controllers;

[ApiController]
[Route("api/v1/summaries")]
[Authorize]
public class SummariesController : ControllerBase
{
    private readonly AppDbContext _db;

    public SummariesController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<ApiResponse<List<SummaryDto>>>> GetAll([FromQuery] int? courseId, [FromQuery] int? userId)
    {
        var query = _db.Summaries.AsQueryable();

        if (courseId.HasValue)
            query = query.Where(s => s.CourseId == courseId.Value);

        if (userId.HasValue)
            query = query.Where(s => s.UserId == userId.Value);

        var summaries = await query
            .OrderByDescending(s => s.UploadDate)
            .Select(s => new SummaryDto(s.SummaryId, s.Title, s.FileUrl, s.UploadDate, s.UserId, s.CourseId))
            .ToListAsync();

        return Ok(new ApiResponse<List<SummaryDto>> { Data = summaries });
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<ApiResponse<SummaryDto>>> GetById(int id)
    {
        var summary = await _db.Summaries
            .Where(s => s.SummaryId == id)
            .Select(s => new SummaryDto(s.SummaryId, s.Title, s.FileUrl, s.UploadDate, s.UserId, s.CourseId))
            .FirstOrDefaultAsync();

        if (summary is null)
            return NotFound(new ApiResponse<SummaryDto> { Success = false });

        return Ok(new ApiResponse<SummaryDto> { Data = summary });
    }

    [HttpPost]
    public async Task<ActionResult<ApiResponse<SummaryDto>>> Create([FromBody] CreateSummaryDto dto)
    {
        var courseExists = await _db.Courses.AnyAsync(c => c.CourseId == dto.CourseId);
        if (!courseExists)
            return BadRequest(new ApiResponse<SummaryDto> { Success = false });

        var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

        var summary = new Summary
        {
            Title = dto.Title,
            FileUrl = dto.FileUrl,
            UploadDate = DateTime.UtcNow,
            UserId = userId,
            CourseId = dto.CourseId
        };

        _db.Summaries.Add(summary);
        await _db.SaveChangesAsync();

        var result = new SummaryDto(summary.SummaryId, summary.Title, summary.FileUrl, summary.UploadDate, summary.UserId, summary.CourseId);

        return CreatedAtAction(nameof(GetById), new { id = summary.SummaryId },
            new ApiResponse<SummaryDto> { Data = result });
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<ApiResponse<SummaryDto>>> Update(int id, [FromBody] UpdateSummaryDto dto)
    {
        var summary = await _db.Summaries.FindAsync(id);
        if (summary is null)
            return NotFound(new ApiResponse<SummaryDto> { Success = false });

        var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        if (!User.IsInRole("Admin") && summary.UserId != userId)
            return Forbid();

        summary.Title = dto.Title;
        summary.FileUrl = dto.FileUrl;
        await _db.SaveChangesAsync();

        var result = new SummaryDto(summary.SummaryId, summary.Title, summary.FileUrl, summary.UploadDate, summary.UserId, summary.CourseId);
        return Ok(new ApiResponse<SummaryDto> { Data = result });
    }

    [HttpDelete("{id:int}")]
    public async Task<ActionResult<ApiResponse<object>>> Delete(int id)
    {
        var summary = await _db.Summaries.FindAsync(id);
        if (summary is null)
            return NotFound(new ApiResponse<object> { Success = false });

        var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        if (!User.IsInRole("Admin") && summary.UserId != userId)
            return Forbid();

        _db.Summaries.Remove(summary);
        await _db.SaveChangesAsync();

        return Ok(new ApiResponse<object> { Data = null });
    }
}