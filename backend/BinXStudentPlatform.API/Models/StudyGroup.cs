namespace BinXStudentPlatform.API.Models;

public class StudyGroup
{
    public int GroupId { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;

    public string WhatsAppLink { get; set; } = string.Empty;

    public StudyGroupStatus Status { get; set; } = StudyGroupStatus.Approved;

    public int CreatorId { get; set; }
    public User Creator { get; set; } = null!;

    public int CourseId { get; set; }
    public Course Course { get; set; } = null!;

    public List<GroupMember> Members { get; set; } = new();
}