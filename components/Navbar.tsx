import Link from "next/link";
import { Button } from "./ui/button";
import { BookOpen } from "lucide-react";

export default function Navbar() {
  return (
    <header className="bg-white border-b border-slate-200 px-4 sm:px-8 py-4 flex items-center justify-between sticky top-0 z-50 w-full">
      <div className="flex items-center">
        <Link href="/" className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-indigo-900 hidden sm:inline-block">
            EXAM<span className="text-indigo-600">VAULT</span>
          </span>
        </Link>
        <nav className="hidden md:ml-10 md:flex md:space-x-8">
          <Link href="/universities" className="text-sm font-semibold text-slate-600 hover:text-indigo-600">
            Universities
          </Link>
          <Link href="/notes" className="text-sm font-semibold text-slate-600 hover:text-indigo-600">
            Notes
          </Link>
          <Link href="/question-papers" className="text-sm font-semibold text-slate-600 hover:text-indigo-600">
            Question Papers
          </Link>
          <Link href="/important-questions" className="text-sm font-semibold text-slate-600 hover:text-indigo-600">
            Important Questions
          </Link>
        </nav>
      </div>
      <div className="flex items-center space-x-4">
        {/* Auth components temporarily removed */}
        <Link href="/dashboard">
          <Button variant="outline" className="px-4 py-2 text-sm font-semibold text-slate-700 bg-transparent border-none shadow-none hover:bg-slate-100 hover:text-slate-900">Dashboard</Button>
        </Link>
        <Button className="px-4 py-2 text-sm font-semibold bg-indigo-600 text-white rounded-md shadow-sm hover:bg-indigo-700">Sign In</Button>
      </div>
    </header>
  );
}
