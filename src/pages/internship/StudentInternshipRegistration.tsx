import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { DataTable } from '../../components/ui/DataTable';
import { Search, Users, Calendar, Building, CheckCircle, Clock, AlertCircle } from 'lucide-react';

interface Student {
  id: string;
  name: string;
  studentId: string;
  department: string;
  email: string;
  status: 'available' | 'registered' | 'completed';
}

interface Internship {
  id: string;
  studentId: string;
  studentName: string;
  company: string;
  position: string;
  department: string;
  startDate: string;
  endDate: string;
  status: 'registered' | 'pending' | 'completed';
  registeredAt: string;
}

export default function StudentInternshipRegistration() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Mock data
  const students: Student[] = [
    { id: '1', name: 'John Doe', studentId: '2024001', department: 'Computer Science', email: 'john@compuslink.edu', status: 'available' },
    { id: '2', name: 'Jane Smith', studentId: '2024002', department: 'Computer Science', email: 'jane@compuslink.edu', status: 'available' },
    { id: '3', name: 'Mike Johnson', studentId: '2024003', department: 'Engineering', email: 'mike@compuslink.edu', status: 'registered' },
    { id: '4', name: 'Sarah Wilson', studentId: '2024004', department: 'Business', email: 'sarah@compuslink.edu', status: 'completed' },
  ];

  const internships: Internship[] = [
    {
      id: '1',
      studentId: '2024003',
      studentName: 'Mike Johnson',
      company: 'Tech Corp',
      position: 'Software Developer Intern',
      department: 'Engineering',
      startDate: '2024-06-01',
      endDate: '2024-08-31',
      status: 'registered',
      registeredAt: '2024-05-15'
    },
    {
      id: '2',
      studentId: '2024004',
      studentName: 'Sarah Wilson',
      company: 'Business Solutions Inc',
      position: 'Marketing Intern',
      department: 'Business',
      startDate: '2024-01-15',
      endDate: '2024-04-15',
      status: 'completed',
      registeredAt: '2024-01-10'
    }
  ];

  const companies = [
    { value: 'tech-corp', label: 'Tech Corp' },
    { value: 'business-solutions', label: 'Business Solutions Inc' },
    { value: 'innovate-labs', label: 'Innovate Labs' },
    { value: 'data-systems', label: 'Data Systems Ltd' },
  ];

  const positions = [
    { value: 'software-intern', label: 'Software Developer Intern' },
    { value: 'marketing-intern', label: 'Marketing Intern' },
    { value: 'data-analyst-intern', label: 'Data Analyst Intern' },
    { value: 'design-intern', label: 'Design Intern' },
  ];

  const departments = [
    { value: 'cs', label: 'Computer Science' },
    { value: 'engineering', label: 'Engineering' },
    { value: 'business', label: 'Business' },
    { value: 'design', label: 'Design' },
  ];

  const filteredStudents = students.filter(student => 
    student.status === 'available' &&
    (student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
     student.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
     student.department.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleRegisterStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent) return;

    setLoading(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSuccessMessage(`Successfully registered ${selectedStudent.name} for internship!`);
      setShowForm(false);
      setSelectedStudent(null);
      
      // Reset form
      (e.target as HTMLFormElement).reset();
    } catch (error) {
      setErrorMessage('Failed to register student. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const studentColumns = [
    {
      key: 'name' as keyof Student,
      title: 'Student Name',
      render: (value: string, student: Student) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{student.studentId}</div>
        </div>
      )
    },
    {
      key: 'department' as keyof Student,
      title: 'Department',
    },
    {
      key: 'email' as keyof Student,
      title: 'Email',
    },
    {
      key: 'status' as keyof Student,
      title: 'Status',
      render: (value: string) => (
        <StatusBadge status={value as 'available' | 'registered' | 'completed'} size="sm" />
      )
    },
    {
      key: 'actions' as keyof Student,
      title: 'Actions',
      render: (_: any, student: Student) => (
        <Button
          size="sm"
          onClick={() => {
            setSelectedStudent(student);
            setShowForm(true);
          }}
          disabled={student.status !== 'available'}
        >
          Register
        </Button>
      )
    }
  ];

  const internshipColumns = [
    {
      key: 'studentName' as keyof Internship,
      title: 'Student',
      render: (value: string, internship: Internship) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{internship.studentId}</div>
        </div>
      )
    },
    {
      key: 'company' as keyof Internship,
      title: 'Company',
      render: (value: string) => (
        <div className="flex items-center gap-2">
          <Building className="h-4 w-4 text-gray-400" />
          <span>{value}</span>
        </div>
      )
    },
    {
      key: 'position' as keyof Internship,
      title: 'Position',
    },
    {
      key: 'duration' as keyof Internship,
      title: 'Duration',
      render: (_: any, internship: Internship) => (
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-gray-400" />
          <span>{internship.startDate} - {internship.endDate}</span>
        </div>
      )
    },
    {
      key: 'status' as keyof Internship,
      title: 'Status',
      render: (value: string) => (
        <StatusBadge status={value as 'registered' | 'pending' | 'completed'} size="sm" />
      )
    },
    {
      key: 'registeredAt' as keyof Internship,
      title: 'Registered',
      render: (value: string) => (
        <div className="text-sm text-gray-500">{value}</div>
      )
    }
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Student Internship Registration</h1>
          <p className="text-gray-600 mt-1">Register students for internships and industrial attachments</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => navigate('/admin/dashboard')}>
            Back to Dashboard
          </Button>
        </div>
      </div>

      {/* Available Students */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Available Students for Internship
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search students by name, ID, or department..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          <DataTable
            data={filteredStudents}
            columns={studentColumns}
            searchable={false}
          />
        </CardContent>
      </Card>

      {/* Registration Form Modal */}
      {showForm && selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-2xl">
            <CardHeader>
              <CardTitle>Register {selectedStudent.name} for Internship</CardTitle>
            </CardHeader>
            <CardContent>
              {successMessage && (
                <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-lg flex items-center gap-2">
                  <CheckCircle className="h-4 w-4" />
                  {successMessage}
                </div>
              )}
              
              {errorMessage && (
                <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg flex items-center gap-2">
                  <AlertCircle className="h-4 w-4" />
                  {errorMessage}
                </div>
              )}

              <form onSubmit={handleRegisterStudent} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Student Name</label>
                    <input
                      type="text"
                      value={selectedStudent.name}
                      disabled
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Student ID</label>
                    <input
                      type="text"
                      value={selectedStudent.studentId}
                      disabled
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                    />
                  </div>
                </div>

                <Select
                  label="Company"
                  options={companies}
                  required
                />

                <Select
                  label="Position"
                  options={positions}
                  required
                />

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Start Date"
                    type="date"
                    required
                  />
                  <Input
                    label="End Date"
                    type="date"
                    required
                  />
                </div>

                <Select
                  label="Department"
                  options={departments}
                  required
                />

                <div className="flex gap-3 pt-4">
                  <Button
                    type="submit"
                    loading={loading}
                    className="flex-1"
                  >
                    Register for Internship
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setShowForm(false);
                      setSelectedStudent(null);
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Existing Internships */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Current Internships
          </CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={internships}
            columns={internshipColumns}
          />
        </CardContent>
      </Card>
    </div>
  );
}
