namespace BinXStudentPlatform.API.Models;

public class University
{
    public int UniversityId { get; set; }
    public string Name { get; set; } = string.Empty;

    public List<User> Users { get; set; } = new();
    public List<Course> Courses { get; set; } = new();
    public List<Event> Events { get; set; } = new();
}