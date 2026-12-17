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
}