import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { BookOpen, Calendar, FileText, Bell, Clock, CheckCircle, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function StudentDashboard() {
  // Mock data - in real app, this would come from API
  const enrolledCourses = [
    { id: 1, name: 'database system', code: 'CS101', instructor: 'Dr. Johnson', credits: 3, progress: 75, color: 'blue' },
    { id: 2, name: 'window server ', code: 'MATH201', instructor: 'Prof. Smith', credits: 4, progress: 60, color: 'indigo' },
    { id: 3, name: 'networking 101', code: 'PHY101', instructor: 'Dr. Brown', credits: 3, progress: 85, color: 'cyan' },
  ];

  const upcomingAssignments = [
    { id: 1, title: 'Algorithm Assignment', course: 'CS101', dueDate: '2024-01-15', priority: 'high', color: 'red' },
    { id: 2, title: 'Calculus Problem Set', course: 'MATH201', dueDate: '2024-01-18', priority: 'medium', color: 'orange' },
    { id: 3, title: 'Lab Report', course: 'PHY101', dueDate: '2024-01-20', priority: 'low', color: 'yellow' },
  ];

  const recentMessages = [
    { id: 1, sender: 'Dr. Johnson', subject: 'Assignment Extension', time: '2 hours ago', unread: true, color: 'purple' },
    { id: 2, sender: 'Prof. Smith', subject: 'Class Cancelled', time: '5 hours ago', unread: true, color: 'pink' },
    { id: 3, sender: 'Admin Office', subject: 'Registration Reminder', time: '1 day ago', unread: false, color: 'teal' },
    { id: 4, sender: 'Dr. Lee', subject: 'Office Hours', time: '3 hours ago', unread: true, color: 'blue' },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="group">
          <h1 className="text-2xl font-bold bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent transition-all duration-300 group-hover:from-blue-700 group-hover:to-indigo-700">
            Welcome back, !
          </h1>
          <p className="text-slate-600 mt-1 transition-colors duration-300 group-hover:text-slate-700">
            Here's your academic overview for today.
          </p>
        </div>
        <div className="flex gap-3">
          <Link to="/student/courses">
            <Button className="group/btn bg-linear-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 transition-all duration-300">
              View All Courses
              <Briefcase className="ml-2 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
            </Button>
          </Link>
          <Link to="/student/assignments">
            <Button variant="outline" className="group/btn border-blue-300 hover:bg-linear-to-r hover:from-blue-50 hover:to-blue-100 transition-all duration-300">
              Assignments
              <FileText className="ml-2 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="card-hover-lift group bg-linear-to-br from-white to-blue-50/50 hover:from-blue-50 hover:to-indigo-50 transition-all duration-300">
          <CardContent className="p-6 flex items-center gap-4">
            <div className={`p-3 bg-linear-to-r from-${enrolledCourses[0]?.color || 'blue'}-100 to-${enrolledCourses[0]?.color || 'blue'}-200 text-${enrolledCourses[0]?.color || 'blue'}-600 rounded-lg transition-all duration-300 group-hover:from-${enrolledCourses[0]?.color || 'blue'}-200 group-hover:to-${enrolledCourses[0]?.color || 'blue'}-300 group-hover:scale-110 group-hover:rotate-6`}>
              <BookOpen size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 transition-colors duration-300 group-hover:text-slate-600">Enrolled Courses</p>
              <h3 className="text-2xl font-bold bg-linear-to-r from-slate-900 to-blue-600 bg-clip-text text-transparent">{enrolledCourses.length}</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="card-hover-lift group bg-linear-to-br from-white to-amber-50/50 hover:from-amber-50 hover:to-orange-50 transition-all duration-300">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-linear-to-r from-amber-100 to-amber-200 text-amber-600 rounded-lg transition-all duration-300 group-hover:from-amber-200 group-hover:to-amber-300 group-hover:scale-110 group-hover:rotate-6">
              <FileText size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 transition-colors duration-300 group-hover:text-slate-600">Pending Assignments</p>
              <h3 className="text-2xl font-bold bg-linear-to-r from-slate-900 to-amber-600 bg-clip-text text-transparent">{upcomingAssignments.length}</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="card-hover-lift group bg-linear-to-br from-white to-green-50/50 hover:from-green-50 hover:to-emerald-50 transition-all duration-300">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-linear-to-r from-green-100 to-emerald-200 text-green-600 rounded-lg transition-all duration-300 group-hover:from-green-200 group-hover:to-emerald-300 group-hover:scale-110 group-hover:rotate-6">
              <CheckCircle size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 transition-colors duration-300 group-hover:text-slate-600">Completed</p>
              <h3 className="text-2xl font-bold bg-linear-to-r from-slate-900 to-green-600 bg-clip-text text-transparent">{12}</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="card-hover-lift group bg-linear-to-br from-white to-purple-50/50 hover:from-purple-50 hover:to-pink-50 transition-all duration-300">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-linear-to-r from-purple-100 to-pink-200 text-purple-600 rounded-lg transition-all duration-300 group-hover:from-purple-200 group-hover:to-pink-300 group-hover:scale-110 group-hover:rotate-6">
              <Bell size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 transition-colors duration-300 group-hover:text-slate-600">Unread Messages</p>
              <h3 className="text-2xl font-bold bg-linear-to-r from-slate-900 to-purple-600 bg-clip-text text-transparent">{recentMessages.filter(m => m.unread).length}</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Schedule */}
        <Card className="bg-linear-to-br from-blue-50 to-indigo-100 hover:from-blue-100 hover:to-indigo-200 transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar size={20} />
              Today's Schedule
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingAssignments.map((assignment) => (
                <div key={assignment.id} className={`p-3 rounded-lg border border-gray-200 transition-all duration-200 hover:bg-gray-50 hover:scale-[1.01]`}>
                  <div className={`text-sm font-medium text-gray-600 min-w-[80px]`}>
                    <span className={`inline-block w-2 h-2 rounded-full mr-2 bg-${assignment.color}-500`}></span>
                    {assignment.priority}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">{assignment.title}</div>
                    <div className="text-sm text-gray-500">{assignment.course} • {assignment.dueDate}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Assignments */}
        <Card className="bg-linear-to-br from-amber-50 to-orange-100 hover:from-amber-100 hover:to-orange-200 transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText size={20} />
              Upcoming Assignments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingAssignments.map((assignment) => (
                <div key={assignment.id} className="p-3 rounded-lg border border-gray-200 transition-all duration-200 hover:bg-gray-50 hover:scale-[1.01]">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{assignment.title}</div>
                      <div className="text-sm text-gray-500">{assignment.course}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <Clock size={14} className="text-gray-400" />
                        <span className="text-sm text-gray-600">{assignment.dueDate}</span>
                      </div>
                    </div>
                    <Badge 
                      variant={assignment.priority === 'high' ? 'danger' : assignment.priority === 'medium' ? 'warning' : 'secondary'}
                      size="sm"
                      className="transition-all duration-200 hover:scale-105"
                    >
                      {assignment.priority}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Messages */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell size={20} />
              Recent Messages
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentMessages.map((message) => (
                <div key={message.id} className="p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${message.unread ? 'bg-primary-600' : 'bg-transparent'}`} />
                        <div className="font-medium text-gray-900">{message.sender}</div>
                      </div>
                      <div className="text-sm text-gray-600 mt-1">{message.subject}</div>
                      <div className="text-xs text-gray-400 mt-1">{message.time}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Enrolled Courses */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen size={20} />
            Enrolled Courses
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {enrolledCourses.map((course) => (
              <div key={course.id} className="flex items-center justify-between p-4 rounded-lg border border-gray-200">
                <div className="flex-1">
                  <div className="font-medium text-gray-900">{course.name}</div>
                  <div className="text-sm text-gray-600">{course.code} • {course.instructor} • {course.credits} credits</div>
                  <div className="mt-2">
                    <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
                      <span>Progress</span>
                      <span>{course.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary-600 h-2 rounded-full transition-all duration-300" 
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
                <div className="ml-4">
                  <Button variant="outline" size="sm">View Details</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
