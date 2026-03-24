using Microsoft.EntityFrameworkCore;
using server.Models;
using AgriTask = server.Models.Task;

namespace server.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Schedule> Schedules { get; set; }
        public DbSet<AgriTask> Tasks { get; set; }
        public DbSet<IoTSensor> IoTSensors { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configure relationships if necessary
            modelBuilder.Entity<AgriTask>()
                .HasOne(t => t.Schedule)
                .WithMany(s => s.Tasks)
                .HasForeignKey(t => t.ScheduleId);
        }
    }
}
