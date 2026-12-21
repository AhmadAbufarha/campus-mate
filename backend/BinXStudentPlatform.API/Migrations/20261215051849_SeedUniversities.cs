using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace BinXStudentPlatform.API.Migrations;

/// <inheritdoc />
public partial class _20261215051849_SeedUniversities : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.InsertData(
            table: "Universities",
            columns: new[] { "UniversityId", "Name" },
            values: new object[,]
            {
                { 1, "Al-Quds University" },
                { 2, "Birzeit University" },
                { 3, "An-Najah National University" },
                { 4, "Arab American University" },
                { 5, "Palestine Technical University – Kadoorie" }
            });
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DeleteData(
            table: "Universities",
            keyColumn: "UniversityId",
            keyValue: 1);

        migrationBuilder.DeleteData(
            table: "Universities",
            keyColumn: "UniversityId",
            keyValue: 2);

        migrationBuilder.DeleteData(
            table: "Universities",
            keyColumn: "UniversityId",
            keyValue: 3);

        migrationBuilder.DeleteData(
            table: "Universities",
            keyColumn: "UniversityId",
            keyValue: 4);

        migrationBuilder.DeleteData(
            table: "Universities",
            keyColumn: "UniversityId",
            keyValue: 5);
    }
}
