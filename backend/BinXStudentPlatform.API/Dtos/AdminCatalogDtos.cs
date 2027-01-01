
using System.ComponentModel.DataAnnotations;

namespace BinXStudentPlatform.API.Dtos;

public record CreateUniversityDto(
    [Required]
    [StringLength(150, MinimumLength = 2)]
    string Name
);

public record UpdateUniversityDto(
    [Required]
    [StringLength(150, MinimumLength = 2)]
    string Name
);

public record CreateCourseDto(
    [Required]
    [StringLength(150, MinimumLength = 2)]
    string Name,

    [Required]
    [StringLength(30, MinimumLength = 1)]
    string CourseCode
);

public record UpdateCourseDto(
    [Required]
    [StringLength(150, MinimumLength = 2)]
    string Name,

    [Required]
    [StringLength(30, MinimumLength = 1)]
    string CourseCode
);

public record CreateEventDto(
    [Required]
    [StringLength(200, MinimumLength = 2)]
    string Title,

    [Required]
    [StringLength(1000)]
    string Description,

    [Required]
    [StringLength(250, MinimumLength = 2)]
    string Location,

    DateTime EventDate
);

public record UpdateEventDto(
    [Required]
    [StringLength(200, MinimumLength = 2)]
    string Title,

    [Required]
    [StringLength(1000)]
    string Description,

    [Required]
    [StringLength(250, MinimumLength = 2)]
    string Location,

    DateTime EventDate
);
