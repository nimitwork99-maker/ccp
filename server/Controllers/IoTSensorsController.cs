using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using server.Data;
using server.Models;

namespace server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class IoTSensorsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public IoTSensorsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/IoTSensors
        [HttpGet]
        public async Task<ActionResult<IEnumerable<IoTSensor>>> GetSensors()
        {
            return await _context.IoTSensors.ToListAsync();
        }

        // POST: api/IoTSensors
        [HttpPost]
        public async Task<ActionResult<IoTSensor>> PostSensor(IoTSensor sensor)
        {
            _context.IoTSensors.Add(sensor);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetSensors", new { id = sensor.Id }, sensor);
        }
    }
}
