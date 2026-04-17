import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import ChatWidget from '../chat/ChatWidget';

interface DashboardLayoutProps {
  role?: 'admin' | 'student' | 'faculty' | 'company' | 'school';
}

export default function DashboardLayout({ role = 'student' }: DashboardLayoutProps) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role={role} />
      <main className="flex-1 overflow-x-hidden overflow-y-auto bg-white">
        <Outlet />
      </main>
      <ChatWidget role={role} />
    </div>
  );
}
