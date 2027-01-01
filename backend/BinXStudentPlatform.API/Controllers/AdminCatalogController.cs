
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

using BinXStudentPlatform.API.Data;
using BinXStudentPlatform.API.Models;
using BinXStudentPlatform.API.Dtos;

namespace BinXStudentPlatform.API.Controllers;

[ApiController]
[Route("api/v1/admin")]
[Authorize(Roles = "Admin")]
public class AdminCatalogController : ControllerBase
{
    private readonly AppDbContext _db;

    public AdminCatalogController(AppDbContext db)
    {
        _db = db;
    }

    // =========================
    // Universities
    // =========================

    [HttpPost("universities")]
    public async Task<IActionResult> CreateUniversity(
        CreateUniversityDto dto)
    {
        var name = dto.Name.Trim();

        if (await _db.Universities.AnyAsync(u => u.Name == name))
            return Conflict(new { message = "University already exists." });

        var university = new University
        {
            Name = name
        };

        _db.Universities.Add(university);
        await _db.SaveChangesAsync();

        return Created(
            $"/api/v1/universities",
            new UniversityDto(university.UniversityId, university.Name)
        );
    }

    [HttpPut("universities/{id:int}")]
    public async Task<IActionResult> UpdateUniversity(
        int id,
        UpdateUniversityDto dto)
    {
        var university = await _db.Universities.FindAsync(id);

        if (university is null)
            return NotFound(new { message = "University not found." });

        var name = dto.Name.Trim();

        if (await _db.Universities.AnyAsync(
            u => u.UniversityId != id && u.Name == name))
        {
            return Conflict(new { message = "University name already exists." });
        }

        university.Name = name;

        await _db.SaveChangesAsync();

        return Ok(new UniversityDto(university.UniversityId, university.Name));
    }

    [HttpDelete("universities/{id:int}")]
    public async Task<IActionResult> DeleteUniversity(int id)
    {
        var university = await _db.Universities.FindAsync(id);

        if (university is null)
            return NotFound(new { message = "University not found." });

        var hasUsers = await _db.Users.AnyAsync(u => u.UniversityId == id);
        var hasCourses = await _db.Courses.AnyAsync(c => c.UniversityId == id);
        var hasEvents = await _db.Events.AnyAsync(e => e.UniversityId == id);

        if (hasUsers || hasCourses || hasEvents)
        {
            return Conflict(new
            {
                message = "Cannot delete a university that has users, courses, or events."
            });
        }

        _db.Universities.Remove(university);
        await _db.SaveChangesAsync();

        return NoContent();
    }

    // =========================
    // Courses
    // =========================

    [HttpPost("universities/{universityId:int}/courses")]
    public async Task<IActionResult> CreateCourse(
        int universityId,
        CreateCourseDto dto)
    {
        var universityExists = await _db.Universities
            .AnyAsync(u => u.UniversityId == universityId);

        if (!universityExists)
            return NotFound(new { message = "University not found." });

        var name = dto.Name.Trim();
        var code = dto.CourseCode.Trim();

        var duplicate = await _db.Courses.AnyAsync(c =>
            c.UniversityId == universityId &&
            c.CourseCode == code);

        if (duplicate)
            return Conflict(new { message = "Course code already exists in this university." });

        var course = new Course
        {
            Name = name,
            CourseCode = code,
            UniversityId = universityId
        };

        _db.Courses.Add(course);
        await _db.SaveChangesAsync();

        return Created(
            $"/api/v1/universities/{universityId}/courses",
            new CourseDto(course.CourseId, course.Name, course.CourseCode)
        );
    }

    [HttpPut("courses/{id:int}")]
    public async Task<IActionResult> UpdateCourse(
        int id,
        UpdateCourseDto dto)
    {
        var course = await _db.Courses.FindAsync(id);

        if (course is null)
            return NotFound(new { message = "Course not found." });

        var name = dto.Name.Trim();
        var code = dto.CourseCode.Trim();

        var duplicate = await _db.Courses.AnyAsync(c =>
            c.CourseId != id &&
            c.UniversityId == course.UniversityId &&
            c.CourseCode == code);

        if (duplicate)
            return Conflict(new { message = "Course code already exists in this university." });

        course.Name = name;
        course.CourseCode = code;

        await _db.SaveChangesAsync();

        return Ok(new CourseDto(course.CourseId, course.Name, course.CourseCode));
    }

    [HttpDelete("courses/{id:int}")]
    public async Task<IActionResult> DeleteCourse(int id)
    {
        var course = await _db.Courses.FindAsync(id);

        if (course is null)
            return NotFound(new { message = "Course not found." });

        var hasSummaries = await _db.Summaries.AnyAsync(s => s.CourseId == id);
        var hasGroups = await _db.StudyGroups.AnyAsync(g => g.CourseId == id);

        if (hasSummaries || hasGroups)
        {
            return Conflict(new
            {
                message = "Cannot delete a course that has summaries or study groups."
            });
        }

        _db.Courses.Remove(course);
        await _db.SaveChangesAsync();

        return NoContent();
    }

    // =========================
    // Events
    // =========================

    [HttpPost("universities/{universityId:int}/events")]
    public async Task<IActionResult> CreateEvent(
        int universityId,
        CreateEventDto dto)
    {
        var universityExists = await _db.Universities
            .AnyAsync(u => u.UniversityId == universityId);

        if (!universityExists)
            return NotFound(new { message = "University not found." });

        var newEvent = new Event
        {
            Title = dto.Title.Trim(),
            Description = dto.Description.Trim(),
            Location = dto.Location.Trim(),
            EventDate = dto.EventDate,
            UniversityId = universityId
        };

        _db.Events.Add(newEvent);
        await _db.SaveChangesAsync();

        return Created(
            $"/api/v1/universities/{universityId}/events",
            new EventDto(
                newEvent.EventId,
                newEvent.Title,
                newEvent.EventDate,
                newEvent.Location
            )
        );
    }

    [HttpPut("events/{id:int}")]
    public async Task<IActionResult> UpdateEvent(
        int id,
        UpdateEventDto dto)
    {
        var existingEvent = await _db.Events.FindAsync(id);

        if (existingEvent is null)
            return NotFound(new { message = "Event not found." });

        existingEvent.Title = dto.Title.Trim();
        existingEvent.Description = dto.Description.Trim();
        existingEvent.Location = dto.Location.Trim();
        existingEvent.EventDate = dto.EventDate;

        await _db.SaveChangesAsync();

        return Ok(new EventDto(
            existingEvent.EventId,
            existingEvent.Title,
            existingEvent.EventDate,
            existingEvent.Location
        ));
    }

    [HttpDelete("events/{id:int}")]
    public async Task<IActionResult> DeleteEvent(int id)
    {
        var existingEvent = await _db.Events.FindAsync(id);

        if (existingEvent is null)
            return NotFound(new { message = "Event not found." });

        _db.Events.Remove(existingEvent);
        await _db.SaveChangesAsync();

        return NoContent();
    }
}
