using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace BinXStudentPlatform.API.Migrations;

/// <inheritdoc />
public partial class _20270101134329_AddSummaryStatus : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.AddColumn<int>(
            name: "Status",
            table: "Summaries",
            type: "integer",
            nullable: false,
            defaultValue: 0);
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropColumn(
            name: "Status",
            table: "Summaries");
    }
}
