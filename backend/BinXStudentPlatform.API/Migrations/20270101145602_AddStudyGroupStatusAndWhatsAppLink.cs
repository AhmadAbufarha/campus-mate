using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace BinXStudentPlatform.API.Migrations;

/// <inheritdoc />
public partial class _20270101145602_AddStudyGroupStatusAndWhatsAppLink : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.AddColumn<int>(
            name: "Status",
            table: "StudyGroups",
            type: "integer",
            nullable: false,
            defaultValue: 0);

        migrationBuilder.AddColumn<string>(
            name: "WhatsAppLink",
            table: "StudyGroups",
            type: "text",
            nullable: false,
            defaultValue: "");
     migrationBuilder.Sql(
    "UPDATE \"StudyGroups\" SET \"Status\" = 1;");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropColumn(
            name: "Status",
            table: "StudyGroups");

        migrationBuilder.DropColumn(
            name: "WhatsAppLink",
            table: "StudyGroups");
    }
}
