namespace BinXStudentPlatform.API.Dtos;

public record StudyGroupDto(int Id, string Name, string Description, int CreatorId, int CourseId, int MembersCount);
public record StudyGroupDetailDto(int Id, string Name, string Description, int CreatorId, int CourseId, List<GroupMemberDto> Members);
public record GroupMemberDto(int UserId, string FullName, DateTime JoinedAt);
public record CreateStudyGroupDto(string Name, string Description, int CourseId);
public record UpdateStudyGroupDto(string Name, string Description);