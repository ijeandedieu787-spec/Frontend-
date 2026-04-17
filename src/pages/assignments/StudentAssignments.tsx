import { useState } from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { FileText, Search, Download, Upload, Eye } from 'lucide-react';

export default function StudentAssignments() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedTab, setSelectedTab] = useState('pending');

  // Mock data - in real app, this would come from API
  const assignments = [
    {
      id: 1,
      title: 'Algorithm Analysis Assignment',
      course: 'CS101 - Computer Science 101',
      instructor: 'Dr. Sarah Johnson',
      dueDate: '2024-01-15',
      submittedDate: null,
      status: 'pending',
      priority: 'high',
      type: 'Homework',
      maxScore: 100,
      yourScore: null,
      description: 'Implement and analyze sorting algorithms with time complexity analysis.',
      attachments: ['assignment.pdf', 'requirements.docx']
    },
    {
      id: 2,
      title: 'Calculus Problem Set 3',
      course: 'MATH201 - Mathematics 201',
      instructor: 'Prof. Michael Smith',
      dueDate: '2024-01-18',
      submittedDate: '2024-01-14',
      status: 'submitted',
      priority: 'medium',
      type: 'Problem Set',
      maxScore: 50,
      yourScore: null,
      description: 'Solve problems related to derivatives and integrals.',
      attachments: ['problem_set_3.pdf']
    },
    {
      id: 3,
      title: 'Physics Lab Report',
      course: 'PHY101 - Physics 101',
      instructor: 'Dr. Emily Brown',
      dueDate: '2024-01-20',
      submittedDate: '2024-01-12',
      status: 'graded',
      priority: 'low',
      type: 'Lab Report',
      maxScore: 100,
      yourScore: 85,
      description: 'Complete lab report on projectile motion experiments.',
      attachments: ['lab_template.pdf', 'experiment_data.xlsx']
    },
    {
      id: 4,
      title: 'Midterm Exam',
      course: 'CS101 - Computer Science 101',
      instructor: 'Dr. Sarah Johnson',
      dueDate: '2024-01-10',
      submittedDate: '2024-01-10',
      status: 'graded',
      priority: 'high',
      type: 'Exam',
      maxScore: 100,
      yourScore: 92,
      description: 'Comprehensive midterm examination covering all topics.',
      attachments: ['exam_instructions.pdf']
    },
    {
      id: 5,
      title: 'Database Design Project',
      course: 'CS301 - Database Systems',
      instructor: 'Prof. Lisa Anderson',
      dueDate: '2024-01-25',
      submittedDate: null,
      status: 'pending',
      priority: 'medium',
      type: 'Project',
      maxScore: 150,
      yourScore: null,
      description: 'Design and implement a complete database system for a library.',
      attachments: ['project_spec.pdf', 'schema_requirements.docx']
    },
  ];

  const filteredAssignments = assignments.filter(assignment => {
    const matchesSearch = assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assignment.course.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assignment.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesFilter = true;
    if (selectedFilter === 'pending') matchesFilter = assignment.status === 'pending';
    else if (selectedFilter === 'submitted') matchesFilter = assignment.status === 'submitted';
    else if (selectedFilter === 'graded') matchesFilter = assignment.status === 'graded';
    else if (selectedFilter === 'overdue') {
      const dueDate = new Date(assignment.dueDate);
      matchesFilter = dueDate < new Date() && assignment.status === 'pending';
    }
    
    return matchesSearch && matchesFilter;
  });

  const tabAssignments = filteredAssignments.filter(assignment => {
    if (selectedTab === 'pending') return assignment.status === 'pending';
    if (selectedTab === 'submitted') return assignment.status === 'submitted';
    if (selectedTab === 'graded') return assignment.status === 'graded';
    return true;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending': return <Badge variant="warning">Pending</Badge>;
      case 'submitted': return <Badge variant="primary">Submitted</Badge>;
      case 'graded': return <Badge variant="success">Graded</Badge>;
      default: return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high': return <Badge variant="danger" size="sm">High</Badge>;
      case 'medium': return <Badge variant="warning" size="sm">Medium</Badge>;
      case 'low': return <Badge variant="secondary" size="sm">Low</Badge>;
      default: return <Badge variant="secondary" size="sm">{priority}</Badge>;
    }
  };

  const getDaysUntilDue = (dueDate: string) => {
    const due = new Date(dueDate);
    const today = new Date();
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return { text: 'Overdue', color: 'text-red-600' };
    if (diffDays === 0) return { text: 'Due Today', color: 'text-amber-600' };
    if (diffDays === 1) return { text: 'Due Tomorrow', color: 'text-amber-600' };
    if (diffDays <= 3) return { text: `${diffDays} days`, color: 'text-amber-600' };
    return { text: `${diffDays} days`, color: 'text-gray-600' };
  };

  const getScoreColor = (score: number, maxScore: number) => {
    const percentage = (score / maxScore) * 100;
    if (percentage >= 90) return 'text-green-600';
    if (percentage >= 80) return 'text-blue-600';
    if (percentage >= 70) return 'text-amber-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Assignments</h1>
          <p className="text-gray-600">Track and submit your coursework</p>
        </div>
        <Button>
          <Upload size={16} className="mr-2" />
          Submit Assignment
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-amber-600">
              {assignments.filter(a => a.status === 'pending').length}
            </div>
            <div className="text-sm text-gray-600">Pending</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {assignments.filter(a => a.status === 'submitted').length}
            </div>
            <div className="text-sm text-gray-600">Submitted</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {assignments.filter(a => a.status === 'graded').length}
            </div>
            <div className="text-sm text-gray-600">Graded</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600">
              {assignments.filter(a => {
                const dueDate = new Date(a.dueDate);
                return dueDate < new Date() && a.status === 'pending';
              }).length}
            </div>
            <div className="text-sm text-gray-600">Overdue</div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Search assignments..."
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
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="submitted">Submitted</option>
            <option value="graded">Graded</option>
            <option value="overdue">Overdue</option>
          </select>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          <button
            onClick={() => setSelectedTab('all')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              selectedTab === 'all'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            All ({filteredAssignments.length})
          </button>
          <button
            onClick={() => setSelectedTab('pending')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              selectedTab === 'pending'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Pending ({filteredAssignments.filter(a => a.status === 'pending').length})
          </button>
          <button
            onClick={() => setSelectedTab('submitted')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              selectedTab === 'submitted'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Submitted ({filteredAssignments.filter(a => a.status === 'submitted').length})
          </button>
          <button
            onClick={() => setSelectedTab('graded')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              selectedTab === 'graded'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Graded ({filteredAssignments.filter(a => a.status === 'graded').length})
          </button>
        </nav>
      </div>

      {/* Assignments Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assignment</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Score</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {tabAssignments.map((assignment) => {
                  const daysUntilDue = getDaysUntilDue(assignment.dueDate);
                  return (
                    <tr key={assignment.id} className="hover:bg-gray-50 transition-colors duration-150">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="font-medium text-gray-900">{assignment.title}</div>
                          <div className="text-sm text-gray-500">{assignment.type}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm text-gray-900">{assignment.course}</div>
                          <div className="text-xs text-gray-500">{assignment.instructor}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm text-gray-900">{assignment.dueDate}</div>
                          <div className={`text-xs font-medium ${daysUntilDue.color}`}>
                            {daysUntilDue.text}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusBadge(assignment.status)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getPriorityBadge(assignment.priority)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {assignment.yourScore !== null ? (
                          <div>
                            <span className={`font-medium ${getScoreColor(assignment.yourScore, assignment.maxScore)}`}>
                              {assignment.yourScore}/{assignment.maxScore}
                            </span>
                          </div>
                        ) : (
                          <span className="text-gray-400">—</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye size={14} />
                          </Button>
                          {assignment.status === 'pending' && (
                            <Button size="sm">
                              <Upload size={14} />
                            </Button>
                          )}
                          {assignment.attachments.length > 0 && (
                            <Button variant="ghost" size="sm">
                              <Download size={14} />
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {tabAssignments.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <FileText size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No assignments found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
