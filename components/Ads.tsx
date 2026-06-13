import React from 'react';

export function AdBanner() {
  return (
    <div className="w-full my-8 flex flex-col items-center justify-center bg-slate-100 dark:bg-slate-800 border rounded-lg p-4 overflow-hidden h-[120px]">
      <span className="text-xs text-muted-foreground mb-1">Advertisement</span>
      <div className="w-full h-full flex items-center justify-center text-muted-foreground border-2 border-dashed border-slate-300 dark:border-slate-600 rounded">
        Google AdSense Banner Banner Placeholder (728x90)
      </div>
    </div>
  );
}

export function SidebarAd() {
  return (
    <div className="w-full my-6 flex flex-col items-center justify-center bg-slate-100 dark:bg-slate-800 border rounded-lg p-4 h-[300px]">
      <span className="text-xs text-muted-foreground mb-1">Advertisement</span>
      <div className="w-full h-full flex items-center justify-center text-center text-sm text-muted-foreground border-2 border-dashed border-slate-300 dark:border-slate-600 rounded p-4">
        Google AdSense Sidebar Placeholder (300x250)
      </div>
    </div>
  );
}

export function ContentAd() {
  return (
    <div className="w-full my-8 flex flex-col items-center justify-center bg-slate-100 dark:bg-slate-800 border-y py-6">
      <span className="text-xs text-muted-foreground mb-2">Advertisement</span>
      <div className="w-full max-w-[700px] h-[100px] flex items-center justify-center text-center text-muted-foreground border-2 border-dashed border-slate-300 dark:border-slate-600 rounded">
        Google AdSense In-Article Ad Placeholder
      </div>
    </div>
  );
}
