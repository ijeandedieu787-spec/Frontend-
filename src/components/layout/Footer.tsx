import { Briefcase } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 px-4 sm:px-6 lg:px-8 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <Briefcase className="h-6 w-6 text-primary-500" />
            <span className="font-bold text-xl text-white">CompusLink</span>
          </div>
          <p className="text-sm text-slate-400 mb-6">
            Connecting students, companies, and institutions into one unified system to solve the problem of fragmented internship management.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm font-semibold">TW</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm font-semibold">IN</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm font-semibold">FB</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm font-semibold">IG</a>
          </div>
        </div>
        
        <div>
          <h3 className="font-semibold text-white mb-4">For Students</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-primary-400 transition-colors">Find Internships</a></li>
            <li><a href="#" className="hover:text-primary-400 transition-colors">Career Advice</a></li>
            <li><a href="#" className="hover:text-primary-400 transition-colors">Resume Builder</a></li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-semibold text-white mb-4">For Companies</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-primary-400 transition-colors">Post an Internship</a></li>
            <li><a href="#" className="hover:text-primary-400 transition-colors">Search Profiles</a></li>
            <li><a href="#" className="hover:text-primary-400 transition-colors">Pricing Solutions</a></li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-semibold text-white mb-4">For Institutions</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-primary-400 transition-colors">Partner with Us</a></li>
            <li><a href="#" className="hover:text-primary-400 transition-colors">Track Students</a></li>
            <li><a href="#" className="hover:text-primary-400 transition-colors">Reports & Analytics</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800 text-sm text-center text-slate-500">
        &copy; {new Date().getFullYear()} CompusLink. All rights reserved. Ensuring no opportunity is missed and no talent is wasted.
      </div>
    </footer>
  );
}
