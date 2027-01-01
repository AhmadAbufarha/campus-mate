using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace BinXStudentPlatform.API.Migrations;

/// <inheritdoc />
public partial class _20270101135355_MarkExistingSummariesApproved : Migration
{
   protected override void Up(MigrationBuilder migrationBuilder)
{
    migrationBuilder.Sql(
        "UPDATE \"Summaries\" SET \"Status\" = 1 WHERE \"SummaryId\" = 1;");
}

protected override void Down(MigrationBuilder migrationBuilder)
{
    migrationBuilder.Sql(
        "UPDATE \"Summaries\" SET \"Status\" = 0 WHERE \"SummaryId\" = 1;");
}
}
