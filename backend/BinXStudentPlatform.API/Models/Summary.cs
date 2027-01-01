namespace BinXStudentPlatform.API.Models;

public class Summary
{
    public int SummaryId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string FileUrl { get; set; } = string.Empty;
    public DateTime UploadDate { get; set; }
    public SummaryStatus Status { get; set; } = SummaryStatus.Approved;

    public int UserId { get; set; }
    public User User { get; set; } = null!;

    public int CourseId { get; set; }
    public Course Course { get; set; } = null!;
}