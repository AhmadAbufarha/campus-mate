namespace BinXStudentPlatform.API.Models;

public class Course
{
    public int CourseId { get; set; }
    public string Name { get; set; } = string.Empty;
    public string CourseCode { get; set; } = string.Empty;

    public int UniversityId { get; set; }
    public University University { get; set; } = null!;

    public List<Summary> Summaries { get; set; } = new();
    public List<StudyGroup> StudyGroups { get; set; } = new();
}