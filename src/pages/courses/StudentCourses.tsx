import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { BookOpen, Users, Calendar, Clock, Search, Star } from 'lucide-react';

// Define proper TypeScript interfaces for different course types
interface EnrolledCourse {
  id: number;
  name: string;
  code: string;
  instructor: string;
  credits: number;
  progress: number;
  nextClass: string;
  room: string;
  students: number;
  rating: number;
  status: 'active';
  description: string;
}

interface AvailableCourse {
  id: number;
  name: string;
  code: string;
  instructor: string;
  credits: number;
  students: number;
  rating: number;
  status: 'available';
  description: string;
  schedule: string;
  prerequisites: string;
}

interface CompletedCourse {
  id: number;
  name: string;
  code: string;
  instructor: string;
  credits: number;
  grade: string;
  completedDate: string;
  rating: number;
  status: 'completed';
  description: string;
}

type Course = EnrolledCourse | AvailableCourse | CompletedCourse;

export default function StudentCourses() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  // Mock data - in real app, this would come from API
  const enrolledCourses: EnrolledCourse[] = [
    {
      id: 1,
      name: 'Computer Science 101',
      code: 'CS101',
      instructor: 'Dr. Sarah Johnson',
      credits: 3,
      progress: 75,
      nextClass: 'Today, 2:00 PM',
      room: 'Room 201',
      students: 45,
      rating: 4.5,
      status: 'active',
      description: 'Introduction to computer science fundamentals and programming concepts.'
    },
    {
      id: 2,
      name: 'Mathematics 201',
      code: 'MATH201',
      instructor: 'Prof. Michael Smith',
      credits: 4,
      progress: 60,
      nextClass: 'Tomorrow, 10:00 AM',
      room: 'Room 105',
      students: 38,
      rating: 4.2,
      status: 'active',
      description: 'Advanced calculus and mathematical analysis for computer science applications.'
    },
    {
      id: 3,
      name: 'Physics 101',
      code: 'PHY101',
      instructor: 'Dr. Emily Brown',
      credits: 3,
      progress: 85,
      nextClass: 'Friday, 1:00 PM',
      room: 'Lab 301',
      students: 32,
      rating: 4.7,
      status: 'active',
      description: 'Fundamental physics concepts with practical laboratory experiments.'
    },
  ];

  const availableCourses: AvailableCourse[] = [
    {
      id: 4,
      name: 'Data Structures & Algorithms',
      code: 'CS201',
      instructor: 'Dr. Robert Wilson',
      credits: 4,
      students: 42,
      rating: 4.6,
      status: 'available',
      description: 'In-depth study of data structures and algorithmic analysis.',
      schedule: 'Mon/Wed/Fri 9:00 AM',
      prerequisites: 'CS101'
    },
    {
      id: 5,
      name: 'Database Systems',
      code: 'CS301',
      instructor: 'Prof. Lisa Anderson',
      credits: 3,
      students: 35,
      rating: 4.4,
      status: 'available',
      description: 'Database design, implementation, and management systems.',
      schedule: 'Tue/Thu 2:00 PM',
      prerequisites: 'CS101'
    },
    {
      id: 6,
      name: 'Web Development',
      code: 'CS202',
      instructor: 'Dr. James Taylor',
      credits: 3,
      students: 48,
      rating: 4.8,
      status: 'available',
      description: 'Modern web development technologies and best practices.',
      schedule: 'Mon/Wed 3:00 PM',
      prerequisites: 'CS101'
    },
  ];

  const completedCourses: CompletedCourse[] = [
    {
      id: 7,
      name: 'Introduction to Programming',
      code: 'CS100',
      instructor: 'Dr. David Miller',
      credits: 3,
      grade: 'A-',
      completedDate: 'Fall 2023',
      rating: 4.3,
      status: 'completed',
      description: 'Basic programming concepts and problem-solving techniques.'
    },
    {
      id: 8,
      name: 'Discrete Mathematics',
      code: 'MATH150',
      instructor: 'Prof. Jennifer Davis',
      credits: 4,
      grade: 'B+',
      completedDate: 'Fall 2023',
      rating: 4.1,
      status: 'completed',
      description: 'Mathematical foundations for computer science.'
    },
  ];

  const allCourses: Course[] = [...enrolledCourses, ...availableCourses, ...completedCourses];

  const filteredCourses = allCourses.filter(course => {
    const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = selectedFilter === 'all' || course.status === selectedFilter;
    
    return matchesSearch && matchesFilter;
  });

  // Type guard functions
  const isEnrolledCourse = (course: Course): course is EnrolledCourse => {
    return course.status === 'active';
  };

  const isAvailableCourse = (course: Course): course is AvailableCourse => {
    return course.status === 'available';
  };

  const isCompletedCourse = (course: Course): course is CompletedCourse => {
    return course.status === 'completed';
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active': return <Badge variant="primary">Active</Badge>;
      case 'available': return <Badge variant="secondary">Available</Badge>;
      case 'completed': return <Badge variant="success">Completed</Badge>;
      default: return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={14}
            className={star <= rating ? "text-yellow-400 fill-current" : "text-gray-300"}
          />
        ))}
        <span className="text-sm text-gray-600 ml-1">{rating}</span>
      </div>
    );
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Courses</h1>
          <p className="text-gray-600">Manage your enrolled courses and discover new ones</p>
        </div>
        <Button>
          <BookOpen size={16} className="mr-2" />
          Browse Catalog
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Search courses, codes, or instructors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={selectedFilter}
            onChange={(e) => setSelectedFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="all">All Courses</option>
            <option value="active">Active</option>
            <option value="available">Available</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Course Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary-600">{enrolledCourses.length}</div>
            <div className="text-sm text-gray-600">Active Courses</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{availableCourses.length}</div>
            <div className="text-sm text-gray-600">Available to Enroll</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-gray-600">{completedCourses.length}</div>
            <div className="text-sm text-gray-600">Completed</div>
          </CardContent>
        </Card>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <Card key={course.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg">{course.name}</CardTitle>
                  <p className="text-sm text-gray-600 mt-1">{course.code}</p>
                </div>
                {getStatusBadge(course.status)}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-sm text-gray-600 line-clamp-2">{course.description}</p>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users size={14} />
                    <span>{course.instructor}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <BookOpen size={14} />
                    <span>{course.credits} credits</span>
                  </div>
                  {isEnrolledCourse(course) && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar size={14} />
                      <span>Next: {course.nextClass}</span>
                    </div>
                  )}
                  {isAvailableCourse(course) && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock size={14} />
                      <span>{course.schedule}</span>
                    </div>
                  )}
                  {isCompletedCourse(course) && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar size={14} />
                      <span>Completed: {course.completedDate}</span>
                    </div>
                  )}
                </div>

                {isEnrolledCourse(course) && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm text-gray-600">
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
                )}

                <div className="flex items-center justify-between">
                  {renderStars(course.rating)}
                  <span className="text-sm text-gray-500">
                    {(isEnrolledCourse(course) || isAvailableCourse(course)) ? `${course.students} students` : 'Completed'}
                  </span>
                </div>

                <div className="flex gap-2 pt-2">
                  {course.status === 'active' && (
                    <>
                      <Button size="sm" className="flex-1">View Course</Button>
                      <Button variant="outline" size="sm">Details</Button>
                    </>
                  )}
                  {course.status === 'available' && (
                    <>
                      <Button size="sm" className="flex-1">Enroll Now</Button>
                      <Button variant="outline" size="sm">Preview</Button>
                    </>
                  )}
                  {course.status === 'completed' && (
                    <>
                      <Button variant="outline" size="sm" className="flex-1">View Certificate</Button>
                      <Button variant="outline" size="sm">Transcript</Button>
                    </>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <BookOpen size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No courses found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
