const fs = require('fs');

const rawHtml = fs.readFileSync('stitch_dash.html', 'utf8');

// Extract everything between <body class="h-screen flex"> and </body>
const bodyMatch = rawHtml.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
if (!bodyMatch) {
  console.error("Could not extract body content");
  process.exit(1);
}

let dashboardHtml = `<div class="h-screen w-full flex overflow-hidden">
${bodyMatch[1]}
</div>
`;

// Replace 24.2°C with {{ cropMetrics[0].value }}°C (Temperature)
dashboardHtml = dashboardHtml.replace('24.2°C', '{{ cropMetrics[0].value }}°C');

// Replace 68% with {{ cropMetrics[1].value }}% (Humidity)
dashboardHtml = dashboardHtml.replace('68%', '{{ cropMetrics[1].value }}%');

// Inject the Floating Action Button and Modal just before the closing </div>
const fabAndModal = `
  <!-- Floating Action Button for Photo/Query Capture -->
  <button (click)="openPhotoQuery()" class="fixed bottom-10 right-10 z-[100] bg-gradient-to-br from-emerald-500 to-teal-600 text-white rounded-full p-4 shadow-[0_10px_25px_-5px_rgba(52,211,153,0.6)] hover:scale-110 hover:shadow-[0_15px_35px_-5px_rgba(52,211,153,0.8)] transition-all duration-300 group flex items-center justify-center">
    <svg class="w-8 h-8 text-white group-hover:animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
  </button>

  <!-- Photo Query Modal -->
  <div *ngIf="showPhotoQueryModal" class="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#0a0e18]/80 backdrop-blur-sm transition-opacity">
    <div class="bg-surface-container-high border border-outline-variant/30 rounded-3xl w-full max-w-md overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)] flex flex-col transform transition-all">
      <div class="p-4 border-b border-outline-variant/20 flex justify-between items-center bg-surface-container-highest/50">
        <h3 class="text-lg font-headline font-bold text-on-surface flex items-center gap-2"><span class="text-primary">📷</span> Capture Evidence</h3>
        <button (click)="closePhotoQuery()" class="text-on-surface-variant hover:text-on-surface transition-colors">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
      </div>
      <form (submit)="submitPhotoQuery($event)" class="p-5 flex flex-col gap-4">
        
        <div class="w-full h-48 bg-surface rounded-xl border-2 border-dashed border-outline-variant/50 flex flex-col items-center justify-center cursor-pointer hover:border-primary transition-colors group">
          <svg class="w-10 h-10 text-on-surface-variant group-hover:text-primary transition-colors mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path></svg>
          <span class="text-sm font-label text-on-surface-variant group-hover:text-primary">Tap to Use Camera</span>
          <span class="text-[10px] font-label text-on-surface-variant/60 mt-1">GPS metadata synced</span>
        </div>

        <div>
           <label class="block text-xs font-label text-on-surface-variant mb-1">Observation Log</label>
           <textarea rows="3" class="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg p-3 text-sm font-body text-on-surface focus:outline-none focus:border-primary placeholder-on-surface-variant/50" placeholder="Describe the issue..."></textarea>
        </div>

        <button type="submit" class="w-full mt-2 bg-primary text-on-primary font-headline font-bold py-3 px-4 rounded-xl shadow-[0_0_15px_rgba(105,246,184,0.3)] hover:scale-105 transition-all">Submit Log</button>
      </form>
    </div>
  </div>
`;

dashboardHtml = dashboardHtml.replace(/<\/div>\s*$/, fabAndModal + '\n</div>');

fs.writeFileSync('client/src/app/features/dashboard/dashboard.component.html', dashboardHtml, 'utf8');
console.log("Successfully transformed Stitch HTML into Dashboard Component");
