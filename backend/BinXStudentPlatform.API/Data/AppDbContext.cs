using Microsoft.EntityFrameworkCore;
using BinXStudentPlatform.API.Models;

namespace BinXStudentPlatform.API.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<University> Universities => Set<University>();
    public DbSet<User> Users => Set<User>();
    public DbSet<Course> Courses => Set<Course>();
    public DbSet<Event> Events => Set<Event>();
    public DbSet<Summary> Summaries => Set<Summary>();
    public DbSet<StudyGroup> StudyGroups => Set<StudyGroup>();
    public DbSet<GroupMember> GroupMembers => Set<GroupMember>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<User>()
            .Property(u => u.Role)
            .HasConversion<string>();

        modelBuilder.Entity<User>()
            .HasIndex(u => u.Email)
            .IsUnique();

        modelBuilder.Entity<StudyGroup>()
            .HasKey(g => g.GroupId);

        modelBuilder.Entity<StudyGroup>()
            .HasOne(g => g.Creator)
            .WithMany(u => u.CreatedGroups)
            .HasForeignKey(g => g.CreatorId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<GroupMember>()
            .HasKey(gm => new { gm.GroupId, gm.UserId });
<<<<<<< HEAD
<<<<<<< HEAD
=======
=======
>>>>>>> feature/backend-universities-endpoint

        modelBuilder.Entity<University>().HasData(
            new University { UniversityId = 1, Name = "Al-Quds University" },
            new University { UniversityId = 2, Name = "Birzeit University" },
            new University { UniversityId = 3, Name = "An-Najah National University" },
            new University { UniversityId = 4, Name = "Arab American University" },
            new University { UniversityId = 5, Name = "Palestine Technical University – Kadoorie" }
        );
<<<<<<< HEAD
>>>>>>> origin/dev
=======
>>>>>>> feature/backend-universities-endpoint
    }
}