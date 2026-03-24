const fs = require('fs');
const filePath = 'client/src/app/features/dashboard/dashboard.component.html';
let htmlContent = fs.readFileSync(filePath, 'utf8');

// 1. Expand the container to show the map for both tabs
htmlContent = htmlContent.replace(
  '<ng-container *ngIf="activeTab === \'mission-control\'">', 
  '<ng-container *ngIf="activeTab === \'mission-control\' || activeTab === \'field-map\'">'
);

// 2. Wrap the Mission Control specific "Sensor Hotspots Overlay"
htmlContent = htmlContent.replace(
  '<!-- Sensor Hotspots Overlay -->', 
  '<!-- Sensor Hotspots Overlay -->\n<div *ngIf="activeTab === \'mission-control\'" class="absolute inset-0 pointer-events-none z-10">'
);

// Close the wrapper immediately before <!-- Dashboard Overlay UI -->
htmlContent = htmlContent.replace(
  '<!-- Dashboard Overlay UI -->', 
  '</div>\n<!-- Dashboard Overlay UI -->'
);

// 3. Wrap Mission Control Dashboard Overlay UI
htmlContent = htmlContent.replace(
  '<div class="absolute bottom-8 left-8 z-20 flex flex-col gap-4 max-w-sm">',
  '<div *ngIf="activeTab === \'mission-control\'" class="absolute bottom-8 left-8 z-20 flex flex-col gap-4 max-w-sm">'
);

