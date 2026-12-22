namespace BinXStudentPlatform.API.Models;

public class Event
{
    public int EventId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string Location { get; set; } = string.Empty;
    public DateTime EventDate { get; set; }

    public int UniversityId { get; set; }
    public University University { get; set; } = null!;
}