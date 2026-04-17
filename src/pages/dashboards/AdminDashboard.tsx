import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Users, BookOpen, FileText, Calendar, TrendingUp, AlertCircle, CheckCircle, Clock, Briefcase, Building, UserCheck, UserX, MapPin, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  // Mock data - in real app, this would come from API
  const systemStats = {
    totalUsers: 1247,
    totalCourses: 45,
    totalAssignments: 234,
    activeStudents: 892,
    activeFaculty: 56,
    pendingApprovals: 12,
    systemHealth: 'Good',
    serverUptime: '99.9%',
    activeInternships: 45,
    totalCompanies: 28,
    internshipAttendanceRate: '94.2%'
  };

  const recentActivity = [
    { id: 1, action: 'New user registration', user: 'John Doe', time: '5 minutes ago', type: 'user' },
    { id: 2, action: 'Course created', user: 'Dr. Smith', time: '1 hour ago', type: 'course' },
    { id: 3, action: 'Assignment submitted', user: 'Jane Smith', time: '2 hours ago', type: 'assignment' },
    { id: 4, action: 'System backup completed', user: 'System', time: '3 hours ago', type: 'system' },
    { id: 5, action: 'New faculty approval', user: 'Prof. Johnson', time: '5 hours ago', type: 'approval' },
  ];

  interface Approval {
    id: number;
    name: string;
    type: string;
    department: string;
    requestDate: string;
  }

  const pendingApprovals: Approval[] = [
    { id: 1, name: 'Dr. Sarah Wilson', type: 'Faculty', department: 'Computer Science', requestDate: '2024-01-10' },
    { id: 2, name: 'Prof. Michael Brown', type: 'Faculty', department: 'Mathematics', requestDate: '2024-01-09' },
    { id: 3, name: 'CS501 - Advanced Algorithms', type: 'Course', department: 'Computer Science', requestDate: '2024-01-08' },
  ];

  interface Alert {
    id: number;
    type: string;
    message: string;
    time: string;
  }

  const systemAlerts: Alert[] = [
    { id: 1, type: 'warning', message: 'Server memory usage at 85%', time: '10 minutes ago' },
    { id: 2, type: 'info', message: 'Scheduled maintenance in 2 days', time: '1 hour ago' },
    { id: 3, type: 'success', message: 'Database backup completed successfully', time: '3 hours ago' },
  ];

  // Internship tracking data
  interface StudentInternship {
    id: number;
    studentName: string;
    studentId: string;
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    status: 'active' | 'completed' | 'suspended';
    attendanceRate: number;
    totalDays: number;
    presentDays: number;
    absentDays: number;
    supervisor: string;
    department: string;
    contactInfo: {
      email: string;
      phone: string;
      address: string;
    };
  }

  const studentInternships: StudentInternship[] = [
    {
      id: 1,
      studentName: 'Alice Johnson',
      studentId: 'ST2024001',
      company: 'TechCorp Solutions',
      position: 'Software Developer Intern',
      startDate: '2024-01-15',
      endDate: '2024-06-15',
      status: 'active',
      attendanceRate: 96.5,
      totalDays: 85,
      presentDays: 82,
      absentDays: 3,
      supervisor: 'John Smith',
      department: 'Computer Science',
      contactInfo: {
        email: 'alice.johnson@student.edu',
        phone: '+1-234-567-8901',
        address: '123 Campus Drive, Student Housing'
      }
    },
    {
      id: 2,
      studentName: 'Bob Wilson',
      studentId: 'ST2024002',
      company: 'DataTech Analytics',
      position: 'Data Analyst Intern',
      startDate: '2024-02-01',
      endDate: '2024-07-01',
      status: 'active',
      attendanceRate: 92.8,
      totalDays: 70,
      presentDays: 65,
      absentDays: 5,
      supervisor: 'Sarah Davis',
      department: 'Data Science',
      contactInfo: {
        email: 'bob.wilson@student.edu',
        phone: '+1-234-567-8902',
        address: '124 Campus Drive, Student Housing'
      }
    },
    {
      id: 3,
      studentName: 'Carol Martinez',
      studentId: 'ST2024003',
      company: 'Marketing Pro',
      position: 'Marketing Intern',
      startDate: '2024-01-20',
      endDate: '2024-04-20',
      status: 'completed',
      attendanceRate: 98.1,
      totalDays: 90,
      presentDays: 88,
      absentDays: 2,
      supervisor: 'Mike Johnson',
      department: 'Marketing',
      contactInfo: {
        email: 'carol.martinez@student.edu',
        phone: '+1-234-567-8903',
        address: '125 Campus Drive, Student Housing'
      }
    }
  ];

  interface DailyAttendance {
    id: number;
    date: string;
    studentId: string;
    studentName: string;
    company: string;
    status: 'present' | 'absent' | 'late' | 'excused';
    checkInTime?: string;
    checkOutTime?: string;
    notes?: string;
  }

  const todayAttendance: DailyAttendance[] = [
    { id: 1, date: '2024-04-09', studentId: 'ST2024001', studentName: 'Alice Johnson', company: 'TechCorp Solutions', status: 'present', checkInTime: '09:00', checkOutTime: '17:30' },
    { id: 2, date: '2024-04-09', studentId: 'ST2024002', studentName: 'Bob Wilson', company: 'DataTech Analytics', status: 'late', checkInTime: '09:25', checkOutTime: '17:45', notes: 'Traffic delay' },
    { id: 3, date: '2024-04-09', studentId: 'ST2024004', studentName: 'David Lee', company: 'InnovateTech', status: 'absent', notes: 'Sick leave' },
    { id: 4, date: '2024-04-09', studentId: 'ST2024005', studentName: 'Emma Davis', company: 'CloudSystems', status: 'present', checkInTime: '08:45', checkOutTime: '17:15' },
  ];

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'warning': return <AlertCircle className="h-4 w-4 text-amber-500" />;
      case 'success': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'info': return <Clock className="h-4 w-4 text-blue-500" />;
      default: return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'user': return <Users className="h-4 w-4 text-blue-500" />;
      case 'course': return <BookOpen className="h-4 w-4 text-green-500" />;
      case 'assignment': return <FileText className="h-4 w-4 text-amber-500" />;
      case 'system': return <TrendingUp className="h-4 w-4 text-purple-500" />;
      case 'approval': return <CheckCircle className="h-4 w-4 text-primary-500" />;
      default: return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getAttendanceIcon = (status: string) => {
    switch (status) {
      case 'present': return <UserCheck className="h-4 w-4 text-green-500" />;
      case 'absent': return <UserX className="h-4 w-4 text-red-500" />;
      case 'late': return <Clock className="h-4 w-4 text-amber-500" />;
      case 'excused': return <AlertCircle className="h-4 w-4 text-blue-500" />;
      default: return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getAttendanceBadge = (status: string) => {
    switch (status) {
      case 'present': return <Badge variant="success" size="sm">Present</Badge>;
      case 'absent': return <Badge variant="danger" size="sm">Absent</Badge>;
      case 'late': return <Badge variant="warning" size="sm">Late</Badge>;
      case 'excused': return <Badge variant="secondary" size="sm">Excused</Badge>;
      default: return <Badge variant="secondary" size="sm">{status}</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active': return <Badge variant="success" size="sm">Active</Badge>;
      case 'completed': return <Badge variant="secondary" size="sm">Completed</Badge>;
      case 'suspended': return <Badge variant="danger" size="sm">Suspended</Badge>;
      default: return <Badge variant="secondary" size="sm">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Admin Dashboard</h1>
          <p className="text-gray-600">System overview and management</p>
        </div>
        <div className="flex gap-3">
          <Link to="/admin/users">
            <Button className="bg-linear-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 transition-all duration-300">Manage Users</Button>
          </Link>
          <Link to="/admin/courses">
            <Button variant="outline" className="border-blue-300 hover:bg-linear-to-r hover:from-blue-50 hover:to-blue-100 transition-all duration-300">Course Management</Button>
          </Link>
          <Link to="/admin/internships">
            <Button variant="outline" className="border-green-300 hover:bg-linear-to-r hover:from-green-50 hover:to-green-100 transition-all duration-300">Internship Tracking</Button>
          </Link>
          <Link to="/admin/attendance">
            <Button variant="outline" className="border-amber-300 hover:bg-linear-to-r hover:from-amber-50 hover:to-amber-100 transition-all duration-300">Attendance Monitor</Button>
          </Link>
        </div>
      </div>

      {/* System Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <Card className="bg-linear-to-r from-white to-blue-50/50 hover:from-blue-50 hover:to-indigo-50 transition-all duration-300">
          <CardContent className="p-4 text-center">
            <div className="p-2 bg-linear-to-r from-blue-100 to-indigo-200 text-blue-600 rounded-lg w-fit mx-auto mb-2">
              <Users size={20} />
            </div>
            <p className="text-sm font-medium text-slate-500">Total Users</p>
            <h3 className="text-2xl font-bold bg-linear-to-r from-slate-900 to-blue-600 bg-clip-text text-transparent">{systemStats.totalUsers}</h3>
          </CardContent>
        </Card>
        <Card className="bg-linear-to-br from-white to-green-50/50 hover:from-green-50 hover:to-emerald-50 transition-all duration-300">
          <CardContent className="p-4 text-center">
            <div className="p-2 bg-linear-to-r from-green-100 to-emerald-200 text-green-600 rounded-lg w-fit mx-auto mb-2">
              <BookOpen size={20} />
            </div>
            <p className="text-sm font-medium text-slate-500">Courses</p>
            <h3 className="text-2xl font-bold bg-linear-to-r from-slate-900 to-green-600 bg-clip-text text-transparent">{systemStats.totalCourses}</h3>
          </CardContent>
        </Card>
        <Card className="bg-linear-to-br from-white to-purple-50/50 hover:from-purple-50 hover:to-pink-50 transition-all duration-300">
          <CardContent className="p-4 text-center">
            <div className="p-2 bg-linear-to-r from-purple-100 to-pink-200 text-purple-600 rounded-lg w-fit mx-auto mb-2">
              <Users size={20} />
            </div>
            <p className="text-sm font-medium text-slate-500">Students</p>
            <h3 className="text-2xl font-bold bg-linear-to-r from-slate-900 to-purple-600 bg-clip-text text-transparent">{systemStats.activeStudents}</h3>
          </CardContent>
        </Card>
        <Card className="bg-linear-to-br from-white to-indigo-50/50 hover:from-indigo-50 hover:to-blue-50 transition-all duration-300">
          <CardContent className="p-4 text-center">
            <div className="p-2 bg-linear-to-r from-indigo-100 to-blue-200 text-indigo-600 rounded-lg w-fit mx-auto mb-2">
              <Users size={20} />
            </div>
            <p className="text-sm font-medium text-slate-500">Faculty</p>
            <h3 className="text-2xl font-bold bg-linear-to-r from-slate-900 to-indigo-600 bg-clip-text text-transparent">{systemStats.activeFaculty}</h3>
          </CardContent>
        </Card>
      </div>

      {/* Internship Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-linear-to-br from-white to-emerald-50/50 hover:from-emerald-50 hover:to-green-50 transition-all duration-300">
          <CardContent className="p-4 text-center">
            <div className="p-2 bg-linear-to-r from-emerald-100 to-green-200 text-emerald-600 rounded-lg w-fit mx-auto mb-2">
              <Briefcase size={20} />
            </div>
            <p className="text-sm font-medium text-slate-500">Active Internships</p>
            <h3 className="text-2xl font-bold bg-linear-to-r from-slate-900 to-emerald-600 bg-clip-text text-transparent">{systemStats.activeInternships}</h3>
          </CardContent>
        </Card>
        <Card className="bg-linear-to-br from-white to-blue-50/50 hover:from-blue-50 hover:to-indigo-50 transition-all duration-300">
          <CardContent className="p-4 text-center">
            <div className="p-2 bg-linear-to-r from-blue-100 to-indigo-200 text-blue-600 rounded-lg w-fit mx-auto mb-2">
              <Building size={20} />
            </div>
            <p className="text-sm font-medium text-slate-500">Partner Companies</p>
            <h3 className="text-2xl font-bold bg-linear-to-r from-slate-900 to-blue-600 bg-clip-text text-transparent">{systemStats.totalCompanies}</h3>
          </CardContent>
        </Card>
        <Card className="bg-linear-to-br from-white to-green-50/50 hover:from-green-50 hover:to-emerald-50 transition-all duration-300">
          <CardContent className="p-4 text-center">
            <div className="p-2 bg-linear-to-r from-green-100 to-emerald-200 text-green-600 rounded-lg w-fit mx-auto mb-2">
              <UserCheck size={20} />
            </div>
            <p className="text-sm font-medium text-slate-500">Attendance Rate</p>
            <h3 className="text-2xl font-bold bg-linear-to-r from-slate-900 to-green-600 bg-clip-text text-transparent">{systemStats.internshipAttendanceRate}</h3>
          </CardContent>
        </Card>
        <Card className="bg-linear-to-br from-white to-red-50/50 hover:from-red-50 hover:to-orange-50 transition-all duration-300">
          <CardContent className="p-4 text-center">
            <div className="p-2 bg-linear-to-r from-red-100 to-orange-200 text-red-600 rounded-lg w-fit mx-auto mb-2">
              <AlertCircle size={20} />
            </div>
            <p className="text-sm font-medium text-slate-500">Pending</p>
            <h3 className="text-2xl font-bold bg-linear-to-r from-slate-900 to-red-600 bg-clip-text text-transparent">{systemStats.pendingApprovals}</h3>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Attendance */}
        <Card className="bg-linear-to-br from-amber-50 to-orange-100 hover:from-amber-100 hover:to-orange-200 transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar size={20} />
              Today's Attendance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {todayAttendance.map((attendance) => (
                <div key={attendance.id} className="p-3 rounded-lg border border-gray-200">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="mt-1">
                          {getAttendanceIcon(attendance.status)}
                        </div>
                        <div className="font-medium text-gray-900">{attendance.studentName}</div>
                        {getAttendanceBadge(attendance.status)}
                      </div>
                      <div className="text-sm text-gray-600">{attendance.company}</div>
                      <div className="text-xs text-gray-400 mt-1">
                        {attendance.checkInTime && `Check-in: ${attendance.checkInTime}`}
                        {attendance.checkOutTime && ` · Check-out: ${attendance.checkOutTime}`}
                      </div>
                      {attendance.notes && (
                        <div className="text-xs text-amber-600 mt-1">Note: {attendance.notes}</div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Student Internships */}
        <Card className="bg-linear-to-br from-emerald-50 to-green-100 hover:from-emerald-100 hover:to-green-200 transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Briefcase size={20} />
              Active Student Internships
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {studentInternships.filter(intern => intern.status === 'active').map((internship) => (
                <div key={internship.id} className="p-3 rounded-lg border border-gray-200">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="font-medium text-gray-900">{internship.studentName}</div>
                        {getStatusBadge(internship.status)}
                      </div>
                      <div className="text-sm text-gray-600">{internship.position} at {internship.company}</div>
                      <div className="text-xs text-gray-400 mt-1">
                        {internship.startDate} - {internship.endDate} · {internship.department}
                      </div>
                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                          <UserCheck className="h-3 w-3 text-green-500" />
                          Attendance: {internship.attendanceRate}%
                        </div>
                        <div>
                          {internship.presentDays}/{internship.totalDays} days
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button size="sm" variant="outline">View Details</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Internship Tracking */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Briefcase size={20} />
            Comprehensive Internship Tracking
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {studentInternships.map((internship) => (
              <div key={internship.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-gray-900">{internship.studentName}</h3>
                      <span className="text-sm text-gray-500">ID: {internship.studentId}</span>
                      {getStatusBadge(internship.status)}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600"><strong>Position:</strong> {internship.position}</p>
                        <p className="text-gray-600"><strong>Company:</strong> {internship.company}</p>
                        <p className="text-gray-600"><strong>Department:</strong> {internship.department}</p>
                        <p className="text-gray-600"><strong>Supervisor:</strong> {internship.supervisor}</p>
                      </div>
                      <div>
                        <p className="text-gray-600"><strong>Duration:</strong> {internship.startDate} to {internship.endDate}</p>
                        <p className="text-gray-600"><strong>Total Days:</strong> {internship.totalDays}</p>
                        <p className="text-gray-600"><strong>Present:</strong> {internship.presentDays} days</p>
                        <p className="text-gray-600"><strong>Absent:</strong> {internship.absentDays} days</p>
                      </div>
                    </div>
                  </div>
                  <div className="ml-4">
                    <div className="text-center mb-2">
                      <div className="text-2xl font-bold text-green-600">{internship.attendanceRate}%</div>
                      <div className="text-xs text-gray-500">Attendance Rate</div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full transition-all duration-300" 
                        style={{ width: `${internship.attendanceRate}%` }}
                      />
                    </div>
                  </div>
                </div>
                
                {/* Contact Information */}
                <div className="border-t pt-3 mt-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-600">{internship.contactInfo.email}</span>
                    <Phone className="h-4 w-4 text-gray-400 ml-4" />
                    <span className="text-sm text-gray-600">{internship.contactInfo.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-600">{internship.contactInfo.address}</span>
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-2 mt-4">
                  <Button size="sm" variant="outline">View Attendance History</Button>
                  <Button size="sm" variant="outline">Contact Student</Button>
                  <Button size="sm" variant="outline">Contact Company</Button>
                  {internship.status === 'active' && (
                    <Button size="sm" variant="outline">Update Status</Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* System Health */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp size={20} />
            System Health
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{systemStats.serverUptime}</div>
              <div className="text-sm text-gray-600">Server Uptime</div>
            </div>
            <div className="text-center">
              <Badge variant="success" size="lg">{systemStats.systemHealth}</Badge>
              <div className="text-sm text-gray-600 mt-1">System Status</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">2.3s</div>
              <div className="text-sm text-gray-600">Avg Response Time</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-amber-600">67%</div>
              <div className="text-sm text-gray-600">Storage Used</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
