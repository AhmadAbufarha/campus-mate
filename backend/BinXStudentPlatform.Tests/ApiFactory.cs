using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;
using BinXStudentPlatform.API.Data;

namespace BinXStudentPlatform.Tests;

// Runs the real API in memory, with an in-memory database instead of PostgreSQL.
public class ApiFactory : WebApplicationFactory<Program>
{
    private readonly string _dbName = $"tests-{Guid.NewGuid()}";

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        // Test-only signing key. It is not used anywhere else.
        builder.UseSetting("Jwt:Key", "test-only-signing-key-0123456789abcdef0123456789");
        builder.UseSetting("Jwt:Issuer", "BinXStudentPlatform.API");
        builder.UseSetting("Jwt:Audience", "BinXStudentPlatform.Client");

        builder.ConfigureServices(services =>
        {
            services.RemoveAll<DbContextOptions<AppDbContext>>();
            services.RemoveAll<IDbContextOptionsConfiguration<AppDbContext>>();
            services.AddDbContext<AppDbContext>(o => o.UseInMemoryDatabase(_dbName));
        });
    }
}
