const fs = require('fs');

// 1. Update dashboard.component.ts
let tsContent = fs.readFileSync('client/src/app/features/dashboard/dashboard.component.ts', 'utf8');
if (!tsContent.includes("activeTab = 'mission-control';")) {
  tsContent = tsContent.replace(
    'currentMetricPage = 0;',
    `activeTab = 'mission-control';\n\n  setActiveTab(tabName: string, event: Event) {\n    event.preventDefault();\n    this.activeTab = tabName;\n  }\n\n  currentMetricPage = 0;`
  );
  fs.writeFileSync('client/src/app/features/dashboard/dashboard.component.ts', tsContent, 'utf8');
}

// 2. Update dashboard.component.html
let htmlContent = fs.readFileSync('client/src/app/features/dashboard/dashboard.component.html', 'utf8');

// Replace the left Nav Links to include active state binding
const navReplacement = `<nav class="flex flex-col gap-2 flex-grow">
<a (click)="setActiveTab('mission-control', $event)" [ngClass]="activeTab === 'mission-control' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-400' : 'text-[#e5e7f6]/50 hover:text-emerald-300 hover:bg-[#1a1f2d] border-transparent'" class="rounded-lg border-l-4 px-4 py-3 flex items-center gap-3 font-label uppercase tracking-widest text-xs transition-all duration-300 hover:translate-x-1 cursor-pointer" href="#">
<span class="material-symbols-outlined text-xl" [style.font-variation-settings]="activeTab === 'mission-control' ? '\\'FILL\\' 1' : '\\'FILL\\' 0'">dashboard</span>
<span>Mission Control</span>
</a>
<a (click)="setActiveTab('field-map', $event)" [ngClass]="activeTab === 'field-map' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-400' : 'text-[#e5e7f6]/50 hover:text-emerald-300 hover:bg-[#1a1f2d] border-transparent'" class="rounded-lg border-l-4 px-4 py-3 flex items-center gap-3 font-label uppercase tracking-widest text-xs transition-all duration-300 hover:translate-x-1 cursor-pointer" href="#">
<span class="material-symbols-outlined text-xl" [style.font-variation-settings]="activeTab === 'field-map' ? '\\'FILL\\' 1' : '\\'FILL\\' 0'">location_on</span>
<span>Field Map</span>
</a>
<a (click)="setActiveTab('season-planning', $event)" [ngClass]="activeTab === 'season-planning' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-400' : 'text-[#e5e7f6]/50 hover:text-emerald-300 hover:bg-[#1a1f2d] border-transparent'" class="rounded-lg border-l-4 px-4 py-3 flex items-center gap-3 font-label uppercase tracking-widest text-xs transition-all duration-300 hover:translate-x-1 cursor-pointer" href="#">
<span class="material-symbols-outlined text-xl" [style.font-variation-settings]="activeTab === 'season-planning' ? '\\'FILL\\' 1' : '\\'FILL\\' 0'">calendar_month</span>
<span>Season Planning</span>
</a>
<a (click)="setActiveTab('scheduling-hub', $event)" [ngClass]="activeTab === 'scheduling-hub' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-400' : 'text-[#e5e7f6]/50 hover:text-emerald-300 hover:bg-[#1a1f2d] border-transparent'" class="rounded-lg border-l-4 px-4 py-3 flex items-center gap-3 font-label uppercase tracking-widest text-xs transition-all duration-300 hover:translate-x-1 cursor-pointer" href="#">
<span class="material-symbols-outlined text-xl" [style.font-variation-settings]="activeTab === 'scheduling-hub' ? '\\'FILL\\' 1' : '\\'FILL\\' 0'">schedule</span>
<span>Scheduling Hub</span>
</a>
<a (click)="openPhotoQuery()" class="text-[#e5e7f6]/50 px-4 py-3 flex items-center gap-3 hover:text-emerald-300 hover:bg-[#1a1f2d] border-transparent rounded-lg border-l-4 transition-all duration-300 hover:translate-x-1 cursor-pointer" href="javascript:void(0)">
<span class="material-symbols-outlined text-xl">camera_alt</span>
<span>Photo Queries</span>
</a>
</nav>`;

htmlContent = htmlContent.replace(/<nav class="flex flex-col gap-2 flex-grow">[\s\S]*?<\/nav>/, navReplacement);

// Wrap Map and Hotspots inside *ngIf
htmlContent = htmlContent.replace('<!-- Dynamic Map Background -->', '<ng-container *ngIf="activeTab === \'mission-control\'">\n<!-- Dynamic Map Background -->');

// Wrap right sidebar
htmlContent = htmlContent.replace('<aside class="w-80 h-screen', '</ng-container>\n\n<!-- Placeholder Views -->\n<div *ngIf="activeTab === \'season-planning\'" class="pt-24 px-8 pb-8 h-full overflow-y-auto w-full flex flex-col items-center justify-center animate-[fadeIn_0.5s_ease-out]"><span class="material-symbols-outlined text-6xl text-primary/30 mb-4">calendar_month</span><h2 class="text-on-surface font-headline text-3xl font-bold">Season Planning Engine Sandbox</h2><p class="text-on-surface-variant mt-2">The dynamic crop and gross margin tracker will be initialized here.</p></div>\n\n<div *ngIf="activeTab === \'scheduling-hub\'" class="pt-24 px-8 pb-8 h-full overflow-y-auto w-full flex flex-col items-center justify-center animate-[fadeIn_0.5s_ease-out]"><span class="material-symbols-outlined text-6xl text-primary/30 mb-4">schedule</span><h2 class="text-on-surface font-headline text-3xl font-bold">Scheduling Hub Portal</h2><p class="text-on-surface-variant mt-2">The task assignment and workflow timeline UI will live here.</p></div>\n\n<aside *ngIf="activeTab === \'mission-control\'" class="w-80 h-screen');

fs.writeFileSync('client/src/app/features/dashboard/dashboard.component.html', htmlContent, 'utf8');
console.log("Master Navigation setup complete!");
