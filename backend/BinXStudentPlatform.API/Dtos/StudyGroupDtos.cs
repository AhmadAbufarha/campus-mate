using BinXStudentPlatform.API.Models;

namespace BinXStudentPlatform.API.Dtos;

public record StudyGroupDto(
    int Id,
    string Name,
    string Description,
    string WhatsAppLink,
    int CreatorId,
    int CourseId,
    StudyGroupStatus Status
);

public record CreateStudyGroupDto(
    string Name,
    string Description,
    string WhatsAppLink,
    int CourseId
);

public record UpdateStudyGroupDto(
    string Name,
    string Description,
    string WhatsAppLink
);