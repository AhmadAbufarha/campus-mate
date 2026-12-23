using System.Net;
using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Text.Json;
using Microsoft.Extensions.DependencyInjection;
using BinXStudentPlatform.API.Data;
using BinXStudentPlatform.API.Models;

namespace BinXStudentPlatform.Tests;

public class AuthAndPermissionTests : IClassFixture<ApiFactory>
{
    private const string ValidPassword = "Str0ng-Pass!";
    private readonly ApiFactory _factory;
    private readonly HttpClient _client;

    public AuthAndPermissionTests(ApiFactory factory)
    {
        _factory = factory;
        _client = factory.CreateClient();
    }

    private static string NewEmail() => $"student-{Guid.NewGuid():N}@test.com";

    private Task<HttpResponseMessage> Register(string email, string password) =>
        _client.PostAsJsonAsync("/api/v1/auth/register",
            new { fullName = "Test Student", email, password, universityId = 1 });

    private Task<HttpResponseMessage> Login(string email, string password) =>
        _client.PostAsJsonAsync("/api/v1/auth/login", new { email, password });

    private static async Task<(int UserId, string Token)> ReadAuth(HttpResponseMessage response)
    {
        using var json = JsonDocument.Parse(await response.Content.ReadAsStringAsync());
        var root = json.RootElement;
        return (root.GetProperty("user").GetProperty("userId").GetInt32(),
                root.GetProperty("token").GetString()!);
    }

    // TC-AUTH-01
    [Fact]
    public async Task Register_WithValidData_ReturnsToken()
    {
        var response = await Register(NewEmail(), ValidPassword);

        Assert.True(response.IsSuccessStatusCode, $"Expected success, got {(int)response.StatusCode}");
        var (_, token) = await ReadAuth(response);
        Assert.False(string.IsNullOrWhiteSpace(token));
    }

    // TC-AUTH-02: the same email in different letter case is still a duplicate.
    [Fact]
    public async Task Register_WithSameEmailDifferentCase_ReturnsConflict()
    {
        var email = NewEmail();
        (await Register(email, ValidPassword)).EnsureSuccessStatusCode();

        var response = await Register(email.ToUpperInvariant(), ValidPassword);

        Assert.Equal(HttpStatusCode.Conflict, response.StatusCode);
    }

    // TC-AUTH-08 / TC-AUTH-09: wrong password and unknown email look the same.
    [Fact]
    public async Task Login_WrongPasswordAndUnknownEmail_ReturnSameGenericError()
    {
        var email = NewEmail();
        (await Register(email, ValidPassword)).EnsureSuccessStatusCode();

        var wrongPassword = await Login(email, "Wrong-Pass-123");
        var unknownEmail = await Login(NewEmail(), ValidPassword);

        Assert.Equal(HttpStatusCode.Unauthorized, wrongPassword.StatusCode);
        Assert.Equal(HttpStatusCode.Unauthorized, unknownEmail.StatusCode);
        Assert.Equal(await wrongPassword.Content.ReadAsStringAsync(),
                     await unknownEmail.Content.ReadAsStringAsync());
    }

    // TC-PERM-07 / TC-PERM-08: guests cannot open summaries or study groups.
    [Theory]
    [InlineData("/api/v1/summaries")]
    [InlineData("/api/v1/study-groups")]
    public async Task Guest_WithoutToken_IsRejected(string url)
    {
        var response = await _client.GetAsync(url);

        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    // TC-PERM-05: a student cannot delete another student's summary.
    [Fact]
    public async Task Student_DeletingAnotherStudentsSummary_IsForbidden()
    {
        var ownerResponse = await Register(NewEmail(), ValidPassword);
        var (ownerId, _) = await ReadAuth(ownerResponse);

        var otherResponse = await Register(NewEmail(), ValidPassword);
        var (_, otherToken) = await ReadAuth(otherResponse);

        int summaryId;
        using (var scope = _factory.Services.CreateScope())
        {
            var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
            var summary = new Summary
            {
                Title = "Owner's summary",
                FileUrl = "https://example.com/summary.pdf",
                UploadDate = DateTime.UtcNow,
                UserId = ownerId,
                CourseId = 1
            };
            db.Summaries.Add(summary);
            await db.SaveChangesAsync();
            summaryId = summary.SummaryId;
        }

        var request = new HttpRequestMessage(HttpMethod.Delete, $"/api/v1/summaries/{summaryId}");
        request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", otherToken);
        var response = await _client.SendAsync(request);

        Assert.Equal(HttpStatusCode.Forbidden, response.StatusCode);
    }

    // TC-AUTH-03: passwords shorter than 8 characters are rejected.
    // Fails until the backend adds MinLength(8) to the register request.
    [Fact]
    public async Task Register_WithShortPassword_ReturnsBadRequest()
    {
        var response = await Register(NewEmail(), "abc");

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }
}
