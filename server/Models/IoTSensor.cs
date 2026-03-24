namespace server.Models
{
    public class IoTSensor
    {
        public int Id { get; set; }
        public string SensorId { get; set; } = string.Empty; // Unique device identifier
        public string Type { get; set; } = string.Empty; // e.g., SoilMoisture, Temperature
        public string Location { get; set; } = string.Empty; // GPS Coordinates or logical zone
        public double LastReadingValue { get; set; }
        public string ReadingUnit { get; set; } = string.Empty;
        public DateTime LastReadingTime { get; set; }
        public string Status { get; set; } = "Active"; // Active, Offline, Alert
    }
}
