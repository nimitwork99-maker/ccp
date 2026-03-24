namespace server.Models
{
    public class Task
    {
        public int Id { get; set; }
        public int ScheduleId { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string Status { get; set; } = "Pending"; // e.g. Pending, InProgress, Completed
        public DateTime DueDate { get; set; }
        public string AssignedTo { get; set; } = string.Empty; // Machinary or personel

        public Schedule? Schedule { get; set; }
    }
}
