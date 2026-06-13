import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Search, Book, FileText, GraduationCap } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 font-sans">
      <main className="flex-1 flex flex-col items-center pt-12 px-4 sm:px-8">
        
        {/* Hero / Search Section */}
        <div className="w-full max-w-4xl text-center mb-10">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Access Premium Study Resources Instantly</h1>
          <p className="text-lg text-slate-600 mb-8">Your one-stop destination for University Papers, Semester Notes, and Subject Guides.</p>
          
          <div className="relative flex items-center shadow-xl group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-6 w-6 text-slate-400" />
            </div>
            <Input 
              type="text" 
              placeholder="Search Universities, Courses, or Subjects (e.g. DBMS Mumbai University)" 
              className="block w-full pl-12 pr-4 py-8 h-auto rounded-l-xl bg-white border-r-0 border-slate-200 text-lg focus-visible:ring-2 focus-visible:ring-indigo-500 outline-none rounded-r-none"
            />
            <Button className="bg-indigo-600 border border-indigo-600 text-white h-full max-h-min py-8 px-8 rounded-r-xl rounded-l-none text-lg font-bold hover:bg-indigo-700 transition-colors uppercase tracking-wide">
              Search Vault
            </Button>
          </div>
        </div>

        {/* Top Ad Placeholder (SEO Strategy) */}
        <div className="w-full max-w-5xl h-24 bg-slate-200 border border-dashed border-slate-300 rounded flex items-center justify-center text-slate-400 text-xs uppercase tracking-widest mb-10">
          Advertisement Placeholder
        </div>

        {/* Quick Access Grid */}
        <div className="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm transition-shadow hover:shadow-md">
            <h3 className="font-bold text-slate-900 mb-1">Goa University</h3>
            <p className="text-xs text-slate-500 mb-3 uppercase font-medium">124 Subjects Available</p>
            <Link href="/universities" className="text-indigo-600 text-sm font-semibold inline-flex items-center">
              Browse Courses <span className="ml-1">&rarr;</span>
            </Link>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm transition-shadow hover:shadow-md">
            <h3 className="font-bold text-slate-900 mb-1">Mumbai University</h3>
            <p className="text-xs text-slate-500 mb-3 uppercase font-medium">450+ Question Papers</p>
            <Link href="/universities" className="text-indigo-600 text-sm font-semibold inline-flex items-center">
              Browse Courses <span className="ml-1">&rarr;</span>
            </Link>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm transition-shadow hover:shadow-md">
            <h3 className="font-bold text-slate-900 mb-1">SPPU Pune</h3>
            <p className="text-xs text-slate-500 mb-3 uppercase font-medium">90 Recent Study Notes</p>
            <Link href="/universities" className="text-indigo-600 text-sm font-semibold inline-flex items-center">
              Browse Courses <span className="ml-1">&rarr;</span>
            </Link>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm transition-shadow hover:shadow-md">
            <h3 className="font-bold text-slate-900 mb-1">VTU Karnataka</h3>
            <p className="text-xs text-slate-500 mb-3 uppercase font-medium">B.Tech / M.Tech Resources</p>
            <Link href="/universities" className="text-indigo-600 text-sm font-semibold inline-flex items-center">
              Browse Courses <span className="ml-1">&rarr;</span>
            </Link>
          </div>
        </div>

        {/* Stats Section */}
        <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-12 py-8 border-t border-slate-200">
          <div className="text-center">
            <div className="text-4xl font-black text-indigo-600">25,000+</div>
            <div className="text-sm font-bold uppercase text-slate-500 tracking-wider">Total Downloads</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-black text-indigo-600">850+</div>
            <div className="text-sm font-bold uppercase text-slate-500 tracking-wider">Question Papers</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-black text-indigo-600">400+</div>
            <div className="text-sm font-bold uppercase text-slate-500 tracking-wider">Subject Notes</div>
          </div>
        </div>

        {/* Popular Subjects */}
        <div className="w-full max-w-6xl py-12 border-t border-slate-200">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-2xl font-bold mb-2">Top Subjects</h2>
              <p className="text-slate-600">Most accessed subjects across all technical courses.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {['Database Management (DBMS)', 'Operating Systems', 'Computer Networks', 'Software Engineering', 'Java Programming', 'Data Structures'].map((sub, i) => (
              <div key={i} className="flex items-start p-6 bg-white rounded-xl shadow-sm border border-slate-200 hover:border-indigo-300 transition-colors">
                <Book className="h-6 w-6 text-indigo-600 mt-1 mr-4 shrink-0" />
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">{sub}</h3>
                  <div className="flex space-x-3 text-xs text-slate-500 font-medium">
                    <span>120+ Notes</span>
                    <span>•</span>
                    <span>45 Papers</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
}
