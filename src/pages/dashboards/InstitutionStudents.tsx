import { useState } from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { Search, GraduationCap, Building2, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

// Mock data representing the DOS view of all students
const MOCK_STUDENTS = [
  { id: 1, name: "Sarah Jenkins", email: "sarah@student.ulk.ac.rw", department: "Computer Science", status: "Placed", company: "TechCorp", role: "Frontend Developer Intern" },
  { id: 3, name: "Alice Johnson", email: "alice@student.ulk.ac.rw", department: "Information Technology", status: "Placed", company: "AnalyticsIO", role: "Data Science Intern" },
  { id: 5, name: "Grace Mulisa", email: "grace@student.ulk.ac.rw", department: "Software Engineering", status: "Placed", company: "DesignStudio", role: "UX Research Intern" },
  { id: 2, name: "Michael Chen", email: "michael@student.ulk.ac.rw", department: "Business Admin", status: "Searching", company: null, role: null },
  { id: 4, name: "David Kim", email: "david@student.ulk.ac.rw", department: "Computer Science", status: "Searching", company: null, role: null },
  { id: 6, name: "Eric Ndayisaba", email: "eric@student.ulk.ac.rw", department: "Information Technology", status: "Searching", company: null, role: null },
];

export default function InstitutionStudents() {
  const { getEnabledPaymentMethodLabels } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'All' | 'Placed' | 'Searching'>('All');
  const [recordStudentId, setRecordStudentId] = useState<number | null>(null);
  const recordStudent = MOCK_STUDENTS.find((s) => s.id === recordStudentId) ?? null;

  const totalStudents = MOCK_STUDENTS.length;
  const placedStudents = MOCK_STUDENTS.filter(s => s.status === 'Placed').length;
  const searchingStudents = MOCK_STUDENTS.filter(s => s.status === 'Searching').length;

  const filteredStudents = MOCK_STUDENTS.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          student.department.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === 'All' || student.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Student Placement Observer</h1>
        <p className="text-slate-600 mt-1">Director of Studies (DOS) view to monitor all student internships.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-white border-l-4 border-l-primary-500">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-primary-50 text-primary-600 rounded-lg"><GraduationCap size={24} /></div>
            <div>
              <p className="text-sm font-medium text-slate-500">Total Registered Students</p>
              <h3 className="text-2xl font-bold text-slate-900">{totalStudents}</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border-l-4 border-l-emerald-500">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg"><Building2 size={24} /></div>
            <div>
              <p className="text-sm font-medium text-slate-500">Placed in Companies</p>
              <h3 className="text-2xl font-bold text-slate-900">{placedStudents}</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border-l-4 border-l-amber-500">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-amber-50 text-amber-600 rounded-lg"><AlertCircle size={24} /></div>
            <div>
              <p className="text-sm font-medium text-slate-500">Without Internship</p>
              <h3 className="text-2xl font-bold text-slate-900">{searchingStudents}</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-xl border border-slate-200">
        <div className="relative w-full sm:w-80">
          <Search className="h-4 w-4 absolute left-3 top-3.5 text-slate-400" />
          <Input 
            className="pl-9" 
            placeholder="Search students or departments..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Button 
            variant={filter === 'All' ? 'primary' : 'outline'} 
            size="sm"
            onClick={() => setFilter('All')}
          >
            All Students
          </Button>
          <Button 
            variant={filter === 'Placed' ? 'primary' : 'outline'} 
            size="sm"
            onClick={() => setFilter('Placed')}
          >
            With Internship
          </Button>
          <Button 
            variant={filter === 'Searching' ? 'primary' : 'outline'} 
            size="sm"
            onClick={() => setFilter('Searching')}
          >
            Without Internship
          </Button>
        </div>
      </div>

      {/* Students Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-medium">Student Info</th>
                <th className="px-6 py-4 font-medium">Department</th>
                <th className="px-6 py-4 font-medium">Internship Status</th>
                <th className="px-6 py-4 font-medium">Company & Role</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                    No students found matching your criteria.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((student) => (
                  <tr key={student.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-900">{student.name}</div>
                      <div className="text-xs text-slate-500">{student.email}</div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{student.department}</td>
                    <td className="px-6 py-4">
                      {student.status === 'Placed' ? (
                        <span className="bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full text-xs font-semibold">With Internship</span>
                      ) : (
                        <span className="bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full text-xs font-semibold">Searching</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {student.status === 'Placed' ? (
                        <div>
                          <div className="font-medium text-slate-900">{student.company}</div>
                          <div className="text-xs text-slate-500">{student.role}</div>
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {getEnabledPaymentMethodLabels(student.company || '').map((method) => (
                              <span
                                key={`${student.id}-${method}`}
                                className="bg-primary-50 text-primary-700 border border-primary-100 px-2 py-0.5 rounded-full text-[10px] font-medium"
                              >
                                {method}
                              </span>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <span className="text-slate-400 italic">Not placed yet</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="sm" onClick={() => setRecordStudentId(student.id)}>
                        View Record
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal
        isOpen={recordStudent !== null}
        onClose={() => setRecordStudentId(null)}
        title={recordStudent ? `Academic record — ${recordStudent.name}` : 'Student record'}
        footer={<Button onClick={() => setRecordStudentId(null)}>Close</Button>}
      >
        {recordStudent ? (
          <div className="space-y-4 text-sm text-slate-700">
            <div>
              <p className="text-xs font-semibold uppercase text-slate-500">Contact</p>
              <p>{recordStudent.email}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase text-slate-500">Department</p>
              <p>{recordStudent.department}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase text-slate-500">Placement</p>
              {recordStudent.status === 'Placed' ? (
                <p>
                  {recordStudent.company} — {recordStudent.role}
                </p>
              ) : (
                <p className="text-slate-500 italic">Not placed yet</p>
              )}
            </div>
            <p className="text-xs text-slate-500 border-t border-slate-100 pt-3">
              Transcripts and full internship history would load from your SIS/API here.
            </p>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
