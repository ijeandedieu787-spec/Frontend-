import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  FileText, 
  UserCircle, 
  Settings, 
  LogOut,
  Users,
  GraduationCap,
  MessageSquare,
  Calendar,
  Building,
  Briefcase,
  Handshake,
  TrendingUp,
} from 'lucide-react';

interface SidebarProps {
  role?: 'admin' | 'student' | 'faculty' | 'company' | 'school';
}

export default function Sidebar({ role = 'student' }: SidebarProps) {
  const location = useLocation();

  const getLinks = () => {
    const commonLinks = [
      { name: 'Schedule', icon: Calendar, path: `/${role}/schedule` },
      { name: 'Messages', icon: MessageSquare, path: `/${role}/messages` },
      { name: 'Profile', icon: UserCircle, path: `/${role}/profile` },
      { name: 'Settings', icon: Settings, path: `/${role}/settings` },
    ];

    if (role === 'admin') {
      return [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
        { name: 'Users', icon: Users, path: '/admin/users' },
        { name: 'Courses', icon: BookOpen, path: '/admin/courses' },
        { name: 'Assignments', icon: FileText, path: '/admin/assignments' },
        { name: 'Internship Registration', icon: Briefcase, path: '/admin/internship-registration' },
        { name: 'Company Collaboration', icon: Building, path: '/admin/company-collaboration' },
        { name: 'Collaboration Requests', icon: Handshake, path: '/collaboration/request' },
        ...commonLinks
      ];
    } else if (role === 'student') {
      return [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/student/dashboard' },
        { name: 'Courses', icon: BookOpen, path: '/student/courses' },
        { name: 'Assignments', icon: FileText, path: '/student/assignments' },
        ...commonLinks
      ];
    } else if (role === 'company') {
      return [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/company/dashboard' },
        { name: 'Internships', icon: Briefcase, path: '/company/internships' },
        { name: 'Applicants', icon: Users, path: '/company/applicants' },
        ...commonLinks
      ];
    } else if (role === 'school') {
      return [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/school/dashboard' },
        { name: 'Internships', icon: Briefcase, path: '/school/internships' },
        { name: 'Attendance', icon: Calendar, path: '/school/attendance' },
        { name: 'Companies', icon: Building, path: '/school/companies' },
        { name: 'Reports', icon: TrendingUp, path: '/school/reports' },
        ...commonLinks
      ];
    } else {
      return [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/faculty/dashboard' },
        { name: 'My Courses', icon: BookOpen, path: '/faculty/courses' },
        { name: 'Assignments', icon: FileText, path: '/faculty/assignments' },
        { name: 'Students', icon: GraduationCap, path: '/faculty/students' },
        ...commonLinks
      ];
    }
  };

  const links = getLinks();

  return (
    <aside className="w-64 bg-linear-to-b from-blue-900 to-blue-800 border-r border-blue-700 h-screen flex-col hidden md:flex sticky top-0">
      <div className="p-6 border-b border-blue-700 flex items-center gap-2 group cursor-pointer">
        <div className="relative">
          <GraduationCap className="h-8 w-8 text-blue-300 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 group-hover:text-blue-200" />
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full animate-pulse transition-all duration-300 group-hover:scale-125" />
        </div>
        <span className="font-bold text-xl tracking-tight text-white group-hover:text-blue-100 transition-all duration-300 group-hover:scale-105">
          Compus<span className="text-blue-300 group-hover:text-blue-200 transition-all duration-300">Link</span>
        </span>
      </div>
      
      <div className="flex-1 overflow-y-auto py-6 px-4">
        <div className="mb-6">
          <p className="text-xs font-semibold text-blue-300 uppercase tracking-wider mb-3 px-2 transition-colors duration-200 group-hover:text-blue-200">
            Menu
          </p>
          <nav className="space-y-2">
            {links.map((link, index) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.path || location.pathname.startsWith(link.path + '/');
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`group relative flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-300 ease-out ${
                    isActive 
                      ? 'bg-linear-to-r from-blue-600 to-blue-500 text-white shadow-lg border border-blue-400' 
                      : 'text-blue-200 hover:bg-linear-to-r hover:from-blue-700 hover:to-blue-600 hover:text-white hover:shadow-lg hover:border hover:border-blue-400'
                  }`}
                  style={{
                    animationDelay: `${index * 50}ms`
                  }}
                >
                  <Icon className={`h-5 w-5 shrink-0 transition-all duration-300 ease-out ${
                    isActive 
                      ? 'text-white scale-110 rotate-3' 
                      : 'text-blue-300 group-hover:text-white group-hover:scale-105 group-hover:rotate-1'
                  }`} />
                  <span className={`flex-1 transition-all duration-300 ${
                    isActive ? 'font-semibold' : 'font-medium'
                  }`}>
                    {link.name}
                  </span>
                  {isActive && (
                    <div className="w-1 h-6 bg-white rounded-full animate-slide-in shadow-sm" />
                  )}
                  <div className={`absolute inset-0 rounded-lg transition-all duration-300 ${
                    isActive 
                      ? 'bg-linear-to-r from-blue-500/20 to-transparent opacity-100' 
                      : 'bg-linear-to-r from-blue-400/10 to-transparent opacity-0 group-hover:opacity-100'
                  }`} />
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
      
      <div className="p-4 border-t border-blue-700">
        <button className="group flex items-center gap-3 px-3 py-2.5 w-full text-left rounded-lg font-medium text-blue-200 hover:bg-linear-to-r hover:from-red-600 hover:to-red-500 hover:text-white transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 hover:border hover:border-red-400">
          <LogOut className="h-5 w-5 text-blue-300 transition-all duration-300 group-hover:text-white group-hover:scale-110 group-hover:rotate-3" />
          <span className="transition-colors duration-300">Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
