import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { BookOpen, Users, FileText, Calendar, Clock, CheckCircle, AlertCircle, TrendingUp, MessageSquare, Send, X } from 'lucide-react';
import { Link } from 'react-router-dom';

function FacultyDashboard() {
  // Mock data - in real app, this would come from API
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [newMessage, setNewMessage] = useState({
    recipient: '',
    subject: '',
    content: ''
  });

  const facultyStats = {
    totalCourses: 4,
    totalStudents: 156,
    pendingAssignments: 23,
    gradedAssignments: 89,
    officeHoursToday: 3,
    avgGrade: 85.2
  };

  const handleSendMessage = () => {
    if (newMessage.recipient && newMessage.subject && newMessage.content) {
      console.log('Sending message:', newMessage);
      // Here you would integrate with messageService
      setNewMessage({ recipient: '', subject: '', content: '' });
      setShowMessageModal(false);
    }
  };

  const myCourses = [
    { id: 1, name: 'Computer Science 101', code: 'CS101', students: 45, progress: 75, nextClass: 'Today, 2:00 PM' },
    { id: 2, name: 'Data Structures', code: 'CS201', students: 38, progress: 60, nextClass: 'Tomorrow, 10:00 AM' },
    { id: 3, name: 'Algorithm Analysis', code: 'CS301', students: 32, progress: 85, nextClass: 'Friday, 1:00 PM' },
    { id: 4, name: 'Machine Learning', code: 'CS401', students: 41, progress: 45, nextClass: 'Monday, 11:00 AM' },
  ];

  const gradingQueue = [
    { id: 1, assignment: 'Midterm Exam', course: 'CS101', submissions: 45, dueDate: '2024-01-15', priority: 'high' },
    { id: 2, assignment: 'Lab Report 3', course: 'CS201', submissions: 38, dueDate: '2024-01-18', priority: 'medium' },
    { id: 3, assignment: 'Project Proposal', course: 'CS301', submissions: 32, dueDate: '2024-01-20', priority: 'low' },
  ];

  const todaySchedule = [
    { id: 1, time: '09:00 AM', course: 'CS101', type: 'Lecture', room: 'Room 201', duration: '90 min' },
    { id: 2, time: '11:00 AM', course: 'Office Hours', type: 'Office Hours', room: 'Office 305', duration: '2 hours' },
    { id: 3, time: '02:00 PM', course: 'CS201', type: 'Tutorial', room: 'Room 105', duration: '60 min' },
  ];

  const recentStudentActivity = [
    { id: 1, student: 'Alice Johnson', action: 'Submitted assignment', course: 'CS101', time: '10 minutes ago' },
    { id: 2, student: 'Bob Smith', action: 'Asked question', course: 'CS201', time: '25 minutes ago' },
    { id: 3, student: 'Carol Davis', action: 'Joined course', course: 'CS301', time: '1 hour ago' },
    { id: 4, student: 'David Wilson', action: 'Submitted assignment', course: 'CS101', time: '2 hours ago' },
  ];

  const upcomingDeadlines = [
    { id: 1, title: 'Grade Midterm Exams', course: 'CS101', deadline: 'Tomorrow', type: 'grading' },
    { id: 2, title: 'Submit Final Exam', course: 'CS201', deadline: 'In 3 days', type: 'submission' },
    { id: 3, title: 'Update Syllabus', course: 'CS301', deadline: 'Next week', type: 'admin' },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Faculty Dashboard</h1>
          <p className="text-gray-600">Course management and student oversight</p>
        </div>
        <div className="flex gap-3">
          <Link to="/faculty/courses">
            <Button className="bg-linear-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 transition-all duration-300">My Courses</Button>
          </Link>
          <Link to="/faculty/assignments">
            <Button variant="outline" className="border-blue-300 hover:bg-linear-to-r hover:from-blue-50 hover:to-blue-100 transition-all duration-300">Assignments</Button>
          </Link>
          <Link to="/faculty/students">
            <Button variant="outline" className="border-blue-300 hover:bg-linear-to-r hover:from-blue-50 hover:to-blue-100 transition-all duration-300">Students</Button>
          </Link>
          <Button 
            onClick={() => setShowMessageModal(true)}
            className="bg-linear-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 transition-all duration-300"
          >
            <MessageSquare className="mr-2 h-4 w-4" />
            New Message
          </Button>
        </div>
      </div>

      {/* Faculty Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-linear-to-br from-white to-blue-50/50 hover:from-blue-50 hover:to-indigo-50 transition-all duration-300">
          <CardContent className="p-4 text-center">
            <div className="p-2 bg-linear-to-r from-blue-100 to-indigo-200 text-blue-600 rounded-lg w-fit mx-auto mb-2">
              <BookOpen size={20} />
            </div>
            <p className="text-sm font-medium text-slate-500">Total Courses</p>
            <h3 className="text-2xl font-bold bg-linear-to-r from-slate-900 to-blue-600 bg-clip-text text-transparent">{facultyStats.totalCourses}</h3>
          </CardContent>
        </Card>
        <Card className="bg-linear-to-br from-white to-green-50/50 hover:from-green-50 hover:to-emerald-50 transition-all duration-300">
          <CardContent className="p-4 text-center">
            <div className="p-2 bg-linear-to-r from-green-100 to-emerald-200 text-green-600 rounded-lg w-fit mx-auto mb-2">
              <Users size={20} />
            </div>
            <p className="text-sm font-medium text-slate-500">Total Students</p>
            <h3 className="text-2xl font-bold bg-linear-to-r from-slate-900 to-green-600 bg-clip-text text-transparent">{facultyStats.totalStudents}</h3>
          </CardContent>
        </Card>
        <Card className="bg-linear-to-br from-white to-amber-50/50 hover:from-amber-50 hover:to-orange-50 transition-all duration-300">
          <CardContent className="p-4 text-center">
            <div className="p-2 bg-linear-to-r from-amber-100 to-amber-200 text-amber-600 rounded-lg w-fit mx-auto mb-2">
              <FileText size={20} />
            </div>
            <p className="text-sm font-medium text-slate-500">Pending Assignments</p>
            <h3 className="text-2xl font-bold bg-linear-to-r from-slate-900 to-amber-600 bg-clip-text text-transparent">{facultyStats.pendingAssignments}</h3>
          </CardContent>
        </Card>
        <Card className="bg-linear-to-br from-white to-purple-50/50 hover:from-purple-50 hover:to-pink-50 transition-all duration-300">
          <CardContent className="p-4 text-center">
            <div className="p-2 bg-linear-to-r from-purple-100 to-pink-200 text-purple-600 rounded-lg w-fit mx-auto mb-2">
              <CheckCircle size={20} />
            </div>
            <p className="text-sm font-medium text-slate-500">Graded Assignments</p>
            <h3 className="text-2xl font-bold bg-linear-to-r from-slate-900 to-purple-600 bg-clip-text text-transparent">{facultyStats.gradedAssignments}</h3>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg w-fit mx-auto mb-2">
              <Calendar size={20} />
            </div>
            <p className="text-sm font-medium text-gray-500">Office Hours</p>
            <h3 className="text-xl font-bold text-gray-900">{facultyStats.officeHoursToday}</h3>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg w-fit mx-auto mb-2">
              <TrendingUp size={20} />
            </div>
            <p className="text-sm font-medium text-gray-500">Avg Grade</p>
            <h3 className="text-xl font-bold text-gray-900">{facultyStats.avgGrade}%</h3>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Schedule */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar size={20} />
              Today's Schedule
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {todaySchedule.map((item) => (
                <div key={item.id} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50">
                  <div className="text-sm font-medium text-gray-600 min-w-[80px]">
                    {item.time}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">{item.course}</div>
                    <div className="text-sm text-gray-500">{item.type} • {item.room} • {item.duration}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Grading Queue */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText size={20} />
              Grading Queue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {gradingQueue.map((item) => (
                <div key={item.id} className="p-3 rounded-lg border border-gray-200">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{item.assignment}</div>
                      <div className="text-sm text-gray-500">{item.course} • {item.submissions} submissions</div>
                      <div className="flex items-center gap-2 mt-1">
                        <Clock size={14} className="text-gray-400" />
                        <span className="text-sm text-gray-600">Due: {item.dueDate}</span>
                      </div>
                    </div>
                    <Badge 
                      variant={item.priority === 'high' ? 'danger' : item.priority === 'medium' ? 'warning' : 'secondary'}
                      size="sm"
                    >
                      {item.priority}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Student Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users size={20} />
              Recent Student Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentStudentActivity.map((activity) => (
                <div key={activity.id} className="p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{activity.student}</div>
                      <div className="text-sm text-gray-600">{activity.action} in {activity.course}</div>
                      <div className="text-xs text-gray-400 mt-1">{activity.time}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* My Courses */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen size={20} />
            My Courses
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {myCourses.map((course) => (
              <div key={course.id} className="flex items-center justify-between p-4 rounded-lg border border-gray-200">
                <div className="flex-1">
                  <div className="font-medium text-gray-900">{course.name}</div>
                  <div className="text-sm text-gray-600">{course.code} • {course.students} students • Next: {course.nextClass}</div>
                  <div className="mt-2">
                    <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
                      <span>Semester Progress</span>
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
                <div className="ml-4 flex gap-2">
                  <Button variant="outline" size="sm">Manage</Button>
                  <Button size="sm">View</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Upcoming Deadlines */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle size={20} />
            Upcoming Deadlines
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {upcomingDeadlines.map((deadline) => (
              <div key={deadline.id} className="flex items-center justify-between p-4 rounded-lg border border-gray-200">
                <div className="flex-1">
                  <div className="font-medium text-gray-900">{deadline.title}</div>
                  <div className="text-sm text-gray-600">{deadline.course}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <Clock size={14} className="text-gray-400" />
                    <span className="text-sm text-gray-600">{deadline.deadline}</span>
                  </div>
                </div>
                <div className="ml-4">
                  <Badge 
                    variant={deadline.type === 'grading' ? 'danger' : deadline.type === 'submission' ? 'warning' : 'secondary'}
                    size="sm"
                  >
                    {deadline.type}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Message Modal */}
      {showMessageModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900">New Message</h2>
              <button onClick={() => setShowMessageModal(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Recipient</label>
                <input
                  type="text"
                  value={newMessage.recipient}
                  onChange={(e) => setNewMessage({...newMessage, recipient: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter student or faculty email"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <input
                  type="text"
                  value={newMessage.subject}
                  onChange={(e) => setNewMessage({...newMessage, subject: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Message subject"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  value={newMessage.content}
                  onChange={(e) => setNewMessage({...newMessage, content: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  rows={4}
                  placeholder="Type your message here..."
                />
              </div>
              
              <div className="flex justify-end gap-3">
                <Button
                  variant="outline"
                  onClick={() => setShowMessageModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSendMessage}
                  className="bg-linear-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 transition-all duration-300"
                >
                  <Send className="mr-2 h-4 w-4" />
                  Send Message
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FacultyDashboard;
