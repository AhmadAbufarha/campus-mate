# Backend

ASP.NET Core Web API: authentication, permissions, business logic and database access through Entity Framework Core. Tested with xUnit, documented with Swagger.

**Owner:** _to be filled in by the member who sets up this part._

## Run locally

Typical commands for this stack. Update them once the project is created here.

```bash
dotnet restore
dotnet ef database update
dotnet run
```

## Run tests

The tests start the real API in memory with an in-memory database, so PostgreSQL is not needed.

```bash
dotnet test BinXStudentPlatform.Tests
```

| Test | Test case |
|---|---|
| `Register_WithValidData_ReturnsToken` | TC-AUTH-01 |
| `Register_WithSameEmailDifferentCase_ReturnsConflict` | TC-AUTH-02 |
| `Register_WithShortPassword_ReturnsBadRequest` | TC-AUTH-03 |
| `Login_WrongPasswordAndUnknownEmail_ReturnSameGenericError` | TC-AUTH-08, TC-AUTH-09 |
| `Guest_WithoutToken_IsRejected` | TC-PERM-07, TC-PERM-08 |
| `Student_DeletingAnotherStudentsSummary_IsForbidden` | TC-PERM-05 |
