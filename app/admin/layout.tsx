import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { 
  LayoutDashboard, 
  BookOpen, 
  FileText, 
  GraduationCap, 
  Settings 
} from "lucide-react";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userId } = await auth();

  // In a real app, verify admin role in database or Clerk metadata
  // const user = await prisma.user.findUnique({ where: { clerkId: userId } });
  // if (!user || user.role !== 'ADMIN') redirect("/");

  if (!userId) {
    redirect("/sign-in");
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-slate-50 dark:bg-slate-900 flex-shrink-0">
        <div className="flex h-full flex-col">
          <div className="p-6">
            <h2 className="text-lg font-bold tracking-tight">Admin Portal</h2>
            <p className="text-sm text-muted-foreground">Manage ExamVault Platform</p>
          </div>
          <nav className="flex-1 space-y-1 px-4">
            <Link href="/admin" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white">
              <LayoutDashboard className="h-4 w-4" /> Dashboard
            </Link>
            <Link href="/admin/universities" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-slate-200 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white">
              <GraduationCap className="h-4 w-4" /> Universities & Courses
            </Link>
            <Link href="/admin/subjects" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-slate-200 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white">
              <BookOpen className="h-4 w-4" /> Subjects
            </Link>
            <Link href="/admin/materials" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-slate-200 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white">
              <FileText className="h-4 w-4" /> Notes & Papers
            </Link>
          </nav>
          <div className="border-t p-4">
            <Link href="/admin/settings" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-slate-200 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white">
              <Settings className="h-4 w-4" /> Platform Settings
            </Link>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 overflow-auto bg-slate-50/50 dark:bg-slate-900/50">
        <div className="p-8">
          {children}
        </div>
      </div>
    </div>
  );
}
