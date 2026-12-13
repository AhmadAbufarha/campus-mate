namespace BinXStudentPlatform.API.Models;

public class GroupMember
{
    public int GroupId { get; set; }
    public StudyGroup Group { get; set; } = null!;

    public int UserId { get; set; }
    public User User { get; set; } = null!;

    public DateTime JoinedAt { get; set; }
}