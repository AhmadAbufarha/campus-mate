namespace BinXStudentPlatform.API.Models;

public class User
{
    public int UserId { get; set; }
    public string FullName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;

    public int UniversityId { get; set; }
    public University University { get; set; } = null!;

    public UserRole Role { get; set; } = UserRole.Student;
    public List<Summary> Summaries { get; set; } = new();
    public List<StudyGroup> CreatedGroups { get; set; } = new();
    public List<GroupMember> GroupMemberships { get; set; } = new();
}