// 4. Inject Field Map UI just before the closing </ng-container> of the map
const fieldMapHtml = `
  <!-- FIELD MAP SPECIFIC UI -->
  <div *ngIf="activeTab === 'field-map'" class="absolute top-24 left-8 z-20 flex gap-6 pointer-events-none">
     <!-- Quick Jumper Panel -->
     <div class="w-72 bg-surface-container-low/90 backdrop-blur border border-outline-variant/30 rounded-2xl p-6 pointer-events-auto shadow-2xl animate-[fadeIn_0.3s_ease-out]">
        <h3 class="text-on-surface font-headline font-bold text-lg mb-4 flex items-center gap-2"><span class="text-primary material-symbols-outlined">location_on</span> My Fields</h3>
        <div class="flex flex-col gap-2">
           <button class="bg-primary/10 border border-primary/40 text-primary p-3 rounded-xl text-left hover:bg-primary/20 transition-colors">
              <p class="font-bold text-sm">Sector 1 - Wheat</p>
              <p class="text-[10px] uppercase tracking-widest mt-1">GPS: 41.24° N, -92.5° W</p>
           </button>
           <button class="bg-surface-container-highest border border-outline-variant/20 text-on-surface-variant hover:text-on-surface p-3 rounded-xl text-left hover:border-outline-variant/50 transition-colors">
              <p class="font-bold text-sm">Sector 2 - Canola</p>
              <p class="text-[10px] uppercase tracking-widest mt-1">GPS: 41.28° N, -92.1° W</p>
           </button>
           <button class="bg-surface-container-highest border border-outline-variant/20 text-on-surface-variant hover:text-on-surface p-3 rounded-xl text-left hover:border-outline-variant/50 transition-colors">
              <p class="font-bold text-sm">Sector 3 - Alfalfa</p>
              <p class="text-[10px] uppercase tracking-widest mt-1">GPS: 41.31° N, -92.4° W</p>
           </button>
        </div>
        <button class="w-full mt-4 border-2 border-dashed border-outline-variant/50 text-on-surface-variant hover:text-primary hover:border-primary p-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2">
           <span class="material-symbols-outlined text-sm">add</span> New Zone
        </button>
     </div>
     
     <!-- Map Layers Widget -->
     <div class="w-64 flex flex-col gap-3 pointer-events-auto animate-[fadeIn_0.4s_ease-out]">
        <div class="bg-surface-container-low/90 backdrop-blur border border-outline-variant/30 rounded-2xl p-4 shadow-xl">
           <p class="text-xs uppercase tracking-widest text-on-surface-variant mb-3 font-semibold">GIS Map Layers</p>
           <div class="flex flex-col gap-1">
              <label class="flex items-center justify-between p-2 rounded-lg hover:bg-surface-container-highest cursor-pointer">
                 <span class="text-sm font-medium text-emerald-400 flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"></span> NDVI (Crop Health)</span>
                 <input type="radio" name="layer" checked class="accent-emerald-500 bg-transparent border-outline-variant">
              </label>
              <label class="flex items-center justify-between p-2 rounded-lg hover:bg-surface-container-highest cursor-pointer">
                 <span class="text-sm font-medium text-on-surface-variant hover:text-on-surface flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-blue-500"></span> Moisture Topography</span>
                 <input type="radio" name="layer" class="accent-blue-500 bg-transparent border-outline-variant">
              </label>
              <label class="flex items-center justify-between p-2 rounded-lg hover:bg-surface-container-highest cursor-pointer">
                 <span class="text-sm font-medium text-on-surface-variant hover:text-on-surface flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-red-500"></span> Thermal Anomaly</span>
                 <input type="radio" name="layer" class="accent-red-500 bg-transparent border-outline-variant">
              </label>
           </div>
        </div>
        
        <div class="bg-surface-container-low/90 backdrop-blur border border-outline-variant/30 rounded-2xl p-4 shadow-xl">
           <p class="text-xs uppercase tracking-widest text-on-surface-variant mb-3 font-semibold">Live Overlays</p>
           <label class="flex items-center justify-between cursor-pointer group">
              <span class="text-sm text-on-surface group-hover:text-primary transition-colors flex items-center gap-2">
                 <span class="material-symbols-outlined text-sm">agriculture</span> Asset Tracker
              </span>
              <div class="relative inline-flex items-center cursor-pointer">
                 <input type="checkbox" value="" class="sr-only peer" checked>
                 <div class="w-9 h-5 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-outline-variant peer-checked:after:bg-primary after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary/20 peer-checked:border-primary border border-outline-variant/50"></div>
              </div>
           </label>
           <label class="flex items-center justify-between cursor-pointer group mt-3">
              <span class="text-sm text-on-surface group-hover:text-primary transition-colors flex items-center gap-2">
                 <span class="material-symbols-outlined text-sm">thunderstorm</span> Doppler Radar
              </span>
              <div class="relative inline-flex items-center cursor-pointer">
                 <input type="checkbox" value="" class="sr-only peer">
                 <div class="w-9 h-5 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-outline-variant peer-checked:after:bg-primary after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary/20 peer-checked:border-primary border border-outline-variant/50"></div>
              </div>
           </label>
        </div>
     </div>
  </div>

  <!-- Simulated Asset Tracker Overlay (Only on Field Map) -->
  <div *ngIf="activeTab === 'field-map'" class="absolute top-[45%] left-[55%] pointer-events-none z-10">
     <div class="bg-surface-container-highest/90 backdrop-blur border border-primary/50 text-white rounded-xl p-3 shadow-[0_0_30px_rgba(105,246,184,0.15)] flex items-center gap-4 animate-[pulse_4s_ease-in-out_infinite]">
        <div class="p-2 bg-primary/20 rounded-lg text-primary border border-primary/30 flex items-center justify-center">
           <span class="material-symbols-outlined text-lg">agriculture</span>
        </div>
        <div>
           <p class="text-sm font-bold font-headline leading-none text-[#e5e7f6]">Harvester Alpha</p>
           <p class="text-[10px] uppercase tracking-widest font-label font-bold text-primary mt-1 flex items-center gap-1"><span class="w-1.5 h-1.5 bg-primary rounded-full animate-ping"></span> Active • 12 km/h</p>
        </div>
     </div>
  </div>
</ng-container>
`;

htmlContent = htmlContent.replace('</ng-container>\n</main>', fieldMapHtml + '\n</ng-container>\n</main>');

fs.writeFileSync(filePath, htmlContent, 'utf8');
console.log("Successfully implemented Field Map portal UI!");
