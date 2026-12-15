namespace BinXStudentPlatform.API.Dtos;

public class ApiResponse<T>
{
    public bool Success { get; set; } = true;
    public T? Data { get; set; }
}