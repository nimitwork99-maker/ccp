# Agritech Web Platform - System Blueprint

## Architecture Overview
This platform is a next-generation Agritech solution tailored for the Australian agricultural sector, evolving from the Constellation Technologies (CT) framework.

**Technology Stack:**
- **Frontend:** Angular (latest) with Tailwind CSS
- **Backend:** .NET 8 Web API
- **Database:** PostgreSQL
- **Design Philosophy:** Professional SaaS feel, high-fidelity UI, 'Calistro Solutions' inspired aesthetic (dark theme, glassmorphism, cinematic lighting).

## Master Navigation Switch
A seamless, no-reload toggling mechanism between distinct portals:
1. **High-Fidelity Landing Page:** Scroll-triggered animations, professional SaaS entry point.
2. **Mission Control Dashboard:** Real-time IoT interface, active sensor data, heatmaps, Critical Control Point (CCP) alerts.
3. **Manual Entry & Photo Portal:** Streamlined forms for soil/water data, camera-integrated evidence locker with GPS metadata.
4. **Scheduling & Planning Hub:** Central engine for managing seasonal workflows, inspired by Agworld planning and scheduling capabilities.

## Focus Module: Scheduling & Planning Hub
### The Status Ribbon
Top-row UI with 4 status cards:
- **Pre-Seeding Stress:** Soil moisture/stress index.
- **Machinery Readiness:** Service status for equipment.
- **Input Inventory:** Seed/Fertilizer stock levels.
- **Climate Window:** 7-day suitability score.

### The Monthly Grid & Dynamic Task List
A calendar view tracking crop cycles and logistics. The task list updates dynamically based on the month.
*Australian Season Reference (e.g., Pre-Seeding Phase):*
- Soil Analysis
- Equipment Calibration
- Herbicide Planning
- Pre-seeding Spray (e.g., Glyphosate)
- Seeding (e.g., Wheat, Barley, Canola)

### Data Insights & Scheduling Workflows (Agworld Inspired)
- Gross Margin Risk Analysis down to a field level.
- Planned vs Actual tracking for product, cost, and income budgets.
- Automated cost categories (seed, chemical, fertiliser).
- Controller file generation for in-field applicators (e.g., John Deere).
- Capture field events with annotations and photo attachments.

## Proposed Folder Structure
### /client (Angular Workspace)
```
/client
 ├── /src
 │    ├── /app
 │    │    ├── /core             (Services, Interceptors, Guards)
 │    │    ├── /shared           (UI Components, Pipes, Directives, Tailwind config)
 │    │    ├── /features         (Lazy loaded feature modules)
 │    │    │    ├── /landing
 │    │    │    ├── /mission-control
 │    │    │    ├── /manual-entry
 │    │    │    └── /scheduling
 │    │    └── app.component.ts  (Master Navigation Switch host)
 │    ├── /assets                (Images, Icons, i18n)
 │    └── styles.css             (Tailwind imports & global CSS)
 ├── tailwind.config.js
 └── package.json
```

### /server (.NET 8 Web API)
```
/server
 ├── /Controllers
 ├── /Models
 │    ├── Schedule.cs
 │    ├── Task.cs
 │    └── IoTSensor.cs
 ├── /Data
 │    └── AppDbContext.cs
 ├── /Services
 ├── /DTOs
 ├── Program.cs
 └── appsettings.json
```

## Core Data Models
**Schedules:** Represents a seasonal plan.
**Tasks:** Represents specific actionable items (e.g., Pre-seeding Spray) linked to a Schedule.
**IoTSensors:** Represents edge devices relaying real-time farm data (e.g., soil moisture, temperature).
