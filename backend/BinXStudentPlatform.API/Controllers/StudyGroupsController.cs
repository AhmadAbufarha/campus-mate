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
[Authorize]
public class StudyGroupsController : ControllerBase
{
    private readonly AppDbContext _db;

    public StudyGroupsController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<ApiResponse<List<StudyGroupDto>>>> GetAll([FromQuery] int? courseId)
    {
        var query = _db.StudyGroups.AsQueryable();

        if (courseId.HasValue)
            query = query.Where(g => g.CourseId == courseId.Value);

        var groups = await query
            .OrderBy(g => g.Name)
            .Select(g => new StudyGroupDto(g.GroupId, g.Name, g.Description, g.CreatorId, g.CourseId, g.Members.Count))
            .ToListAsync();

        return Ok(new ApiResponse<List<StudyGroupDto>> { Data = groups });
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<ApiResponse<StudyGroupDetailDto>>> GetById(int id)
    {
        var group = await _db.StudyGroups
            .Where(g => g.GroupId == id)
            .Select(g => new StudyGroupDetailDto(
                g.GroupId,
                g.Name,
                g.Description,
                g.CreatorId,
                g.CourseId,
                g.Members.Select(m => new GroupMemberDto(m.UserId, m.User.FullName, m.JoinedAt)).ToList()))
            .FirstOrDefaultAsync();

        if (group is null)
            return NotFound(new ApiResponse<StudyGroupDetailDto> { Success = false });

        return Ok(new ApiResponse<StudyGroupDetailDto> { Data = group });
    }

    [HttpPost]
    public async Task<ActionResult<ApiResponse<StudyGroupDto>>> Create([FromBody] CreateStudyGroupDto dto)
    {
        var courseExists = await _db.Courses.AnyAsync(c => c.CourseId == dto.CourseId);
        if (!courseExists)
            return BadRequest(new ApiResponse<StudyGroupDto> { Success = false });

        var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

        var group = new StudyGroup
        {
            Name = dto.Name,
            Description = dto.Description,
            CourseId = dto.CourseId,
            CreatorId = userId
        };

        _db.StudyGroups.Add(group);
        await _db.SaveChangesAsync();

        _db.GroupMembers.Add(new GroupMember
        {
            GroupId = group.GroupId,
            UserId = userId,
            JoinedAt = DateTime.UtcNow
        });
        await _db.SaveChangesAsync();

        var result = new StudyGroupDto(group.GroupId, group.Name, group.Description, group.CreatorId, group.CourseId, 1);
        return CreatedAtAction(nameof(GetById), new { id = group.GroupId }, new ApiResponse<StudyGroupDto> { Data = result });
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<ApiResponse<StudyGroupDto>>> Update(int id, [FromBody] UpdateStudyGroupDto dto)
    {
        var group = await _db.StudyGroups.Include(g => g.Members).FirstOrDefaultAsync(g => g.GroupId == id);
        if (group is null)
            return NotFound(new ApiResponse<StudyGroupDto> { Success = false });

        var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        if (!User.IsInRole("Admin") && group.CreatorId != userId)
            return Forbid();

        group.Name = dto.Name;
        group.Description = dto.Description;
        await _db.SaveChangesAsync();

        var result = new StudyGroupDto(group.GroupId, group.Name, group.Description, group.CreatorId, group.CourseId, group.Members.Count);
        return Ok(new ApiResponse<StudyGroupDto> { Data = result });
    }

    [HttpDelete("{id:int}")]
    public async Task<ActionResult<ApiResponse<object>>> Delete(int id)
    {
        var group = await _db.StudyGroups.FindAsync(id);
        if (group is null)
            return NotFound(new ApiResponse<object> { Success = false });

        var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        if (!User.IsInRole("Admin") && group.CreatorId != userId)
            return Forbid();

        _db.StudyGroups.Remove(group);
        await _db.SaveChangesAsync();

        return Ok(new ApiResponse<object> { Data = null });
    }

    [HttpPost("{id:int}/join")]
    public async Task<ActionResult<ApiResponse<object>>> Join(int id)
    {
        var groupExists = await _db.StudyGroups.AnyAsync(g => g.GroupId == id);
        if (!groupExists)
            return NotFound(new ApiResponse<object> { Success = false });

        var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var alreadyMember = await _db.GroupMembers.AnyAsync(m => m.GroupId == id && m.UserId == userId);
        if (alreadyMember)
            return Conflict(new ApiResponse<object> { Success = false });

        _db.GroupMembers.Add(new GroupMember
        {
            GroupId = id,
            UserId = userId,
            JoinedAt = DateTime.UtcNow
        });
        await _db.SaveChangesAsync();

        return Ok(new ApiResponse<object> { Data = null });
    }

    [HttpDelete("{id:int}/leave")]
    public async Task<ActionResult<ApiResponse<object>>> Leave(int id)
    {
        var group = await _db.StudyGroups.FindAsync(id);
        if (group is null)
            return NotFound(new ApiResponse<object> { Success = false });

        var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        if (group.CreatorId == userId)
            return BadRequest(new ApiResponse<object> { Success = false });

        var member = await _db.GroupMembers.FirstOrDefaultAsync(m => m.GroupId == id && m.UserId == userId);
        if (member is null)
            return NotFound(new ApiResponse<object> { Success = false });

        _db.GroupMembers.Remove(member);
        await _db.SaveChangesAsync();

        return Ok(new ApiResponse<object> { Data = null });
    }
}