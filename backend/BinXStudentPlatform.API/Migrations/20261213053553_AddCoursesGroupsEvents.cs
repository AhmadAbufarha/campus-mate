using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace BinXStudentPlatform.API.Migrations;

/// <inheritdoc />
public partial class _20261213053553_AddCoursesGroupsEvents : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "Courses",
            columns: table => new
            {
                CourseId = table.Column<int>(type: "integer", nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                Name = table.Column<string>(type: "text", nullable: false),
                CourseCode = table.Column<string>(type: "text", nullable: false),
                UniversityId = table.Column<int>(type: "integer", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Courses", x => x.CourseId);
                table.ForeignKey(
                    name: "FK_Courses_Universities_UniversityId",
                    column: x => x.UniversityId,
                    principalTable: "Universities",
                    principalColumn: "UniversityId",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateTable(
            name: "Events",
            columns: table => new
            {
                EventId = table.Column<int>(type: "integer", nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                Title = table.Column<string>(type: "text", nullable: false),
                Description = table.Column<string>(type: "text", nullable: false),
                EventDate = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                UniversityId = table.Column<int>(type: "integer", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Events", x => x.EventId);
                table.ForeignKey(
                    name: "FK_Events_Universities_UniversityId",
                    column: x => x.UniversityId,
                    principalTable: "Universities",
                    principalColumn: "UniversityId",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateTable(
            name: "StudyGroups",
            columns: table => new
            {
                GroupId = table.Column<int>(type: "integer", nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                Name = table.Column<string>(type: "text", nullable: false),
                Description = table.Column<string>(type: "text", nullable: false),
                CreatorId = table.Column<int>(type: "integer", nullable: false),
                CourseId = table.Column<int>(type: "integer", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_StudyGroups", x => x.GroupId);
                table.ForeignKey(
                    name: "FK_StudyGroups_Courses_CourseId",
                    column: x => x.CourseId,
                    principalTable: "Courses",
                    principalColumn: "CourseId",
                    onDelete: ReferentialAction.Cascade);
                table.ForeignKey(
                    name: "FK_StudyGroups_Users_CreatorId",
                    column: x => x.CreatorId,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "Summaries",
            columns: table => new
            {
                SummaryId = table.Column<int>(type: "integer", nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                Title = table.Column<string>(type: "text", nullable: false),
                FileUrl = table.Column<string>(type: "text", nullable: false),
                UploadDate = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                UserId = table.Column<int>(type: "integer", nullable: false),
                CourseId = table.Column<int>(type: "integer", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Summaries", x => x.SummaryId);
                table.ForeignKey(
                    name: "FK_Summaries_Courses_CourseId",
                    column: x => x.CourseId,
                    principalTable: "Courses",
                    principalColumn: "CourseId",
                    onDelete: ReferentialAction.Cascade);
                table.ForeignKey(
                    name: "FK_Summaries_Users_UserId",
                    column: x => x.UserId,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateTable(
            name: "GroupMembers",
            columns: table => new
            {
                GroupId = table.Column<int>(type: "integer", nullable: false),
                UserId = table.Column<int>(type: "integer", nullable: false),
                JoinedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_GroupMembers", x => new { x.GroupId, x.UserId });
                table.ForeignKey(
                    name: "FK_GroupMembers_StudyGroups_GroupId",
                    column: x => x.GroupId,
                    principalTable: "StudyGroups",
                    principalColumn: "GroupId",
                    onDelete: ReferentialAction.Cascade);
                table.ForeignKey(
                    name: "FK_GroupMembers_Users_UserId",
                    column: x => x.UserId,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateIndex(
            name: "IX_Courses_UniversityId",
            table: "Courses",
            column: "UniversityId");

        migrationBuilder.CreateIndex(
            name: "IX_Events_UniversityId",
            table: "Events",
            column: "UniversityId");

        migrationBuilder.CreateIndex(
            name: "IX_GroupMembers_UserId",
            table: "GroupMembers",
            column: "UserId");

        migrationBuilder.CreateIndex(
            name: "IX_StudyGroups_CourseId",
            table: "StudyGroups",
            column: "CourseId");

        migrationBuilder.CreateIndex(
            name: "IX_StudyGroups_CreatorId",
            table: "StudyGroups",
            column: "CreatorId");

        migrationBuilder.CreateIndex(
            name: "IX_Summaries_CourseId",
            table: "Summaries",
            column: "CourseId");

        migrationBuilder.CreateIndex(
            name: "IX_Summaries_UserId",
            table: "Summaries",
            column: "UserId");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(
            name: "Events");

        migrationBuilder.DropTable(
            name: "GroupMembers");

        migrationBuilder.DropTable(
            name: "Summaries");

        migrationBuilder.DropTable(
            name: "StudyGroups");

        migrationBuilder.DropTable(
            name: "Courses");
    }
}
