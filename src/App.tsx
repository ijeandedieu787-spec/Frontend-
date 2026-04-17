import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import DashboardLayout from './components/layout/DashboardLayout';
import RoleRedirect from './components/RoleRedirect';
import Landing from './pages/landing/Landing';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
 
// Campus Management Pages
import StudentDashboard from './pages/dashboards/StudentDashboard';
import AdminDashboard from './pages/dashboards/AdminDashboard';
import FacultyDashboard from './pages/dashboards/FacultyDashboard';
import CompanyDashboard from './pages/dashboards/CompanyDashboard';
import SchoolDashboard from './pages/dashboards/SchoolDashboard';
// Feature Pages
import StudentCourses from './pages/courses/StudentCourses';
import StudentAssignments from './pages/assignments/StudentAssignments';
import StudentSchedule from './pages/schedule/StudentSchedule';
import Messages from './pages/messaging/Messages';
import InternshipListings from './pages/internships/InternshipListings';

// Common Pages
import Profile from './pages/profile/Profile';
import Settings from './pages/settings/Settings';
import Notifications from './pages/messaging/Notifications';

export default function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        {/* Public Routes with Main Navbar & Footer */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/internships" element={<InternshipListings />} />
        </Route>

        {/* Student Routes */}
        <Route element={<DashboardLayout role="student" />}>
          <Route path="/student" element={<RoleRedirect to="/student/dashboard" />} />
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          <Route path="/student/courses" element={<StudentCourses />} />
          <Route path="/student/assignments" element={<StudentAssignments />} />
          <Route path="/student/schedule" element={<StudentSchedule />} />
          <Route path="/student/profile" element={<Profile />} />
          <Route path="/student/messages" element={<Messages />} />
          <Route path="/student/settings" element={<Settings />} />
          <Route path="/student/notifications" element={<Notifications />} />
        </Route>

        {/* Admin Routes */}
        <Route element={<DashboardLayout role="admin" />}>
          <Route path="/admin" element={<RoleRedirect to="/admin/dashboard" />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<AdminDashboard />} />
          <Route path="/admin/courses" element={<AdminDashboard />} />
          <Route path="/admin/assignments" element={<AdminDashboard />} />
           <Route path="/admin/company" element={<CompanyDashboard />} />
        </Route>

        {/* Faculty Routes */}
        <Route element={<DashboardLayout role="faculty" />}>
          <Route path="/faculty" element={<RoleRedirect to="/faculty/dashboard" />} />
          <Route path="/faculty/dashboard" element={<FacultyDashboard />} />
          <Route path="/faculty/courses" element={<FacultyDashboard />} />
          <Route path="/faculty/assignments" element={<FacultyDashboard />} />
          <Route path="/faculty/students" element={<FacultyDashboard />} />
        </Route>

        {/* Company Routes */}
        <Route element={<DashboardLayout role="company" />}>
          <Route path="/company" element={<RoleRedirect to="/company/dashboard" />} />
          <Route path="/company/dashboard" element={<CompanyDashboard />} />
          <Route path="/company/internships" element={<CompanyDashboard />} />
          <Route path="/company/applicants" element={<CompanyDashboard />} />
          <Route path="/company/profile" element={<Profile />} />
          <Route path="/company/settings" element={<Settings />} />
          <Route path="/company/messages" element={<Messages />} />
          <Route path="/company/notifications" element={<Notifications />} />
        </Route>

        {/* School Routes */}
        <Route element={<DashboardLayout role="school" />}>
          <Route path="/school" element={<RoleRedirect to="/school/dashboard" />} />
          <Route path="/school/dashboard" element={<SchoolDashboard />} />
          <Route path="/school/internships" element={<SchoolDashboard />} />
          <Route path="/school/attendance" element={<SchoolDashboard />} />
          <Route path="/school/companies" element={<SchoolDashboard />} />
          <Route path="/school/reports" element={<SchoolDashboard />} />
          <Route path="/school/profile" element={<Profile />} />
          <Route path="/school/settings" element={<Settings />} />
          <Route path="/school/messages" element={<Messages />} />
          <Route path="/school/notifications" element={<Notifications />} />
        </Route>

        {/* Common Routes for All Roles */}
        <Route path="/:role/profile" element={<Profile />} />
        <Route path="/:role/settings" element={<Settings />} />
        <Route path="/:role/notifications" element={<Notifications />} />
        <Route path="/:role/messages" element={<Messages />} />
      </Routes>
    </Router>
  );
}
