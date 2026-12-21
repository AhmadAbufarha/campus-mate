using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BinXStudentPlatform.API.Data;
using BinXStudentPlatform.API.Dtos;

namespace BinXStudentPlatform.API.Controllers;

[ApiController]
[Route("api/v1/universities")]
public class UniversitiesController : ControllerBase
{
    private readonly AppDbContext _db;

    public UniversitiesController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<ApiResponse<List<UniversityDto>>>> GetAll()
    {
        var universities = await _db.Universities
            .OrderBy(u => u.Name)
            .Select(u => new UniversityDto(u.UniversityId, u.Name))
            .ToListAsync();

        return Ok(new ApiResponse<List<UniversityDto>> { Data = universities });
    }
<<<<<<< HEAD
=======
    [HttpGet("{uniId:int}/courses")]
    public async Task<ActionResult<ApiResponse<List<CourseDto>>>> GetCourses(int uniId)
    {
        var exists = await _db.Universities.AnyAsync(u => u.UniversityId == uniId);
        if (!exists)
            return NotFound(new ApiResponse<List<CourseDto>> { Success = false });

        var courses = await _db.Courses
            .Where(c => c.UniversityId == uniId)
            .OrderBy(c => c.Name)
            .Select(c => new CourseDto(c.CourseId, c.Name, c.CourseCode))
            .ToListAsync();

        return Ok(new ApiResponse<List<CourseDto>> { Data = courses });
    }
    [HttpGet("{uniId:int}/events")]
    public async Task<ActionResult<ApiResponse<List<EventDto>>>> GetEvents(int uniId)
    {
        var exists = await _db.Universities.AnyAsync(u => u.UniversityId == uniId);
        if (!exists)
            return NotFound(new ApiResponse<List<EventDto>> { Success = false });

        var events = await _db.Events
            .Where(e => e.UniversityId == uniId)
            .OrderBy(e => e.EventDate)
            .Select(e => new EventDto(e.EventId, e.Title, e.EventDate))
            .ToListAsync();

        return Ok(new ApiResponse<List<EventDto>> { Data = events });
    }
>>>>>>> feature/backend-universities-endpoint
}