using BinXStudentPlatform.API.Models;

namespace BinXStudentPlatform.API.Dtos;

public record SummaryDto(
    int Id,
    string Title,
    string FileUrl,
    DateTime UploadDate,
    int UserId,
    int CourseId,
    SummaryStatus Status
);

public record CreateSummaryDto(string Title, string FileUrl, int CourseId);

public record UpdateSummaryDto(string Title, string FileUrl);