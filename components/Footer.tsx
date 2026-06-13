import Link from "next/link";
import { BookOpen } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 px-8 text-sm">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                EXAM<span className="text-indigo-500">VAULT</span>
              </span>
            </Link>
            <p className="text-xs text-slate-500">
              Your ultimate SEO-first platform for discovering university question papers, study notes, and important exam questions.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Resources</h3>
            <ul className="space-y-2 text-xs">
              <li><Link href="/universities" className="hover:text-white transition-colors">Universities</Link></li>
              <li><Link href="/notes" className="hover:text-white transition-colors">Study Notes</Link></li>
              <li><Link href="/question-papers" className="hover:text-white transition-colors">Question Papers</Link></li>
              <li><Link href="/important-questions" className="hover:text-white transition-colors">Important Questions</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Legal</h3>
            <ul className="space-y-2 text-xs">
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="/disclaimer" className="hover:text-white transition-colors">Disclaimer</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Admin</h3>
            <ul className="space-y-2 text-xs">
              <li><Link href="/admin" className="hover:text-white transition-colors">Admin Portal</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-800 pt-8 flex justify-between items-center text-xs">
          <span>&copy; {new Date().getFullYear()} ExamVault Resources. All rights reserved.</span>
          <div className="flex items-center space-x-2 hidden sm:flex">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span className="uppercase tracking-tighter text-slate-500">Indexed by Google Crawler: 4 mins ago</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
