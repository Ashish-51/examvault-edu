import { prisma } from "@/lib/prisma";
import { Download, FileText, Database, GraduationCap } from "lucide-react";

export default async function AdminDashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mb-8">Dashboard Overview</h1>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-lg dark:bg-blue-900/40 border border-blue-200 dark:border-blue-800">
              <Download className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Total Downloads</p>
              <h3 className="text-3xl font-bold">24,592</h3>
            </div>
          </div>
        </div>
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-red-100 text-red-600 rounded-lg dark:bg-red-900/40 border border-red-200 dark:border-red-800">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Question Papers</p>
              <h3 className="text-3xl font-bold">5,201</h3>
            </div>
          </div>
        </div>
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-amber-100 text-amber-600 rounded-lg dark:bg-amber-900/40 border border-amber-200 dark:border-amber-800">
              <Database className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Study Notes</p>
              <h3 className="text-3xl font-bold">1,240</h3>
            </div>
          </div>
        </div>
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 text-green-600 rounded-lg dark:bg-green-900/40 border border-green-200 dark:border-green-800">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Universities</p>
              <h3 className="text-3xl font-bold">8</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border bg-card shadow-sm">
          <div className="p-6 border-b">
            <h3 className="font-bold text-lg">Recent Uploads</h3>
          </div>
          <div className="p-6">
            <p className="text-muted-foreground text-sm">Upload management interface will appear here.</p>
          </div>
        </div>
        
        <div className="rounded-xl border bg-card shadow-sm">
          <div className="p-6 border-b">
            <h3 className="font-bold text-lg">Quick Actions</h3>
          </div>
          <div className="p-6 space-y-4">
             <button className="w-full text-left px-4 py-3 border rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-medium">
               + Upload New Question Paper
             </button>
             <button className="w-full text-left px-4 py-3 border rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-medium">
               + Upload Study Notes
             </button>
             <button className="w-full text-left px-4 py-3 border rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-medium">
               + Add Important Question
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
