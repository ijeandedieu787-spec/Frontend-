import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Modal } from '../ui/Modal';
import { 
  BookOpen, 
  Users, 
  Clock, 
  Calendar,
  Search,
  Plus,
  Trash2,
  UserCheck,
  Star
} from 'lucide-react';
import { courseService } from '../../services';
import { useAuth } from '../../hooks/useAuth';
import type { Course } from '../../services';

interface CourseListProps {
  userRole?: 'student' | 'instructor' | 'admin';
  showEnrolledOnly?: boolean;
}

const CourseList: React.FC<CourseListProps> = ({ 
  userRole,
  showEnrolledOnly = false 
}) => {
  const { user } = useAuth();
  // Use userRole prop if provided, otherwise use user?.role from auth context
  const currentRole = userRole || user?.role;
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);

  useEffect(() => {
    loadCourses();
  }, [showEnrolledOnly, currentRole]);

  const loadCourses = async () => {
    try {
      setLoading(true);
      let response;

      if (showEnrolledOnly) {
        response = await courseService.getEnrolledCourses();
      } else if (currentRole === 'instructor') {
        response = await courseService.getInstructorCourses();
      } else {
        response = await courseService.getAllCourses();
      }

      if (response.success && response.data) {
        setCourses(response.data);
      }
    } catch (err: any) {
      setError(err.error || 'Failed to load courses');
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async (courseId: number) => {
    try {
      const response = await courseService.enrollInCourse(courseId);
      if (response.success) {
        loadCourses(); // Reload courses to update enrollment status
      }
    } catch (err: any) {
      setError(err.error || 'Failed to enroll in course');
    }
  };

  const handleUnenroll = async (courseId: number) => {
    try {
      const response = await courseService.unenrollFromCourse(courseId);
      if (response.success) {
        loadCourses(); // Reload courses to update enrollment status
      }
    } catch (err: any) {
      setError(err.error || 'Failed to unenroll from course');
    }
  };

  const handleDelete = async (courseId: number) => {
    if (!confirm('Are you sure you want to delete this course?')) return;
    
    try {
      const response = await courseService.deleteCourse(courseId);
      if (response.success) {
        loadCourses();
      }
    } catch (err: any) {
      setError(err.error || 'Failed to delete course');
    }
  };

  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            {showEnrolledOnly ? 'My Courses' : 'All Courses'}
          </h2>
          <p className="text-gray-600">
            {showEnrolledOnly 
              ? 'Courses you are currently enrolled in'
              : 'Browse available courses'
            }
          </p>
        </div>
        
        {(currentRole === 'instructor' || currentRole === 'admin') && !showEnrolledOnly && (
          <Button onClick={() => setShowCreateModal(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create Course
          </Button>
        )}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          placeholder="Search courses..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
          {error}
        </div>
      )}

      {/* Course Grid */}
      {filteredCourses.length === 0 ? (
        <div className="text-center py-12">
          <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No courses found</h3>
          <p className="mt-1 text-sm text-gray-500">
            {searchQuery ? 'Try adjusting your search terms' : 'No courses available at the moment'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <Card key={course.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {course.title}
                    </h3>
                    <p className="text-sm text-gray-600">{course.code}</p>
                  </div>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="ml-1 text-sm text-gray-600">4.5</span>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {course.description}
                </p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-500">
                    <Users className="h-4 w-4 mr-2" />
                    Enrolled: {course.currentEnrolled || 0}
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="h-4 w-4 mr-2" />
                    {course.credits} credits
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="h-4 w-4 mr-2" />
                    {course.scheduleTime} - {course.scheduleRoom}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="h-6 w-6 rounded-full bg-indigo-100 flex items-center justify-center">
                      <UserCheck className="h-3 w-3 text-indigo-600" />
                    </div>
                    <span className="ml-2 text-xs text-gray-600">
                      {course.instructor?.firstName && course.instructor?.lastName 
  ? `${course.instructor.firstName} ${course.instructor.lastName}` 
  : course.instructor?.username || 'Instructor'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {currentRole === 'admin' && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(course.id)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    )}
                    
                    {currentRole === 'student' && !showEnrolledOnly && (
                      <Button
                        size="sm"
                        onClick={() => handleEnroll(course.id)}
                        disabled={!course.isActive}
                      >
                        Enroll
                      </Button>
                    )}
                    
                    {currentRole === 'student' && showEnrolledOnly && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleUnenroll(course.id)}
                      >
                        Unenroll
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Create Course Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create New Course"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowCreateModal(false)}>
              Cancel
            </Button>
            <Button onClick={() => {
              // Handle course creation
              setShowCreateModal(false);
            }}>Create Course</Button>
          </div>
        }
      >
        <div className="space-y-4">
          <Input label="Course Title" placeholder="Enter course title" />
          <Input label="Course Code" placeholder="e.g., CS101" />
          <Input label="Credits" type="number" placeholder="3" />
          <Input label="Max Students" type="number" placeholder="30" />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Description
            </label>
            <textarea
              className="w-full h-24 rounded-lg border border-gray-300 p-3 text-sm focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Enter course description"
            />
          </div>
          <Input label="Schedule" placeholder="e.g., Mon, Wed 10:00-11:30" />
        </div>
      </Modal>
    </div>
  );
};

export default CourseList;
