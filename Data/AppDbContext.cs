using Microsoft.EntityFrameworkCore;
using TestApi.Models;

namespace TestApi.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<Employee> Employees { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Seed initial data
        modelBuilder.Entity<Employee>().HasData(
            new Employee { Id = 1, FirstName = "Test", LastName = "Test", Email = "test@example.com", Position = "Software Engineer" }
        );
    }
}
