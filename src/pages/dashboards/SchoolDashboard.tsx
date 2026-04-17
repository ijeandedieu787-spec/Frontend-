import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Users, Calendar, AlertCircle, Clock, Briefcase, Building, UserCheck, UserX, MapPin, Phone, Mail, GraduationCap, Award, Target } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SchoolDashboard() {
  // Mock data - in real app, this would come from API
  const schoolStats = {
    totalStudents: 892,
    totalInternships: 45,
    activeInternships: 38,
    partnerCompanies: 28,
    averageAttendanceRate: '94.2%',
    completionRate: '91.5%',
    pendingEvaluations: 12,
    upcomingDeadlines: 8
  };

  // Internship tracking data
  interface StudentInternship {
    id: number;
    studentName: string;
    studentId: string;
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    status: 'active' | 'completed' | 'suspended' | 'pending';
    attendanceRate: number;
    totalDays: number;
    presentDays: number;
    absentDays: number;
    performanceScore?: number;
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
      performanceScore: 4.2,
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
      performanceScore: 3.8,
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
      performanceScore: 4.5,
      supervisor: 'Mike Johnson',
      department: 'Marketing',
      contactInfo: {
        email: 'carol.martinez@student.edu',
        phone: '+1-234-567-8903',
        address: '125 Campus Drive, Student Housing'
      }
    },
    {
      id: 4,
      studentName: 'David Lee',
      studentId: 'ST2024004',
      company: 'InnovateTech',
      position: 'UI/UX Designer Intern',
      startDate: '2024-03-01',
      endDate: '2024-08-01',
      status: 'active',
      attendanceRate: 89.2,
      totalDays: 45,
      presentDays: 40,
      absentDays: 5,
      supervisor: 'Lisa Chen',
      department: 'Design',
      contactInfo: {
        email: 'david.lee@student.edu',
        phone: '+1-234-567-8904',
        address: '126 Campus Drive, Student Housing'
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
    { id: 5, date: '2024-04-09', studentId: 'ST2024006', studentName: 'Frank Miller', company: 'DataTech Analytics', status: 'excused', notes: 'Medical appointment' },
  ];

  interface CompanyPartner {
    id: number;
    name: string;
    industry: string;
    activeInterns: number;
    totalInterns: number;
    rating: number;
    contactPerson: string;
    email: string;
    phone: string;
    partnershipStatus: 'active' | 'pending' | 'suspended';
  }

  const companyPartners: CompanyPartner[] = [
    {
      id: 1,
      name: 'TechCorp Solutions',
      industry: 'Technology',
      activeInterns: 12,
      totalInterns: 25,
      rating: 4.5,
      contactPerson: 'John Smith',
      email: 'john@techcorp.com',
      phone: '+1-234-567-1001',
      partnershipStatus: 'active'
    },
    {
      id: 2,
      name: 'DataTech Analytics',
      industry: 'Data Science',
      activeInterns: 8,
      totalInterns: 15,
      rating: 4.2,
      contactPerson: 'Sarah Davis',
      email: 'sarah@datatech.com',
      phone: '+1-234-567-1002',
      partnershipStatus: 'active'
    },
    {
      id: 3,
      name: 'Marketing Pro',
      industry: 'Marketing',
      activeInterns: 5,
      totalInterns: 10,
      rating: 4.0,
      contactPerson: 'Mike Johnson',
      email: 'mike@marketingpro.com',
      phone: '+1-234-567-1003',
      partnershipStatus: 'active'
    }
  ];

  // Helper functions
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
      case 'pending': return <Badge variant="warning" size="sm">Pending</Badge>;
      default: return <Badge variant="secondary" size="sm">{status}</Badge>;
    }
  };

  const getPartnershipBadge = (status: string) => {
    switch (status) {
      case 'active': return <Badge variant="success" size="sm">Active</Badge>;
      case 'pending': return <Badge variant="warning" size="sm">Pending</Badge>;
      case 'suspended': return <Badge variant="danger" size="sm">Suspended</Badge>;
      default: return <Badge variant="secondary" size="sm">{status}</Badge>;
    }
  };

  const getPerformanceColor = (score: number) => {
    if (score >= 4.0) return 'text-green-600';
    if (score >= 3.0) return 'text-amber-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">School Dashboard</h1>
          <p className="text-gray-600">Internship program management and student tracking</p>
        </div>
        <div className="flex gap-3">
          <Link to="/school/internships">
            <Button className="bg-linear-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 transition-all duration-300">Manage Internships</Button>
          </Link>
          <Link to="/school/attendance">
            <Button variant="outline" className="border-green-300 hover:bg-linear-to-r hover:from-green-50 hover:to-green-100 transition-all duration-300">Attendance Tracking</Button>
          </Link>
          <Link to="/school/companies">
            <Button variant="outline" className="border-purple-300 hover:bg-linear-to-r hover:from-purple-50 hover:to-purple-100 transition-all duration-300">Company Partners</Button>
          </Link>
          <Link to="/school/reports">
            <Button variant="outline" className="border-amber-300 hover:bg-linear-to-r hover:from-amber-50 hover:to-amber-100 transition-all duration-300">Reports</Button>
          </Link>
        </div>
      </div>

      {/* School Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-linear-to-br from-white to-blue-50/50 hover:from-blue-50 hover:to-indigo-50 transition-all duration-300">
          <CardContent className="p-4 text-center">
            <div className="p-2 bg-linear-to-r from-blue-100 to-indigo-200 text-blue-600 rounded-lg w-fit mx-auto mb-2">
              <Users size={20} />
            </div>
            <p className="text-sm font-medium text-slate-500">Total Students</p>
            <h3 className="text-2xl font-bold bg-linear-to-r from-slate-900 to-blue-600 bg-clip-text text-transparent">{schoolStats.totalStudents}</h3>
          </CardContent>
        </Card>
        <Card className="bg-linear-to-br from-white to-emerald-50/50 hover:from-emerald-50 hover:to-green-50 transition-all duration-300">
          <CardContent className="p-4 text-center">
            <div className="p-2 bg-linear-to-r from-emerald-100 to-green-200 text-emerald-600 rounded-lg w-fit mx-auto mb-2">
              <Briefcase size={20} />
            </div>
            <p className="text-sm font-medium text-slate-500">Active Internships</p>
            <h3 className="text-2xl font-bold bg-linear-to-r from-slate-900 to-emerald-600 bg-clip-text text-transparent">{schoolStats.activeInternships}</h3>
          </CardContent>
        </Card>
        <Card className="bg-linear-to-br from-white to-purple-50/50 hover:from-purple-50 hover:to-pink-50 transition-all duration-300">
          <CardContent className="p-4 text-center">
            <div className="p-2 bg-linear-to-r from-purple-100 to-pink-200 text-purple-600 rounded-lg w-fit mx-auto mb-2">
              <Building size={20} />
            </div>
            <p className="text-sm font-medium text-slate-500">Partner Companies</p>
            <h3 className="text-2xl font-bold bg-linear-to-r from-slate-900 to-purple-600 bg-clip-text text-transparent">{schoolStats.partnerCompanies}</h3>
          </CardContent>
        </Card>
        <Card className="bg-linear-to-br from-white to-green-50/50 hover:from-green-50 hover:to-emerald-50 transition-all duration-300">
          <CardContent className="p-4 text-center">
            <div className="p-2 bg-linear-to-r from-green-100 to-emerald-200 text-green-600 rounded-lg w-fit mx-auto mb-2">
              <UserCheck size={20} />
            </div>
            <p className="text-sm font-medium text-slate-500">Attendance Rate</p>
            <h3 className="text-2xl font-bold bg-linear-to-r from-slate-900 to-green-600 bg-clip-text text-transparent">{schoolStats.averageAttendanceRate}</h3>
          </CardContent>
        </Card>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-linear-to-br from-white to-amber-50/50 hover:from-amber-50 hover:to-orange-50 transition-all duration-300">
          <CardContent className="p-4 text-center">
            <div className="p-2 bg-linear-to-r from-amber-100 to-amber-200 text-amber-600 rounded-lg w-fit mx-auto mb-2">
              <Award size={20} />
            </div>
            <p className="text-sm font-medium text-slate-500">Completion Rate</p>
            <h3 className="text-2xl font-bold bg-linear-to-r from-slate-900 to-amber-600 bg-clip-text text-transparent">{schoolStats.completionRate}</h3>
          </CardContent>
        </Card>
        <Card className="bg-linear-to-br from-white to-red-50/50 hover:from-red-50 hover:to-orange-50 transition-all duration-300">
          <CardContent className="p-4 text-center">
            <div className="p-2 bg-linear-to-r from-red-100 to-orange-200 text-red-600 rounded-lg w-fit mx-auto mb-2">
              <AlertCircle size={20} />
            </div>
            <p className="text-sm font-medium text-slate-500">Pending Evaluations</p>
            <h3 className="text-2xl font-bold bg-linear-to-r from-slate-900 to-red-600 bg-clip-text text-transparent">{schoolStats.pendingEvaluations}</h3>
          </CardContent>
        </Card>
        <Card className="bg-linear-to-br from-white to-indigo-50/50 hover:from-indigo-50 hover:to-blue-50 transition-all duration-300">
          <CardContent className="p-4 text-center">
            <div className="p-2 bg-linear-to-r from-indigo-100 to-blue-200 text-indigo-600 rounded-lg w-fit mx-auto mb-2">
              <Target size={20} />
            </div>
            <p className="text-sm font-medium text-slate-500">Upcoming Deadlines</p>
            <h3 className="text-2xl font-bold bg-linear-to-r from-slate-900 to-indigo-600 bg-clip-text text-transparent">{schoolStats.upcomingDeadlines}</h3>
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

        {/* Company Partners Overview */}
        <Card className="bg-linear-to-br from-purple-50 to-indigo-100 hover:from-purple-100 hover:to-indigo-200 transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building size={20} />
              Company Partners
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {companyPartners.map((company) => (
                <div key={company.id} className="p-3 rounded-lg border border-gray-200">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="font-medium text-gray-900">{company.name}</div>
                        {getPartnershipBadge(company.partnershipStatus)}
                      </div>
                      <div className="text-sm text-gray-600">{company.industry}</div>
                      <div className="text-xs text-gray-400 mt-1">
                        {company.activeInterns} active interns · {company.totalInterns} total interns
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <div
                              key={i}
                              className={`w-3 h-3 rounded-full ${
                                i < Math.floor(company.rating) ? 'bg-amber-400' : 'bg-gray-300'
                              }`}
                            />
                          ))}
                          <span className="text-xs text-gray-500 ml-1">{company.rating}</span>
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

      {/* Detailed Student Internship Tracking */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GraduationCap size={20} />
            Student Internship Tracking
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
                    {internship.performanceScore && (
                      <div className="mt-2">
                        <p className="text-gray-600"><strong>Performance Score:</strong> 
                          <span className={`ml-1 font-semibold ${getPerformanceColor(internship.performanceScore)}`}>
                            {internship.performanceScore}/5.0
                          </span>
                        </p>
                      </div>
                    )}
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
                  <Button size="sm" variant="outline">Performance Report</Button>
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
    </div>
  );
}
