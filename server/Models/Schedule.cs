namespace server.Models
{
    public class Schedule
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Season { get; set; } = string.Empty; // e.g., Pre-Seeding, Harvesting
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }

        public ICollection<Task> Tasks { get; set; } = new List<Task>();
    }
}
