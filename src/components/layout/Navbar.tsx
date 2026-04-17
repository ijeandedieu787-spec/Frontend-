import { Link } from 'react-router-dom';
import { Briefcase, Menu, Bell, Settings, User } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo Section */}
          <div className="flex items-center gap-3 group">
            <div className="relative">
              <Briefcase className="h-8 w-8 text-primary-600 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12" />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            </div>
            <Link 
              to="/" 
              className="font-bold text-xl tracking-tight text-gray-900 hover:text-primary-700 transition-all duration-300 group-hover:scale-105"
            >
              Compus<span className="text-primary-600 group-hover:text-primary-800 transition-colors duration-300">Link</span>
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-center space-x-6">
              <Link 
                to="/internships" 
                className="relative text-gray-600 hover:text-primary-600 font-medium transition-all duration-200 hover:scale-105 group"
              >
                Find Internships
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 transition-all duration-300 group-hover:w-full" />
              </Link>
              <Link 
                to="/" 
                className="relative text-gray-600 hover:text-primary-600 font-medium transition-all duration-200 hover:scale-105 group"
              >
                Companies
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 transition-all duration-300 group-hover:w-full" />
              </Link>
            </div>
            
            {/* Auth Section */}
            <div className="flex items-center space-x-3 border-l border-gray-200 pl-6">
              <Link 
                to="/login" 
                className="text-gray-600 hover:text-primary-600 font-medium transition-all duration-200 hover:scale-105 px-3 py-2 rounded-lg hover:bg-gray-50"
              >
                Log in
              </Link>
              <Link 
                to="/register" 
                className="bg-primary-600 text-white px-5 py-2 rounded-lg font-medium transition-all duration-200 hover:bg-primary-700 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 active:shadow-sm group"
              >
                Sign up
                <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full rounded-lg" />
              </Link>
            </div>
          </div>
          
          {/* Desktop Quick Actions */}
          <div className="hidden lg:flex items-center space-x-2">
            <button className="relative h-9 w-9 rounded-lg flex items-center justify-center text-gray-500 hover:text-primary-700 hover:bg-primary-50 transition-all duration-200 hover:scale-110 group">
              <Bell className="h-5 w-5" strokeWidth={2} />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs text-white flex items-center justify-center animate-bounce">3</span>
            </button>
            <button className="h-9 w-9 rounded-lg flex items-center justify-center text-gray-500 hover:text-primary-700 hover:bg-primary-50 transition-all duration-200 hover:scale-110">
              <Settings className="h-5 w-5" strokeWidth={2} />
            </button>
            <button className="h-9 w-9 bg-primary-100 text-primary-700 rounded-lg flex items-center justify-center font-bold text-sm transition-all duration-200 hover:bg-primary-200 hover:scale-110">
              <User className="h-4 w-4" />
            </button>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <button className="relative h-9 w-9 rounded-lg flex items-center justify-center text-gray-500 hover:text-primary-700 hover:bg-primary-50 transition-all duration-200">
              <Bell className="h-5 w-5" strokeWidth={2} />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">3</span>
            </button>
            <button 
              className="text-gray-600 hover:text-gray-900 transition-all duration-200 hover:scale-110 p-2 rounded-lg hover:bg-gray-100"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu className={`h-6 w-6 transition-transform duration-300 ${isMobileMenuOpen ? 'rotate-90' : ''}`} />
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 overflow-hidden ${isMobileMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="py-4 space-y-3 border-t border-gray-100">
            <Link 
              to="/internships" 
              className="block px-3 py-2 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all duration-200 font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Find Internships
            </Link>
            <Link 
              to="/" 
              className="block px-3 py-2 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all duration-200 font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Companies
            </Link>
            <div className="pt-3 border-t border-gray-100 space-y-2">
              <Link 
                to="/login" 
                className="block px-3 py-2 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all duration-200 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Log in
              </Link>
              <Link 
                to="/register" 
                className="block px-3 py-2 bg-primary-600 text-white rounded-lg font-medium transition-all duration-200 hover:bg-primary-700 text-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Sign up
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
