import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Modal } from '../ui/Modal';
import { 
  FileText, 
  Calendar,
  Clock,
  User,
  CheckCircle,
  AlertCircle,
  Plus,
  Edit,
  Trash2,
  Eye,
  Upload
} from 'lucide-react';
import { assignmentService } from '../../services';
import { useAuth } from '../../hooks/useAuth';
import type { Assignment, Submission } from '../../services';

interface AssignmentListProps {
  courseId?: number;
  showSubmissions?: boolean;
}

const AssignmentList: React.FC<AssignmentListProps> = ({ 
  courseId,
  showSubmissions = false 
}) => {
  const { user } = useAuth();
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [submissionContent, setSubmissionContent] = useState('');

  useEffect(() => {
    loadAssignments();
  }, [courseId]);

  const loadAssignments = async () => {
    try {
      setLoading(true);
      let response;

      if (courseId) {
        response = await assignmentService.getAssignmentsByCourse(courseId);
      } else if (showSubmissions) {
        response = await assignmentService.getStudentSubmissions();
        if (response.success && response.data) {
          // Extract assignments from submissions
          const assignmentIds = [...new Set(response.data.map(sub => sub.assignmentId))];
          const assignmentPromises = assignmentIds.map(id => 
            assignmentService.getAssignmentById(id)
          );
          const assignmentResponses = await Promise.all(assignmentPromises);
          const assignmentsData = assignmentResponses
            .filter(resp => resp.success && resp.data)
            .map(resp => resp.data!);
          setAssignments(assignmentsData);
          setSubmissions(response.data);
        }
        return;
      } else {
        response = await assignmentService.getAllAssignments();
      }

      if (response.success && response.data) {
        setAssignments(response.data);
      }
    } catch (err: any) {
      setError(err.error || 'Failed to load assignments');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!selectedAssignment || !submissionContent.trim()) return;

    try {
      const response = await assignmentService.submitAssignment(selectedAssignment.id, {
        content: submissionContent,
        status: 'submitted'
      });

      if (response.success) {
        setShowSubmitModal(false);
        setSubmissionContent('');
        loadAssignments();
      }
    } catch (err: any) {
      setError(err.error || 'Failed to submit assignment');
    }
  };

  const handleDelete = async (assignmentId: number) => {
    if (!confirm('Are you sure you want to delete this assignment?')) return;
    
    try {
      const response = await assignmentService.deleteAssignment(assignmentId);
      if (response.success) {
        loadAssignments();
      }
    } catch (err: any) {
      setError(err.error || 'Failed to delete assignment');
    }
  };

  const getSubmissionStatus = (assignmentId: number) => {
    const submission = submissions.find(sub => sub.assignmentId === assignmentId);
    return submission?.status || 'draft';
  };

  const getSubmissionScore = (assignmentId: number) => {
    const submission = submissions.find(sub => sub.assignmentId === assignmentId);
    return submission?.score;
  };

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date();
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'submitted':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'graded':
        return <CheckCircle className="h-4 w-4 text-blue-500" />;
      case 'late':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-400" />;
    }
  };

  const filteredAssignments = assignments.filter(assignment =>
    assignment.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    assignment.description.toLowerCase().includes(searchQuery.toLowerCase())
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
            {showSubmissions ? 'My Submissions' : 'Assignments'}
          </h2>
          <p className="text-gray-600">
            {showSubmissions 
              ? 'Track your assignment submissions'
              : 'Manage course assignments'
            }
          </p>
        </div>
        
        {(user?.role === 'instructor' || user?.role === 'admin') && !showSubmissions && (
          <Button onClick={() => setShowCreateModal(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create Assignment
          </Button>
        )}
      </div>

      {/* Search */}
      <div className="relative">
        <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          placeholder="Search assignments..."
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

      {/* Assignment Grid */}
      {filteredAssignments.length === 0 ? (
        <div className="text-center py-12">
          <FileText className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No assignments found</h3>
          <p className="mt-1 text-sm text-gray-500">
            {searchQuery ? 'Try adjusting your search terms' : 'No assignments available at the moment'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAssignments.map((assignment) => {
            const status = getSubmissionStatus(assignment.id);
            const score = getSubmissionScore(assignment.id);
            const overdue = isOverdue(assignment.dueDate);

            return (
              <Card key={assignment.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {assignment.title}
                      </h3>
                      <p className="text-sm text-gray-600 capitalize">{assignment.type}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      {getStatusIcon(status)}
                      {score !== undefined && (
                        <span className="text-sm font-medium text-blue-600">
                          {score}/{assignment.maxScore}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {assignment.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="h-4 w-4 mr-2" />
                      Due: {new Date(assignment.dueDate).toLocaleDateString()}
                      {overdue && status !== 'submitted' && (
                        <span className="ml-2 text-red-500 font-medium">(Overdue)</span>
                      )}
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <User className="h-4 w-4 mr-2" />
                      {assignment.instructor?.name || 'Instructor'}
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <FileText className="h-4 w-4 mr-2" />
                      Max Score: {assignment.maxScore}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {(user?.role === 'admin' || user?.role === 'instructor') && (
                        <>
                          <Button variant="outline" size="sm">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(assignment.id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </>
                      )}
                    </div>

                    {user?.role === 'student' && !showSubmissions && (
                      <Button
                        size="sm"
                        onClick={() => {
                          setSelectedAssignment(assignment);
                          setShowSubmitModal(true);
                        }}
                        disabled={status === 'submitted'}
                      >
                        {status === 'submitted' ? 'Submitted' : 'Submit'}
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Submit Assignment Modal */}
      <Modal
        isOpen={showSubmitModal}
        onClose={() => setShowSubmitModal(false)}
        title="Submit Assignment"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowSubmitModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} disabled={!submissionContent.trim()}>
              Submit
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          {selectedAssignment && (
            <div>
              <h3 className="font-medium text-gray-900 mb-2">{selectedAssignment.title}</h3>
              <p className="text-sm text-gray-600 mb-4">{selectedAssignment.description}</p>
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Submission Content
            </label>
            <textarea
              value={submissionContent}
              onChange={(e) => setSubmissionContent(e.target.value)}
              className="w-full h-32 rounded-lg border border-gray-300 p-3 text-sm focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Enter your assignment submission..."
            />
          </div>

          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
            <p className="text-sm text-gray-600">Attach files (optional)</p>
            <Button variant="outline" size="sm" className="mt-2">
              Choose Files
            </Button>
          </div>
        </div>
      </Modal>

      {/* Create Assignment Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create New Assignment"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowCreateModal(false)}>
              Cancel
            </Button>
            <Button>Create Assignment</Button>
          </div>
        }
      >
        <div className="space-y-4">
          <Input label="Assignment Title" placeholder="Enter assignment title" />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Type
            </label>
            <select className="w-full rounded-lg border border-gray-300 p-2 text-sm">
              <option value="essay">Essay</option>
              <option value="quiz">Quiz</option>
              <option value="project">Project</option>
              <option value="exam">Exam</option>
            </select>
          </div>
          <Input label="Max Score" type="number" placeholder="100" />
          <Input label="Due Date" type="datetime-local" />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Description
            </label>
            <textarea
              className="w-full h-24 rounded-lg border border-gray-300 p-3 text-sm focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Enter assignment description"
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AssignmentList;
