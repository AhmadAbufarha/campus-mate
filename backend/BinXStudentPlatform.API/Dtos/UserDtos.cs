namespace BinXStudentPlatform.API.Dtos;

public record UserDto(int Id, string FullName, string Email, int UniversityId, string Role);
public record UpdateProfileDto(string FullName, int UniversityId);
public record ChangePasswordDto(string CurrentPassword, string NewPassword);