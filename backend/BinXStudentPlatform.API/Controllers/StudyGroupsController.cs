using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BinXStudentPlatform.API.Data;
using BinXStudentPlatform.API.Dtos;
using BinXStudentPlatform.API.Models;

namespace BinXStudentPlatform.API.Controllers;

[ApiController]
[Route("api/v1/study-groups")]
[Authorize(Roles = "Student,Teacher,Admin")]
public class StudyGroupsController : ControllerBase
{
    private readonly AppDbContext _db;

    public StudyGroupsController(AppDbContext db) => _db = db;

    // Get all groups
    [HttpGet]
    public async Task<ActionResult<ApiResponse<List<StudyGroupDto>>>> GetAll(
        [FromQuery] int? courseId)
    {
        var query = _db.StudyGroups.AsQueryable();

        // Students and Teachers can see only approved groups
        if (!User.IsInRole("Admin"))
            query = query.Where(g => g.Status == StudyGroupStatus.Approved);

        if (courseId.HasValue)
            query = query.Where(g => g.CourseId == courseId.Value);

        var groups = await query
            .OrderBy(g => g.Name)
            .Select(g => new StudyGroupDto(
                g.GroupId,
                g.Name,
                g.Description,
                g.WhatsAppLink,
                g.CreatorId,
                g.CourseId,
                g.Status))
            .ToListAsync();

        return Ok(new ApiResponse<List<StudyGroupDto>> { Data = groups });
    }

    // Get group by ID
    [HttpGet("{id:int}")]
    public async Task<ActionResult<ApiResponse<StudyGroupDto>>> GetById(int id)
    {
        var query = _db.StudyGroups.Where(g => g.GroupId == id);

        if (!User.IsInRole("Admin"))
            query = query.Where(g => g.Status == StudyGroupStatus.Approved);

        var group = await query
            .Select(g => new StudyGroupDto(
                g.GroupId,
                g.Name,
                g.Description,
                g.WhatsAppLink,
                g.CreatorId,
                g.CourseId,
                g.Status))
            .FirstOrDefaultAsync();

        if (group is null)
            return NotFound(new ApiResponse<StudyGroupDto> { Success = false });

        return Ok(new ApiResponse<StudyGroupDto> { Data = group });
    }

    // Create group request
    [HttpPost]
    public async Task<ActionResult<ApiResponse<StudyGroupDto>>> Create(
        [FromBody] CreateStudyGroupDto dto)
    {
        var courseExists = await _db.Courses.AnyAsync(
            c => c.CourseId == dto.CourseId);

        if (!courseExists)
            return BadRequest(new ApiResponse<StudyGroupDto> { Success = false });

        var userId = int.Parse(
            User.FindFirstValue(ClaimTypes.NameIdentifier)!);

        // A student cannot request a group if an approved group exists
        if (User.IsInRole("Student"))
        {
            var approvedGroupExists = await _db.StudyGroups.AnyAsync(
                g => g.CourseId == dto.CourseId &&
                     g.Status == StudyGroupStatus.Approved);

            if (approvedGroupExists)
                return Conflict(new ApiResponse<StudyGroupDto>
                {
                    Success = false
                });
        }

        var status = User.IsInRole("Admin")
            ? StudyGroupStatus.Approved
            : StudyGroupStatus.Pending;

        var group = new StudyGroup
        {
            Name = dto.Name,
            Description = dto.Description,
            WhatsAppLink = dto.WhatsAppLink,
            CourseId = dto.CourseId,
            CreatorId = userId,
            Status = status
        };

        _db.StudyGroups.Add(group);
        await _db.SaveChangesAsync();

        var result = new StudyGroupDto(
            group.GroupId,
            group.Name,
            group.Description,
            group.WhatsAppLink,
            group.CreatorId,
            group.CourseId,
            group.Status);

        return CreatedAtAction(
            nameof(GetById),
            new { id = group.GroupId },
            new ApiResponse<StudyGroupDto> { Data = result });
    }

    // Update group
    [HttpPut("{id:int}")]
    public async Task<ActionResult<ApiResponse<StudyGroupDto>>> Update(
        int id,
        [FromBody] UpdateStudyGroupDto dto)
    {
        var group = await _db.StudyGroups
            .FirstOrDefaultAsync(g => g.GroupId == id);

        if (group is null)
            return NotFound(new ApiResponse<StudyGroupDto> { Success = false });

        var userId = int.Parse(
            User.FindFirstValue(ClaimTypes.NameIdentifier)!);

        // Admin can update any group.
        // Student or Teacher can update only their own pending request.
        if (!User.IsInRole("Admin"))
        {
            if (group.CreatorId != userId ||
                group.Status != StudyGroupStatus.Pending)
                return Forbid();
        }

        group.Name = dto.Name;
        group.Description = dto.Description;
        group.WhatsAppLink = dto.WhatsAppLink;

        await _db.SaveChangesAsync();

        var result = new StudyGroupDto(
            group.GroupId,
            group.Name,
            group.Description,
            group.WhatsAppLink,
            group.CreatorId,
            group.CourseId,
            group.Status);

        return Ok(new ApiResponse<StudyGroupDto> { Data = result });
    }

    // Only Admin can delete groups
    [HttpDelete("{id:int}")]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<ApiResponse<object>>> Delete(int id)
    {
        var group = await _db.StudyGroups.FindAsync(id);

        if (group is null)
            return NotFound(new ApiResponse<object> { Success = false });

        _db.StudyGroups.Remove(group);
        await _db.SaveChangesAsync();

        return Ok(new ApiResponse<object> { Data = null });
    }

    // Admin approves a group request
    [HttpPatch("{id:int}/approve")]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<ApiResponse<StudyGroupDto>>> Approve(int id)
    {
        var group = await _db.StudyGroups.FindAsync(id);

        if (group is null)
            return NotFound(new ApiResponse<StudyGroupDto> { Success = false });

        if (group.Status != StudyGroupStatus.Pending)
            return BadRequest(new ApiResponse<StudyGroupDto> { Success = false });

        group.Status = StudyGroupStatus.Approved;
        await _db.SaveChangesAsync();

        var result = new StudyGroupDto(
            group.GroupId,
            group.Name,
            group.Description,
            group.WhatsAppLink,
            group.CreatorId,
            group.CourseId,
            group.Status);

        return Ok(new ApiResponse<StudyGroupDto> { Data = result });
    }

    // Admin rejects a group request
    [HttpPatch("{id:int}/reject")]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<ApiResponse<StudyGroupDto>>> Reject(int id)
    {
        var group = await _db.StudyGroups.FindAsync(id);

        if (group is null)
            return NotFound(new ApiResponse<StudyGroupDto> { Success = false });

        if (group.Status != StudyGroupStatus.Pending)
            return BadRequest(new ApiResponse<StudyGroupDto> { Success = false });

        group.Status = StudyGroupStatus.Rejected;
        await _db.SaveChangesAsync();

        var result = new StudyGroupDto(
            group.GroupId,
            group.Name,
            group.Description,
            group.WhatsAppLink,
            group.CreatorId,
            group.CourseId,
            group.Status);

        return Ok(new ApiResponse<StudyGroupDto> { Data = result });
    }
}