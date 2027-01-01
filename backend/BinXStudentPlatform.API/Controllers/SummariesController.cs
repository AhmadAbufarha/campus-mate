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
[Authorize(Roles = "Student,Teacher,Admin")]
public class SummariesController : ControllerBase
{
    private readonly AppDbContext _db;

    public SummariesController(AppDbContext db) => _db = db;

    // Get all summaries
    [HttpGet]
    public async Task<ActionResult<ApiResponse<List<SummaryDto>>>> GetAll(
        [FromQuery] int? courseId,
        [FromQuery] int? userId)
    {
        var query = _db.Summaries.AsQueryable();

        // Students and teachers can only see approved summaries
        if (!User.IsInRole("Admin"))
            query = query.Where(s => s.Status == SummaryStatus.Approved);

        if (courseId.HasValue)
            query = query.Where(s => s.CourseId == courseId.Value);

        if (userId.HasValue)
            query = query.Where(s => s.UserId == userId.Value);

        var summaries = await query
            .OrderByDescending(s => s.UploadDate)
            .Select(s => new SummaryDto(
                s.SummaryId,
                s.Title,
                s.FileUrl,
                s.UploadDate,
                s.UserId,
                s.CourseId,
                s.Status))
            .ToListAsync();

        return Ok(new ApiResponse<List<SummaryDto>> { Data = summaries });
    }

    // Get summary by ID
    [HttpGet("{id:int}")]
    public async Task<ActionResult<ApiResponse<SummaryDto>>> GetById(int id)
    {
        var query = _db.Summaries.Where(s => s.SummaryId == id);

        if (!User.IsInRole("Admin"))
            query = query.Where(s => s.Status == SummaryStatus.Approved);

        var summary = await query
            .Select(s => new SummaryDto(
                s.SummaryId,
                s.Title,
                s.FileUrl,
                s.UploadDate,
                s.UserId,
                s.CourseId,
                s.Status))
            .FirstOrDefaultAsync();

        if (summary is null)
            return NotFound(new ApiResponse<SummaryDto> { Success = false });

        return Ok(new ApiResponse<SummaryDto> { Data = summary });
    }

    // Create summary
    [HttpPost]
    public async Task<ActionResult<ApiResponse<SummaryDto>>> Create(
        [FromBody] CreateSummaryDto dto)
    {
        var courseExists = await _db.Courses
            .AnyAsync(c => c.CourseId == dto.CourseId);

        if (!courseExists)
            return BadRequest(new ApiResponse<SummaryDto> { Success = false });

        var userId = int.Parse(
            User.FindFirstValue(ClaimTypes.NameIdentifier)!);

        // Student summaries need admin approval.
        // Teacher and Admin summaries are approved immediately.
        var status = User.IsInRole("Student")
            ? SummaryStatus.Pending
            : SummaryStatus.Approved;

        var summary = new Summary
        {
            Title = dto.Title,
            FileUrl = dto.FileUrl,
            UploadDate = DateTime.UtcNow,
            UserId = userId,
            CourseId = dto.CourseId,
            Status = status
        };

        _db.Summaries.Add(summary);
        await _db.SaveChangesAsync();

        var result = new SummaryDto(
            summary.SummaryId,
            summary.Title,
            summary.FileUrl,
            summary.UploadDate,
            summary.UserId,
            summary.CourseId,
            summary.Status);

        return CreatedAtAction(
            nameof(GetById),
            new { id = summary.SummaryId },
            new ApiResponse<SummaryDto> { Data = result });
    }

    // Update summary
    [HttpPut("{id:int}")]
    public async Task<ActionResult<ApiResponse<SummaryDto>>> Update(
        int id,
        [FromBody] UpdateSummaryDto dto)
    {
        var summary = await _db.Summaries.FindAsync(id);

        if (summary is null)
            return NotFound(new ApiResponse<SummaryDto> { Success = false });

        var userId = int.Parse(
            User.FindFirstValue(ClaimTypes.NameIdentifier)!);

        if (!User.IsInRole("Admin"))
        {
            if (summary.UserId != userId)
                return Forbid();

            // Student can update only pending requests.
            if (User.IsInRole("Student") &&
                summary.Status != SummaryStatus.Pending)
                return Forbid();

            // Teacher can update only their approved summaries.
            if (User.IsInRole("Teacher") &&
                summary.Status != SummaryStatus.Approved)
                return Forbid();
        }

        summary.Title = dto.Title;
        summary.FileUrl = dto.FileUrl;

        await _db.SaveChangesAsync();

        var result = new SummaryDto(
            summary.SummaryId,
            summary.Title,
            summary.FileUrl,
            summary.UploadDate,
            summary.UserId,
            summary.CourseId,
            summary.Status);

        return Ok(new ApiResponse<SummaryDto> { Data = result });
    }

    // Delete summary
    [HttpDelete("{id:int}")]
    public async Task<ActionResult<ApiResponse<object>>> Delete(int id)
    {
        var summary = await _db.Summaries.FindAsync(id);

        if (summary is null)
            return NotFound(new ApiResponse<object> { Success = false });

        var userId = int.Parse(
            User.FindFirstValue(ClaimTypes.NameIdentifier)!);

        if (!User.IsInRole("Admin") && summary.UserId != userId)
            return Forbid();

        _db.Summaries.Remove(summary);
        await _db.SaveChangesAsync();

        return Ok(new ApiResponse<object> { Data = null });
    }

    // Approve summary - Admin only
    [HttpPatch("{id:int}/approve")]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<ApiResponse<SummaryDto>>> Approve(int id)
    {
        var summary = await _db.Summaries.FindAsync(id);

        if (summary is null)
            return NotFound(new ApiResponse<SummaryDto> { Success = false });

        if (summary.Status != SummaryStatus.Pending)
            return BadRequest(new ApiResponse<SummaryDto> { Success = false });

        summary.Status = SummaryStatus.Approved;

        await _db.SaveChangesAsync();

        var result = new SummaryDto(
            summary.SummaryId,
            summary.Title,
            summary.FileUrl,
            summary.UploadDate,
            summary.UserId,
            summary.CourseId,
            summary.Status);

        return Ok(new ApiResponse<SummaryDto> { Data = result });
    }

    // Reject summary - Admin only
    [HttpPatch("{id:int}/reject")]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<ApiResponse<SummaryDto>>> Reject(int id)
    {
        var summary = await _db.Summaries.FindAsync(id);

        if (summary is null)
            return NotFound(new ApiResponse<SummaryDto> { Success = false });

        if (summary.Status != SummaryStatus.Pending)
            return BadRequest(new ApiResponse<SummaryDto> { Success = false });

        summary.Status = SummaryStatus.Rejected;

        await _db.SaveChangesAsync();

        var result = new SummaryDto(
            summary.SummaryId,
            summary.Title,
            summary.FileUrl,
            summary.UploadDate,
            summary.UserId,
            summary.CourseId,
            summary.Status);

        return Ok(new ApiResponse<SummaryDto> { Data = result });
    }
}