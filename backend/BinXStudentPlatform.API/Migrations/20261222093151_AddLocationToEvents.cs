using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace BinXStudentPlatform.API.Migrations;

/// <inheritdoc />
public partial class _20261222093151_AddLocationToEvents : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.AddColumn<string>(
            name: "Location",
            table: "Events",
            type: "text",
            nullable: false,
            defaultValue: "");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropColumn(
            name: "Location",
            table: "Events");
    }
}
