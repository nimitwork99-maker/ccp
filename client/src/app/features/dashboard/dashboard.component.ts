import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit, OnDestroy {
  
  // Track global last updated time
  lastUpdatedTime: string = '05:53 PM';
  private timerRef: any;

  // Map values extracted from the screenshot with high fidelity styling configuration
  cropMetrics = [
    { label: 'Temp', unit: '°C', baseValue: 12.5, value: '12.5', timestamp: '05:53 PM 9/17/2025', colorClass: 'from-orange-500 to-amber-500', icon: '🌡️' },
    { label: 'Humidity', unit: '%', baseValue: 42.2, value: '42.2', timestamp: '05:53 PM 9/17/2025', colorClass: 'from-cyan-400 to-blue-500', icon: '💧' },
    { label: 'EC', unit: 'µs/cm', baseValue: 1378, value: '1378', timestamp: '05:53 PM 9/17/2025', colorClass: 'from-emerald-400 to-green-600', icon: '⚡' },
    { label: 'pH', unit: 'pH', baseValue: 7.9, value: '7.9', timestamp: '05:53 PM 9/17/2025', colorClass: 'from-pink-500 to-rose-600', icon: '📉' },
    { label: 'N', unit: 'Nmg/kg', baseValue: 68, value: '68', timestamp: '05:53 PM 9/17/2025', colorClass: 'from-red-500 to-red-600', icon: '🌱' },
    { label: 'P', unit: 'Pmg/kg', baseValue: 96, value: '96', timestamp: '05:53 PM 9/17/2025', colorClass: 'from-blue-500 to-indigo-600', icon: '📈' },
    { label: 'K', unit: 'Kmg/kg', baseValue: 220, value: '220', timestamp: '05:53 PM 9/17/2025', colorClass: 'from-purple-500 to-violet-600', icon: '🔮' },
    { label: 'Fertility', unit: 'mg/kg', baseValue: 757, value: '757', timestamp: '05:53 PM 9/17/2025', colorClass: 'from-yellow-400 to-orange-500', icon: '☀️' }
  ];

  // IoT Devices for Mission Control Hotspots
  selectedDeviceId: string | null = 'NODE_042';
  selectedHistoryId: string = 'Uplink';
  isVaultExpanded: boolean = false;
  iotDevices = [
    { 
      id: 'NODE_042', status: 'Active', x: 25, y: 30, type: 'Soil Moisture', value: 42.1, unit: '%', icon: 'water_drop', color: 'primary',

      signals: [
        { id: 'Uplink', label: 'Uplink', status: 'optimal' },
        { id: 'Power', label: 'Power', status: 'optimal' },
        { id: 'Probe', label: 'Probe', status: 'optimal' }
      ],
      metrics: [
        { id: 'Temp', label: 'Temp', value: '12.5', unit: '°C', baseValue: 12.5 },
        { id: 'Humidity', label: 'Humidity', value: '42.2', unit: '%', baseValue: 42.2 },
        { id: 'EC', label: 'EC', value: '1378', unit: 'µs/cm', baseValue: 1378 },
        { id: 'pH', label: 'pH', value: '7.9', unit: 'pH', baseValue: 7.9 },
        { id: 'Salinity', label: 'Salinity', value: '0.4', unit: 'ms/cm', baseValue: 0.4 },
        { id: 'CO2', label: 'CO2', value: '422', unit: 'ppm', baseValue: 422 },
        { id: 'Nitrate', label: 'Nitrate', value: '13.4', unit: 'mg/L', baseValue: 13.4 },
        { id: 'Phosphate', label: 'Phosphate', value: '2.4', unit: 'mg/L', baseValue: 2.4 },
        { id: 'Soil Moisture', label: 'Soil Moisture', value: '42.1', unit: '%', baseValue: 42.1 },
        { id: 'Lux', label: 'Lux', value: '12400', unit: 'lx', baseValue: 12400 },
        { id: 'Potassium', label: 'Potassium', value: '168', unit: 'mg/L', baseValue: 168 },
        { id: 'Calcium', label: 'Calcium', value: '45', unit: 'mg/L', baseValue: 45 }
      ],
      historyMap: {
        'Uplink': ['Optimal', 'Optimal', 'Optimal', 'Optimal', 'Unstable', 'Stable', 'Optimal'],
        'Power': ['98%', '95%', '92%', '88%', '85%', '82%', '80%'],
        'Probe': ['Stable', 'Stable', 'Stable', 'Stable', 'Warning', 'Stable', 'Stable'],
        'Temp': ['19.2', '19.5', '19.8', '20.1', '20.4', '20.2', '19.8'],
        'Humidity': ['41.5', '41.8', '42.0', '42.2', '42.5', '42.1', '41.8'],
        'EC': ['1340', '1355', '1368', '1378', '1390', '1388', '1378'],
        'pH': ['7.1', '7.2', '7.1', '7.0', '6.9', '6.8', '7.0'],
        'Salinity': ['0.4', '0.4', '0.4', '0.5', '0.5', '0.4', '0.4'],
        'CO2': ['418', '420', '422', '425', '430', '428', '422'],
        'Nitrate': ['12.8', '13.1', '13.4', '13.8', '14.2', '14.0', '13.4'],
        'Phosphate': ['2.1', '2.2', '2.4', '2.6', '2.8', '2.6', '2.4'],
        'Soil Moisture': ['40.2', '41.5', '42.1', '43.2', '44.1', '43.5', '42.1'],
        'Lux': ['11800', '12100', '12400', '12800', '13200', '12800', '12400'],
        'Potassium': ['162', '165', '168', '172', '175', '171', '168'],
        'Calcium': ['42', '44', '45', '48', '51', '49', '45']
      }
    },
    { 
      id: 'NODE_089', status: 'Alert', x: 45, y: 55, type: 'pH Level', value: 4.2, unit: 'pH', icon: 'science', color: 'tertiary',
      signals: [
        { id: 'Uplink', label: 'Uplink', status: 'warning' },
        { id: 'Power', label: 'Power', status: 'optimal' },
        { id: 'Probe', label: 'Probe', status: 'critical' }
      ],
      metrics: [
        { id: 'Temp', label: 'Temp', value: '14.2', unit: '°C', baseValue: 14.2 },
        { id: 'Humidity', label: 'Humidity', value: '38.5', unit: '%', baseValue: 38.5 },
        { id: 'EC', label: 'EC', value: '1420', unit: 'µs/cm', baseValue: 1420 },
        { id: 'pH', label: 'pH', value: '4.2', unit: 'pH', baseValue: 4.2 },
        { id: 'Salinity', label: 'Salinity', value: '0.8', unit: 'ms/cm', baseValue: 0.8 },
        { id: 'CO2', label: 'CO2', value: '485', unit: 'ppm', baseValue: 485 },
        { id: 'Nitrate', label: 'Nitrate', value: '22.0', unit: 'mg/L', baseValue: 22.0 },
        { id: 'Phosphate', label: 'Phosphate', value: '4.1', unit: 'mg/L', baseValue: 4.1 },
        { id: 'Soil Moisture', label: 'Soil Moisture', value: '38.2', unit: '%', baseValue: 38.2 },
        { id: 'Lux', label: 'Lux', value: '11500', unit: 'lx', baseValue: 11500 },
        { id: 'Potassium', label: 'Potassium', value: '142', unit: 'mg/L', baseValue: 142 },
        { id: 'Calcium', label: 'Calcium', value: '38', unit: 'mg/L', baseValue: 38 }
      ],
      historyMap: {
        'Uplink': ['Warning', 'Warning', 'Optimal', 'Warning', 'Warning', 'Warning', 'Warning'],
        'Power': ['92%', '89%', '87%', '85%', '82%', '80%', '78%'],
        'Probe': ['Stable', 'Unstable', 'Critical', 'Critical', 'Critical', 'Critical', 'Critical'],
        'Temp': ['13.8', '14.1', '14.2', '14.0', '14.2', '14.1', '14.2'],
        'Humidity': ['37.5', '38.0', '38.2', '38.4', '38.5', '38.4', '38.5'],
        'EC': ['1400', '1410', '1415', '1418', '1420', '1422', '1420'],
        'pH': ['4.8', '4.6', '4.5', '4.4', '4.3', '4.2', '4.2'],
        'Salinity': ['0.6', '0.7', '0.7', '0.8', '0.8', '0.9', '0.8'],
        'CO2': ['450', '460', '470', '480', '485', '490', '485'],
        'Nitrate': ['18.5', '19.2', '20.1', '21.4', '22.0', '22.5', '22.0'],
        'Phosphate': ['3.4', '3.6', '3.8', '4.0', '4.1', '4.2', '4.1'],
        'Soil Moisture': ['36.2', '37.5', '38.2', '38.8', '39.2', '39.0', '38.2'],
        'Lux': ['10200', '10800', '11500', '11800', '12000', '11800', '11500'],
        'Potassium': ['138', '140', '142', '145', '148', '146', '142'],
        'Calcium': ['35', '37', '38', '40', '42', '41', '38']
      }
    },
    { 
      id: 'NODE_112', status: 'Stable', x: 60, y: 42, type: 'Nitrogen', value: 88, unit: 'mg/kg', icon: 'eco', color: 'primary',
      signals: [
        { id: 'Uplink', label: 'Uplink', status: 'optimal' },
        { id: 'Power', label: 'Power', status: 'warning' },
        { id: 'Probe', label: 'Probe', status: 'optimal' }
      ],
      metrics: [
        { id: 'Temp', label: 'Temp', value: '11.8', unit: '°C', baseValue: 11.8 },
        { id: 'Humidity', label: 'Humidity', value: '45.1', unit: '%', baseValue: 45.1 },
        { id: 'EC', label: 'EC', value: '1355', unit: 'µs/cm', baseValue: 1355 },
        { id: 'pH', label: 'pH', value: '7.2', unit: 'pH', baseValue: 7.2 },
        { id: 'Salinity', label: 'Salinity', value: '0.3', unit: 'ms/cm', baseValue: 0.3 },
        { id: 'CO2', label: 'CO2', value: '412', unit: 'ppm', baseValue: 412 },
        { id: 'Nitrate', label: 'Nitrate', value: '11.0', unit: 'mg/L', baseValue: 11.0 },
        { id: 'Phosphate', label: 'Phosphate', value: '2.1', unit: 'mg/L', baseValue: 2.1 },
        { id: 'Soil Moisture', label: 'Soil Moisture', value: '44.8', unit: '%', baseValue: 44.8 },
        { id: 'Lux', label: 'Lux', value: '10800', unit: 'lx', baseValue: 10800 },
        { id: 'Potassium', label: 'Potassium', value: '135', unit: 'mg/L', baseValue: 135 },
        { id: 'Calcium', label: 'Calcium', value: '32', unit: 'mg/L', baseValue: 32 }
      ],
      historyMap: {
        'Uplink': ['Optimal', 'Optimal', 'Optimal', 'Optimal', 'Optimal', 'Optimal', 'Optimal'],
        'Power': ['72%', '65%', '58%', '45%', '38%', '22%', '14%'],
        'Probe': ['Stable', 'Stable', 'Stable', 'Stable', 'Stable', 'Stable', 'Stable'],
        'Temp': ['11.2', '11.5', '11.7', '11.8', '11.8', '11.9', '11.8'],
        'Humidity': ['44.5', '44.8', '45.0', '45.2', '45.1', '45.2', '45.1'],
        'EC': ['1340', '1350', '1355', '1358', '1360', '1362', '1360'],
        'pH': ['7.1', '7.2', '7.2', '7.2', '7.3', '7.4', '7.2'],
        'Salinity': ['0.3', '0.3', '0.3', '0.3', '0.3', '0.4', '0.3'],
        'CO2': ['395', '400', '405', '410', '412', '415', '412'],
        'Nitrate': ['9.8', '10.2', '10.5', '10.8', '11.0', '11.2', '11.0'],
        'Phosphate': ['1.8', '1.9', '2.0', '2.1', '2.1', '2.2', '2.1'],
        'Soil Moisture': ['43.2', '44.1', '44.8', '45.2', '45.5', '45.1', '44.8'],
        'Lux': ['10200', '10500', '10800', '11200', '11500', '11200', '10800'],
        'Potassium': ['132', '134', '135', '138', '140', '138', '135'],
        'Calcium': ['30', '31', '32', '34', '35', '34', '32']
      }
    }
  ];

  weatherData = {
    temp: '18.4',
    condition: 'PARTLY CLOUDY',
    wind: '12km/h SE',
    precip: '2%',
    pressure: '1014hPa',
    forecast: [
      { day: 'MON', temp: '22°', icon: 'wb_sunny' },
      { day: 'TUE', temp: '19°', icon: 'cloud' },
      { day: 'WED', temp: '17°', icon: 'water_drop' },
      { day: 'THU', temp: '21°', icon: 'wb_sunny' }
    ]
  };

  activeTab = 'mission-control';

  getPageTitle(): string {
    switch(this.activeTab) {
      case 'mission-control': return 'Mission Control';
      case 'field-map': return 'Field Map Interface';
      case 'season-planning': return 'Season Planning Engine';
      case 'scheduling-hub': return 'Scheduling Hub';
      case 'photo-queries': return 'AI Agronomy Lab';
      case 'monitoring': return 'Field Monitoring Hub';
      case 'actions': return 'Intervention Tracking';
      default: return 'Command Center';
    }
  }

  setActiveTab(tabName: string, event: Event) {
    event.preventDefault();
    this.activeTab = tabName;
  }

  currentMetricPage = 0;
  maxMetricPages: number = 2; // 0, 1, 2 = 3 pages of 4 metrics
  zoomValue: number = 1;
  rotationValue: number = 0;
  private autoCycleRef: any;

  getVisibleMetrics() {
    const device = this.getSelectedDevice();
    const metrics = device?.metrics || [];
    const start = this.currentMetricPage * 4;
    return metrics.slice(start, start + 4);
  }

  startAutoCycle() {
     if (this.autoCycleRef) clearInterval(this.autoCycleRef);
     this.autoCycleRef = setInterval(() => {
        this.currentMetricPage = (this.currentMetricPage + 1) % (this.maxMetricPages + 1);
     }, 4000); 
  }


  getSelectedDevice(): any {
    return this.iotDevices.find(d => d.id === this.selectedDeviceId) || this.iotDevices[0];
  }

  selectDevice(id: string) {
    this.selectedDeviceId = id;
  }

  selectHistorySubject(id: string) {
    this.selectedHistoryId = id;
  }

  getSelectedHistory() {
    const device = this.getSelectedDevice();
    return (device.historyMap as any)[this.selectedHistoryId] || [];
  }

  getAllHistorySubjects() {
    const device = this.getSelectedDevice();
    return [...device.signals, ...device.metrics];
  }

  nextMetricPage() {
    if (this.currentMetricPage < this.maxMetricPages) this.currentMetricPage++;
  }

  prevMetricPage() {
    if (this.currentMetricPage > 0) this.currentMetricPage--;
  }

  // Field Map "My Fields" State
  // Field Map "My Fields" State & GIS Bounding Logic
  activeFieldId = 1;
  myFields: any[] = [
    { 
      id: 1, name: 'Sector 1 - Wheat', gps: '41.24° N, -92.5° W', crop: 'Wheat', area: '124 ha',
      ndvi: 0.81, ndviColor: '#69f6b8', status: 'OPTIMAL', statusColor: 'emerald',
      mapPosition: 'translate(5%, 0%) scale(1.6)',
      svgPolygon: '480,420 620,400 660,550 540,580 440,580 400,500', svgX: 540, svgY: 500,
      nodes: [{ x: 480, y: 460 }, { x: 580, y: 520 }]
    },
    { 
      id: 2, name: 'Sector 2 - Canola', gps: '41.28° N, -92.1° W', crop: 'Canola', area: '88 ha',
      ndvi: 0.64, ndviColor: '#f59e0b', status: 'MONITOR', statusColor: 'amber',
      mapPosition: 'translate(20%, 30%) scale(1.8)',
      svgPolygon: '350,250 500,230 550,380 470,410 380,400 320,330', svgX: 440, svgY: 320,
      nodes: [{ x: 400, y: 300 }, { x: 480, y: 340 }]
    },
    { 
      id: 3, name: 'Sector 3 - Alfalfa', gps: '41.31° N, -92.4° W', crop: 'Alfalfa', area: '67 ha',
      ndvi: 0.43, ndviColor: '#ef4444', status: 'ALERT',  statusColor: 'red',
      mapPosition: 'translate(-15%, 35%) scale(1.8)',
      svgPolygon: '520,220 680,200 750,280 720,380 640,390 560,370', svgX: 630, svgY: 300,
      nodes: [{ x: 580, y: 280 }, { x: 670, y: 340 }]
    }
  ];

  selectField(id: number) {
    this.activeFieldId = id;
    // Potentially trigger haptic or sound fx in a real app here
  }


  generateRealisticFieldPolygon(cx: number, cy: number): string {
    const points = [];
    const w = 60 + Math.random() * 60; // Field width
    const h = 60 + Math.random() * 60; // Field height

    // Top-Left corner with slight skew
    points.push(`${cx - w/2 + (Math.random()*15)},${cy - h/2 + (Math.random()*15)}`);
    // Top-Right corner with slight skew
    points.push(`${cx + w/2 + (Math.random()*15)},${cy - h/2 + (Math.random()*15)}`);
    
    // Random L-shape extrusion on the right edge occasionally seen in crop boundaries
    if (Math.random() > 0.5) {
       points.push(`${cx + w/2 + (Math.random()*10)},${cy}`);
       points.push(`${cx + w/2 + 25 + (Math.random()*15)},${cy + 10}`);
       points.push(`${cx + w/2 + 25 + (Math.random()*15)},${cy + h/2}`);
    } else {
       points.push(`${cx + w/2 + (Math.random()*15)},${cy + h/2 + (Math.random()*15)}`);
    }

    // Bottom-Left
    points.push(`${cx - w/2 + (Math.random()*15)},${cy + h/2 + (Math.random()*15)}`);
    
    // Middle-Left indent
    if (Math.random() > 0.3) {
       points.push(`${cx - w/2 + 20},${cy}`);
    }

    return points.join(' ');
  }

  addNewField() {
    const newId = this.myFields.length + 1;
    // Determine random coordinates around the edges or open spaces
    const cx = Math.floor(150 + Math.random() * 700);
    const cy = Math.floor(150 + Math.random() * 700);
    
    const svgPath = this.generateRealisticFieldPolygon(cx, cy);
    
    // Map bounds scale for deep zooming
    const panX = ((500 - cx) / 1000) * 80;
    const panY = ((500 - cy) / 1000) * 80;

    const crops = ['Barley', 'Soybean', 'Corn', 'Sunflower'];
    const statuses = ['OPTIMAL', 'MONITOR', 'ALERT'];
    const ndviColors = ['#69f6b8', '#f59e0b', '#ef4444'];
    const ndviVals = [0.78, 0.58, 0.41];
    const si = Math.floor(Math.random() * 3);
    this.myFields.push({
      id: newId,
      name: `Sector ${newId} - New Zone`,
      gps: `41.${Math.floor(20 + Math.random() * 50)}° N, -92.${Math.floor(1 + Math.random() * 8)}° W`,
      crop: crops[newId % crops.length],
      area: `${Math.floor(40 + Math.random() * 100)} ha`,
      ndvi: ndviVals[si],
      ndviColor: ndviColors[si],
      status: statuses[si],
      statusColor: si === 0 ? 'emerald' : si === 1 ? 'amber' : 'red',
      mapPosition: `translate(${panX}%, ${panY}%) scale(${1 + Math.random() * 0.5})`,
      svgPolygon: svgPath,
      svgX: cx, svgY: cy,
      nodes: [{ x: cx - 20, y: cy - 20 }]
    });
    this.activeFieldId = newId;
  }

  getActiveFieldMapPosition() {
    if (this.activeTab !== 'field-map') {
      return 'translate(0%, 0%) scale(1)';
    }
    const field = this.myFields.find(f => f.id === this.activeFieldId);
    return field ? field.mapPosition : 'translate(5%, 10%) scale(1.3)';
  }


  // Modern Navigation
  navOptions = [
    { label: 'Dashboard', icon: '📊', active: true },
    { label: 'Planning', icon: '📅', active: false },
    { label: 'Scheduling', icon: '⏱️', active: false },
    { label: 'Map', icon: '🗺️', active: false },
    { label: 'Activities', icon: '📋', active: false }
  ];

  // Planning Portal Preview Data
  seasonPlans = [
    { field: 'Field 1 - Canola', status: 'On Track', margin: 'High', color: 'text-emerald-400', progress: 85 },
    { field: 'Field 2 - Wheat', status: 'Risk Alert', margin: 'Medium', color: 'text-amber-400', progress: 40 },
    { field: 'Field 3 - Barley', status: 'Planned', margin: 'TBD', color: 'text-blue-400', progress: 10 }
  ];

  // Scheduling Portal Preview Data (Upcoming Tasks)
  upcomingTasks = [
    { title: 'Soil Analysis', location: 'Field 1', date: 'Tomorrow', type: 'agronomic' },
    { title: 'Equipment Calibration', location: 'Shed B', date: 'Sept 19', type: 'machinery' },
    { title: 'Pre-seeding Spray', location: 'Field 3', date: 'Sept 20', type: 'application' }
  ];

  // Season Planning Tasks (Interactive Replacement for Static Cards & Bad Display)
  seasonPlanningTasks = [
    { id: 1, title: 'Pre-seeding Spray', sector: 'Sector 3 - Alfalfa', type: 'Agronomy', isUrgent: true, isDone: false },
    { id: 2, title: 'Irrigation Sequence', sector: 'Sector 2 - Canola', type: 'Resource Sync', isUrgent: true, isDone: false },
    { id: 3, title: 'Automated Seeding', sector: 'Sector 1 - Wheat', type: 'Fleet Deploy', isUrgent: false, isDone: false }
  ];

  toggleSeasonTask(taskId: number, event?: Event) {
    if (event) event.stopPropagation();
    const t = this.seasonPlanningTasks.find(x => x.id === taskId);
    if(t) {
      t.isDone = !t.isDone;
    }
  }

  // Batch Tasks / Todo List
  batchTasks = [
    { id: 1, label: 'Sector 3 Spray Order', completed: true, group: 'A' },
    { id: 2, label: 'Alfalfa Nutrient Sync', completed: true, group: 'A' },
    { id: 3, label: 'Canola Harvest Plan', completed: true, group: 'B' },
    { id: 4, label: 'Calibration UAV-04', completed: false, group: 'C' }
  ];

  newTodoLabel = '';

  addTodoTask() {
    if (this.newTodoLabel.trim()) {
      const newId = this.batchTasks.length + 1;
      this.batchTasks.push({
        id: newId,
        label: this.newTodoLabel,
        completed: false,
        group: 'New'
      });
      this.newTodoLabel = '';
    }
  }

  toggleTodoTask(id: number) {
    const task = this.batchTasks.find(t => t.id === id);
    if (task) {
      task.completed = !task.completed;
    }
  }

  deleteTodoTask(id: number) {
    this.batchTasks = this.batchTasks.filter(t => t.id !== id);
  }

  // Scheduling Hub Data
  selectedFieldForScheduling = 'Sector 1 - Wheat';
  schedulingStrategy = 'balanced';
  
  schedulingStats = {
    totalPlannedCost: 450,
    actualCostToDate: 125,
    budgetUtilization: 28
  };

  strategies = [
    { id: 'high', label: 'High Performance', desc: 'Max yield focus', color: 'text-primary' },
    { id: 'balanced', label: 'Balanced Tech', desc: 'Optimal ROI', color: 'text-tertiary-container' },
    { id: 'sustainable', label: 'Sustainable/Regen', desc: 'Soil health first', color: 'text-emerald-400' }
  ];

  operationalActivities = [
    { id: 1, type: 'Pre-seeding', status: 'Active', progress: 45, plan: 'N: 150kg/ha', actual: '12kg', color: 'bg-amber-500/10 text-amber-500', icon: 'water_drop' },
    { id: 2, type: 'Seeding', status: 'Queued', progress: 0, plan: 'Seed: 220kg/ha', actual: '0kg', color: 'bg-primary/10 text-primary', icon: 'grass' },
    { id: 3, type: 'Spray Gen II', status: 'Planned', progress: 0, plan: 'Rate: 100L/ha', actual: '0L', color: 'bg-outline-variant/10 text-outline-variant', icon: 'science' }
  ];

  selectedActivityId: number | null = 1;

  syncStrategy() {
    const strategy = this.strategies.find(s => s.id === this.schedulingStrategy);
    alert(`System synchronized to ${strategy?.label} protocol. Master plan benchmarks updated.`);
  }

  selectActivity(id: number) {
    this.selectedActivityId = id;
  }

  incrementProgress(id: number, event: Event) {
    event.stopPropagation();
    const activity = this.operationalActivities.find(a => a.id === id);
    if (activity && activity.progress < 100) {
      activity.progress += 5;
      if (activity.progress > 0 && activity.status === 'Queued') activity.status = 'Active';
      if (activity.progress >= 100) {
        activity.progress = 100;
        activity.status = 'Completed';
      }
    }
  }

  fieldResourceLogs = [
    { title: 'Nutrient Application', date: '26th June', rate: '100 L/ha', status: 'Verified' },
    { title: 'Soil PH Prep', date: '20th June', rate: '50 kg/ha', status: 'Completed' }
  ];

  showManualLogModal = false;
  newLog = { title: '', date: '', rate: '', status: 'Pending' };

  openManualLog() {
    this.showManualLogModal = true;
    const today = new Date();
    this.newLog.date = today.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  }

  closeManualLog() {
    this.showManualLogModal = false;
  }

  submitManualLog() {
    if (this.newLog.title && this.newLog.rate) {
      this.fieldResourceLogs.unshift({ ...this.newLog });
      this.closeManualLog();
      this.newLog = { title: '', date: '', rate: '', status: 'Pending' };
    } else {
      alert('Please fill in both the activity title and the application rate.');
    }
  }

  // AI Agronomy Analyst — Multi-Session Chat System
  chatSessions: { id: number; name: string; sector: string; status: string; timestamp: string; messages: any[] }[] = [
    {
      id: 1,
      name: 'Sector 3 Rust Scan',
      sector: 'Alfalfa — S3',
      status: 'WARNING',
      timestamp: '1h ago',
      messages: [
        { type: 'user', text: 'Analyzing Sector 3 Alfalfa for possible rust.', timestamp: '1h ago', image: true },
        { type: 'ai', text: 'CNN analysis complete. Confidence: 94%. Early signs of Uromyces striatus detected. Recommended: Targeted fungicide application within 48h.', timestamp: '1h ago' },
        { type: 'user', text: 'What is the spectral variance in the north-west corner?', timestamp: '45m ago' },
        { type: 'ai', text: 'NW grid variance: NDVI deviation of -0.18 detected. This is outside the stable threshold of ±0.10. Increased monitoring recommended.', timestamp: '44m ago' },
      ]
    },
    {
      id: 2,
      name: 'Canola Disease Scan',
      sector: 'Canola — S2',
      status: 'NOMINAL',
      timestamp: '3h ago',
      messages: [
        { type: 'user', text: 'Run full disease screening on Sector 2 Canola.', timestamp: '3h ago', image: true },
        { type: 'ai', text: 'Wide-spectrum scan complete. No detected pathogen markers. Chlorophyll levels are within optimal range (0.72). Season trajectory: ABOVE AVERAGE.', timestamp: '3h ago' },
      ]
    },
    {
      id: 3,
      name: 'NDVI Baseline',
      sector: 'Wheat — S1',
      status: 'STABLE',
      timestamp: '1d ago',
      messages: [
        { type: 'user', text: 'Establish NDVI baseline for Sector 1 Wheat before irrigation cycle.', timestamp: '1d ago' },
        { type: 'ai', text: 'Baseline captured. NDVI: 0.81 — Healthy pre-irrigation state. Reference index saved to seasonal ledger ID: WH-S1-NDV-22032026.', timestamp: '1d ago' },
      ]
    }
  ];

  activeChatSessionId = 1;

  get activeChatSession() {
    return this.chatSessions.find(s => s.id === this.activeChatSessionId)!;
  }

  get photoChatHistory() {
    return this.activeChatSession?.messages ?? [];
  }

  selectChatSession(id: number) {
    this.activeChatSessionId = id;
    this.photoQueryInput = '';
  }

  addNewChatSession() {
    const newId = this.chatSessions.length > 0 ? Math.max(...this.chatSessions.map(s => s.id)) + 1 : 1;
    const sessionNum = newId;
    const sectors = ['Wheat — S1', 'Canola — S2', 'Alfalfa — S3', 'Barley — S4'];
    this.chatSessions.unshift({
      id: newId,
      name: `New Scan #${sessionNum}`,
      sector: sectors[sessionNum % sectors.length],
      status: 'NEW',
      timestamp: 'Just now',
      messages: [
        { type: 'ai', text: 'Neural engine ready. Describe your field observation or upload a photo for CNN-powered analysis. I can identify diseases, stress patterns, and spectral anomalies.', timestamp: 'Just now' }
      ]
    });
    this.activeChatSessionId = newId;
    this.photoQueryInput = '';
  }

  spectralData = [
    { label: 'NDVI', value: 0.82, color: 'text-primary' },
    { label: 'Chlorophyll', value: 0.74, color: 'text-emerald-400' },
    { label: 'Moisture', value: 0.65, color: 'text-tertiary-container' }
  ];

  photoQueryInput = '';
  isAnalyzing = false;
  isInputFocused = false;
  streamingText = '';
  isStreaming = false;

  aiStatusPhrases = [
    'Cross-referencing satellite spectral bands…',
    'Running CNN pathogen classifier…',
    'Comparing against 4.2M field datasets…',
    'Calibrating NDVI delta thresholds…',
    'Synthesising agronomic response…',
    'Querying seasonal phenology models…',
  ];
  currentAiStatus = '';
  statusInterval: any;

  quickPrompts = [
    { icon: 'biotech', label: 'Disease Scan', text: 'Run a full CNN disease scan on the active sector.' },
    { icon: 'water_drop', label: 'Moisture Check', text: 'Analyse current soil moisture levels and flag anomalies.' },
    { icon: 'thermostat', label: 'Thermal Report', text: 'Generate a thermal anomaly report for the field grid.' },
    { icon: 'eco', label: 'NDVI Summary', text: 'Summarise the NDVI variability across all zones.' },
  ];

  private aiResponsePool = [
    { text: 'CNN spectral scan complete. Confidence: 97.3%. No active pathogen signatures detected. Field health index: OPTIMAL. Recommend maintaining current spray intervals.', tag: 'CLEAN', confidence: '97.3%' },
    { text: 'NDVI deviation of −0.18 flagged in north-west grid cluster. This is significantly outside the seasonal baseline of ±0.08. Root cause: possible waterlogging or compaction. Immediate agronomist review advised.', tag: 'ALERT', confidence: '91.5%' },
    { text: 'Early-stage nitrogen deficiency identified in 18% of grid nodes (Grid ref: C4–C7). Spectral signature matches textbook N-stress yellowing. Recommend: foliar application of 32-0-0 at 120 L/ha within 72h.', tag: 'ACTION', confidence: '88.9%' },
    { text: 'Soil moisture histogram analysis: sub-optimal levels detected at depth >30cm across 34 ha. Current VPD conditions will accelerate stress onset. Activating deep irrigation protocol G-3 is recommended.', tag: 'WARNING', confidence: '94.1%' },
    { text: 'Thermal anomaly cross-referenced with real-time wind-speed overlay — suppressed as false positive. No vegetative stress confirmed. Field is performing within 96th percentile for this growth stage.', tag: 'NOMINAL', confidence: '99.1%' },
    { text: 'Rust pathogen spore signature (Puccinia striiformis) detected with 89% confidence in Sector 2 border nodes. Wind trajectory modelling suggests spread vector moving NE. Initiate preventive fungicide buffer within 24h.', tag: 'CRITICAL', confidence: '89.4%' },
  ];

  submitAiQuery(quickText?: string) {
    const text = quickText ?? this.photoQueryInput;
    if (!text.trim()) return;

    this.activeChatSession.messages.push({ type: 'user', text: text.trim(), timestamp: this.getNowTime() });
    this.activeChatSession.timestamp = 'Just now';
    if (!quickText) {
      this.activeChatSession.name = text.length > 28 ? text.substring(0, 28) + '…' : text;
    }
    this.photoQueryInput = '';
    this.isAnalyzing = true;
    this.isInputFocused = false;

    // Cycle status phrases while thinking
    let phraseIndex = 0;
    this.currentAiStatus = this.aiStatusPhrases[0];
    this.statusInterval = setInterval(() => {
      phraseIndex = (phraseIndex + 1) % this.aiStatusPhrases.length;
      this.currentAiStatus = this.aiStatusPhrases[phraseIndex];
    }, 700);

    const response = this.aiResponsePool[Math.floor(Math.random() * this.aiResponsePool.length)];

    setTimeout(() => {
      clearInterval(this.statusInterval);
      this.isAnalyzing = false;
      this.isStreaming = true;
      this.streamingText = '';

      // Add placeholder message to stream into
      this.activeChatSession.messages.push({
        type: 'ai', text: '', timestamp: this.getNowTime(),
        tag: response.tag, confidence: response.confidence, streaming: true
      });

      const msgIndex = this.activeChatSession.messages.length - 1;
      let charIndex = 0;
      const fullText = response.text;

      const streamInterval = setInterval(() => {
        if (charIndex < fullText.length) {
          this.activeChatSession.messages[msgIndex].text = fullText.substring(0, charIndex + 1);
          charIndex++;
        } else {
          clearInterval(streamInterval);
          this.activeChatSession.messages[msgIndex].streaming = false;
          this.isStreaming = false;
        }
      }, 18);
    }, 2200);
  }

  getNowTime(): string {
    const d = new Date();
    return d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  }

  showPhotoQueryModal = false;

  openPhotoQuery() {
    this.showPhotoQueryModal = true;
  }

  closePhotoQuery() {
    this.showPhotoQueryModal = false;
  }

  submitPhotoQuery(event: Event) {
    event.preventDefault();
    alert('Evidence log successfully captured and synced with GPS metadata.');
    this.closePhotoQuery();
  }
  
  ngOnInit() {
    this.updateCurrentTime();
    
    // Simulate real-time IoT updates every 3 seconds
    this.timerRef = setInterval(() => {
      this.updateCurrentTime();
      this.simulateDataFluctuations();
    }, 3000);
  }
  
  ngOnDestroy() {
    if (this.timerRef) clearInterval(this.timerRef);
    if (this.autoCycleRef) clearInterval(this.autoCycleRef);
  }
  
  private updateCurrentTime() {
    const now = new Date();
    this.lastUpdatedTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const fullTimestampString = `${this.lastUpdatedTime} ${now.toLocaleDateString()}`;
    
    this.cropMetrics.forEach(metric => {
      metric.timestamp = fullTimestampString;
    });
  }
  
  private simulateDataFluctuations() {
    // Randomly update 2 or 3 metrics in each cycle to simulate async sensor broadcasts
    const indicesToUpdate = [
      Math.floor(Math.random() * this.cropMetrics.length),
      Math.floor(Math.random() * this.cropMetrics.length),
      Math.floor(Math.random() * this.cropMetrics.length)
    ];
    
    indicesToUpdate.forEach(idx => {
      const metric = this.cropMetrics[idx];
      const factor = metric.baseValue > 1000 ? 5 : metric.baseValue > 100 ? 2 : 0.4;
      
      // Calculate a realistic random fluctuation based on the base value magnitude
      let newValue = metric.baseValue + ((Math.random() - 0.5) * factor);
      
      // Formatting depending on integer vs float
      metric.value = newValue % 1 !== 0 
        ? newValue.toFixed(newValue < 100 ? 1 : 0) // one decimal for small numbers
        : String(Math.floor(newValue));
        
      metric.baseValue = parseFloat(metric.value); // shift base value slightly
    });

    // Also simulate fluctuations for IoT hotspots
    this.iotDevices.forEach(device => {
      if (typeof device.value === 'number') {
        const fluctuation = (Math.random() - 0.5) * (device.value > 10 ? 1 : 0.1);
        device.value = parseFloat((device.value + fluctuation).toFixed(1));
        
        // Randomly update history points to simulate the "every 30 mins" cycle
        if (Math.random() > 0.95) {
           // For soil moisture baseline simulation (mocked to Temp for now if relevant)
           const moistureHistory = device.historyMap['Temp']; // example
           if (moistureHistory) {
              moistureHistory.shift();
              moistureHistory.push(device.value.toString());
           }
           
           // Randomly update hardware signal states
           device.signals.forEach(sig => {
              const rand = Math.random();
              if (rand > 0.8) sig.status = 'warning';
              else if (rand > 0.95) sig.status = 'critical';
              else sig.status = 'optimal';
           });
        }

        // Randomly change status based on value (example logic)
        if (device.type === 'Soil Moisture') {
          device.status = device.value < 35 ? 'Critical' : device.value < 45 ? 'Active' : 'Optimal';
          device.color = device.value < 35 ? 'tertiary' : 'primary';
        } else if (device.type === 'pH Level') {
          device.status = device.value < 4.5 ? 'Alert' : 'Stable';
          device.color = device.value < 4.5 ? 'tertiary' : 'primary';
        }
      }
    });
  }

  // Intervention Tracking (Actions)

  showActionModal = false;
  showActionDropdown = false;
  selectedActionType: string | null = null;

  
  // Expanded action data model
  newActionData = {
    title: '',
    sector: 'Sector 1 - Wheat',
    description: '',
    dateTime: '',
    operator: 'Alice Operator',
    status: 'Completed',
    notes: '',
    
    // Type-specific fields
    fertilizer: { type: '', product: '', dosage: '' },
    spray: { target: '', chemical: '', rate: '', waterVolume: '' },
    irrigation: { volume: '', duration: '', source: 'Bore' },
    pruning: { method: 'Manual', intensity: '', reason: '' }
  };

  savedInterventions: any[] = [
    {
      id: 101,
      title: 'Pesticide/Fungicide',
      sector: 'Sector 3 - Alfalfa',
      dateTime: '20/03/2026 09:15',
      operator: 'Marcus V.',
      icon: 'science',
      status: 'Verified',
      description: 'S3 North Grid - Rust Prevention. Glyphosate + Adjuvant mix.',
      details: 'Rate: 1.5 L/ha | Target: Puccinia striiformis'
    },
    {
      id: 102,
      title: 'Irrigation',
      sector: 'Sector 2 - Canola',
      dateTime: '18/03/2026 22:00',
      operator: 'Auto-System',
      icon: 'cloudy_snowing',
      status: 'Completed',
      description: 'Hydration Cycle G-3. Deep soil moisture recharge.',
      details: 'Volume: 15mm | Duration: 4h'
    }
  ];

  isSyncing = false;


  openActionModal(type: string) {
    this.selectedActionType = type;
    this.showActionModal = true;
    this.showActionDropdown = false; // Close dropdown after selection
    const now = new Date();
    this.newActionData.dateTime = now.toLocaleString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    this.newActionData.title = type;
    
    // Populate with premium dummy data for demonstration
    if (type === 'Fertilizer Application') {
      this.newActionData.fertilizer = { type: 'Liquid', product: 'Nitro-Max G3 Pro', dosage: '140 L/ha' };
      this.newActionData.operator = 'Marcus V.';
    } else if (type === 'Pesticide/Fungicide') {
      this.newActionData.spray = { target: 'Wheat Rust (Uromyces)', chemical: 'Amistar Star', rate: '0.8 L/ha', waterVolume: '100 L/ha' };
      this.newActionData.operator = 'Elena S.';
    } else if (type === 'Irrigation') {
      this.newActionData.irrigation = { volume: '15', duration: '5h', source: 'River' };
      this.newActionData.operator = 'Auto-System';
    } else if (type === 'Pruning/Thinning') {
      this.newActionData.pruning = { method: 'Mechanical', intensity: '15%', reason: 'Canopy Density Optimization' };
      this.newActionData.operator = 'James R.';
    }
  }

  toggleActionDropdown() {
    this.showActionDropdown = !this.showActionDropdown;
  }


  closeActionModal() {
    this.showActionModal = false;
    this.selectedActionType = null;
  }

  submitAction() {
    this.isSyncing = true;
    
    setTimeout(() => {
      let details = '';
      let summary = this.newActionData.description;

      if (this.selectedActionType === 'Fertilizer Application') {
        details = `Product: ${this.newActionData.fertilizer.product} | Dosage: ${this.newActionData.fertilizer.dosage}`;
        if (!summary) summary = `${this.newActionData.fertilizer.type} application of ${this.newActionData.fertilizer.product}`;
      } else if (this.selectedActionType === 'Pesticide/Fungicide') {
        details = `Rate: ${this.newActionData.spray.rate} | Target: ${this.newActionData.spray.target}`;
        if (!summary) summary = `Spray for ${this.newActionData.spray.target} using ${this.newActionData.spray.chemical}`;
      } else if (this.selectedActionType === 'Irrigation') {
        details = `Volume: ${this.newActionData.irrigation.volume} | Duration: ${this.newActionData.irrigation.duration}`;
        if (!summary) summary = `Irrigation cycle from ${this.newActionData.irrigation.source}`;
      } else if (this.selectedActionType === 'Pruning/Thinning') {
        details = `Method: ${this.newActionData.pruning.method} | Intensity: ${this.newActionData.pruning.intensity}`;
        if (!summary) summary = `Canopy optimization: ${this.newActionData.pruning.reason}`;
      }

      this.savedInterventions.unshift({
        id: Date.now(),
        title: this.selectedActionType,
        sector: this.newActionData.sector,
        dateTime: this.newActionData.dateTime,
        operator: this.newActionData.operator,
        status: 'Verified',
        icon: this.getActionIcon(this.selectedActionType!),
        description: summary,
        details: details
      });

      this.isSyncing = false;
      this.closeActionModal();
    }, 1500);
  }


  // Field Monitoring System
  showGrowthModal = false;
  showPestModal = false;
  showSoilModal = false;
  isMonitoringExpanded = true; 


  newGrowthData = {
    fieldId: 1,
    dateTime: '',
    height: 45,
    canopy: 65,
    stage: 'VEGETATIVE',
    issues: { yellowing: false, necrosis: false, spotting: false },
    notes: ''
  };

  newPestData = {
    fieldId: 1,
    dateTime: '',
    pestType: 'Aphids',
    damageDescription: '',
    fungusPresence: false,
    spreadObs: '',
    severity: 'Medium'
  };

  newSoilData = {
    fieldId: 1,
    dateTime: '',
    ph: 6.8,
    moisture: 32,
    nitrogen: 88,
    phosphorus: 42,
    potassium: 156,
    temp: 18.5
  };

  monitoringLogs: any[] = [
    { id: 1, type: 'Growth', sector: 'Sector 1 - Wheat', date: '22/03/2026', title: 'Growth Audit S1', details: 'Height: 42cm | Stage: Vegetative' },
    { id: 2, type: 'Pest', sector: 'Sector 3 - Alfalfa', date: '21/03/2026', title: 'Pest Detection S3', details: 'Aphid Presence Detected | Severity: High' },
    { id: 3, type: 'Soil', sector: 'Sector 2 - Canola', date: '20/03/2026', title: 'Deep Soil Scan S2', details: 'pH: 6.8 | Nitrogen: 88 mg/kg' },
    { id: 4, type: 'Growth', sector: 'Sector 2 - Canola', date: '19/03/2026', title: 'Canopy Density Audit', details: 'Coverage: 78% | Stage: Vegetative' },
    { id: 5, type: 'Soil', sector: 'Sector 1 - Wheat', date: '18/03/2026', title: 'Quick pH Check', details: 'pH: 6.2 | Moisture: 31%' },
    { id: 6, type: 'Pest', sector: 'Sector 2 - Canola', date: '17/03/2026', title: 'Fungal Risk Assessment', details: 'No active fungus detected | Status: Low Risk' }
  ];



  openGrowthModal() {
    this.showGrowthModal = true;
    this.newGrowthData.dateTime = this.getNowTime() + ' ' + new Date().toLocaleDateString();
  }

  openPestModal() {
    this.showPestModal = true;
    this.newPestData.dateTime = this.getNowTime() + ' ' + new Date().toLocaleDateString();
  }

  openSoilModal() {
    this.showSoilModal = true;
    this.newSoilData.dateTime = this.getNowTime() + ' ' + new Date().toLocaleDateString();
    // Premium dummy data for Soil Scan
    this.newSoilData = {
      ...this.newSoilData,
      ph: 6.8,
      moisture: 34.2,
      nitrogen: 92,
      phosphorus: 45,
      potassium: 168,
      temp: 19.2
    };
  }

  saveGrowthReport() {

    this.monitoringLogs.unshift({
      id: Date.now(),
      type: 'Growth',
      sector: 'Sector 1',
      date: new Date().toLocaleDateString(),
      title: 'Growth Entry',
      details: `Height: ${this.newGrowthData.height}cm | Canopy: ${this.newGrowthData.canopy}%`
    });
    this.showGrowthModal = false;
  }

  savePestReport() {
    this.monitoringLogs.unshift({
      id: Date.now(),
      type: 'Pest',
      sector: 'Sector 1',
      date: new Date().toLocaleDateString(),
      title: 'Pest Report',
      details: `${this.newPestData.pestType} | Severity: ${this.newPestData.severity}`
    });
    this.showPestModal = false;
  }

  saveSoilReport() {
    this.monitoringLogs.unshift({
      id: Date.now(),
      type: 'Soil',
      sector: 'Sector 1',
      date: new Date().toLocaleDateString(),
      title: 'Deep Soil Scan',
      details: `pH: ${this.newSoilData.ph} | Nitrogen: ${this.newSoilData.nitrogen}mg/kg`
    });
    this.showSoilModal = false;
  }


  getActionIcon(type: string): string {
    switch(type) {
      case 'Fertilizer Application': return 'water_drop';
      case 'Pesticide/Fungicide': return 'science';
      case 'Irrigation': return 'cloudy_snowing';
      case 'Pruning/Thinning': return 'content_cut';
      default: return 'event_note';
    }
  }
}

