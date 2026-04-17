import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import {
  Users,
  Briefcase,
  Plus,
  Eye,
  Search,
  Handshake,
  GraduationCap,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  FileText,
  MessageSquare,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useState } from 'react';

export default function CompanyDashboard() {
  const {
    getCompanyJobs,
    addJob,
    applications,
    companySettings,
    partnershipRequests,
    resolvePartnershipRequest,
  } = useApp();
  const companyJobs = getCompanyJobs();
  const companyJobIds = companyJobs.map((job) => job.id);
  const companyApplicants = applications.filter((app) => companyJobIds.includes(app.jobId));
  const totalApplicants = companyApplicants.length;
  const unreviewedApplicants = companyApplicants.filter((app) => app.status === 'Pending').length;
  const hiredApplicants = companyApplicants.filter((app) => app.status === 'Accepted').length;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newJob, setNewJob] = useState({ title: '', location: '', stipend: '', type: 'Full-time' as any });
  const [quickSearch, setQuickSearch] = useState('');
  const [postJobError, setPostJobError] = useState<string | null>(null);
  const [managedJobId, setManagedJobId] = useState<number | null>(null);
  const [selectedRecentApplicantId, setSelectedRecentApplicantId] = useState<number | null>(null);

  const visibleJobs = companyJobs.filter((job) =>
    job.title.toLowerCase().includes(quickSearch.toLowerCase()) ||
    job.location.toLowerCase().includes(quickSearch.toLowerCase())
  );

  const pendingPartnershipRequests = partnershipRequests.filter(
    (r) => r.companyName === companySettings.companyName && r.status === 'Pending'
  );
  const managedJob = visibleJobs.find((job) => job.id === managedJobId) ?? null;
  const managedJobApplicants = managedJob
    ? companyApplicants.filter((app) => app.jobId === managedJob.id)
    : [];
  const recentApplicants = companyApplicants.slice(0, 3);
  const selectedRecentApplicant = recentApplicants.find((app) => app.id === selectedRecentApplicantId) ?? null;

  // Mock data for active interns
  const activeInterns = [
    { 
      id: 1, 
      name: 'Alice Johnson', 
      position: 'React Developer Intern', 
      startDate: '2024-01-15', 
      endDate: '2024-06-15',
      performance: 'Excellent',
      supervisor: 'John Smith',
      department: 'Engineering'
    },
    { 
      id: 2, 
      name: 'Bob Wilson', 
      position: 'Data Analyst Intern', 
      startDate: '2024-02-01', 
      endDate: '2024-07-01',
      performance: 'Good',
      supervisor: 'Sarah Davis',
      department: 'Analytics'
    },
    { 
      id: 3, 
      name: 'Carol Martinez', 
      position: 'Marketing Intern', 
      startDate: '2024-01-20', 
      endDate: '2024-04-20',
      performance: 'Good',
      supervisor: 'Mike Johnson',
      department: 'Marketing'
    },
  ];

  const upcomingDeadlines = [
    { id: 1, title: 'Mid-term Evaluation - Alice Johnson', date: '2024-03-15', type: 'evaluation' },
    { id: 2, title: 'Internship Completion - Carol Martinez', date: '2024-04-20', type: 'completion' },
    { id: 3, title: 'Final Report Submission - Bob Wilson', date: '2024-06-25', type: 'report' },
  ];

  const handleCreateJob = () => {
    if (!newJob.title.trim()) {
      setPostJobError('Please enter a job title.');
      return;
    }
    setPostJobError(null);
    addJob({
      title: newJob.title,
      company: companySettings.companyName || 'Your Company',
      location: newJob.location || 'Remote',
      stipend: newJob.stipend || 'Unpaid',
      type: newJob.type
    });
    setIsModalOpen(false);
    setNewJob({ title: '', location: '', stipend: '', type: 'Full-time' });
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 text-primary-700">{companySettings.companyName} Dashboard</h1>
          <p className="text-slate-600 mt-1">Manage your internship listings and review applicants.</p>
        </div>
        <Button
          className="flex items-center gap-2"
          onClick={() => {
            setPostJobError(null);
            setIsModalOpen(true);
          }}
        >
          <Plus size={18} /> Post New Internship
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-primary-100 text-primary-600 rounded-lg"><Briefcase size={24} /></div>
            <div>
              <p className="text-sm font-medium text-slate-500">Active Listings</p>
              <h3 className="text-2xl font-bold text-slate-900">{companyJobs.length}</h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-emerald-100 text-emerald-600 rounded-lg"><Users size={24} /></div>
            <div>
              <p className="text-sm font-medium text-slate-500">Total Applicants</p>
              <h3 className="text-2xl font-bold text-slate-900">{totalApplicants}</h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-lg"><CheckCircle size={24} /></div>
            <div>
              <p className="text-sm font-medium text-slate-500">Active Interns</p>
              <h3 className="text-2xl font-bold text-slate-900">{activeInterns.length}</h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-amber-100 text-amber-600 rounded-lg"><AlertCircle size={24} /></div>
            <div>
              <p className="text-sm font-medium text-slate-500">Unreviewed</p>
              <h3 className="text-2xl font-bold text-slate-900">{unreviewedApplicants}</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-xs uppercase tracking-wide text-slate-500">Hired So Far</p>
            <p className="text-2xl font-bold text-emerald-600 mt-1">{hiredApplicants}</p>
          </CardContent>
        </Card>
        <Card className="md:col-span-2">
          <CardContent className="p-4">
            <div className="relative">
              <Search className="h-4 w-4 absolute left-3 top-3.5 text-slate-400" />
              <Input
                className="pl-9"
                placeholder="Quick search internships by title or location..."
                value={quickSearch}
                onChange={(e) => setQuickSearch(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-start gap-3 mb-4">
            <div className="p-2.5 bg-primary-100 text-primary-700 rounded-lg">
              <Handshake className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Partnership requests from schools</h2>
              <p className="text-sm text-slate-600 mt-1">
                Institutions can request an MoU or placement partnership. Accept to signal approval, or reject if it
                is not a fit.
              </p>
            </div>
          </div>

          {pendingPartnershipRequests.length === 0 ? (
            <p className="text-sm text-slate-500 bg-slate-50 rounded-lg border border-slate-100 px-4 py-6 text-center">
              No pending partnership requests.
            </p>
          ) : (
            <ul className="space-y-4">
              {pendingPartnershipRequests.map((req) => (
                <li
                  key={req.id}
                  className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/50 p-4"
                >
                  <div className="flex gap-3 min-w-0">
                    <div className="shrink-0 p-2 bg-white rounded-lg border border-slate-200 text-primary-600">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-900">{req.institutionName}</p>
                      <p className="text-xs text-slate-500 mt-0.5">Requested {req.submittedAt}</p>
                      {req.message ? (
                        <p className="text-sm text-slate-600 mt-2 whitespace-pre-wrap">{req.message}</p>
                      ) : null}
                    </div>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-red-700 border-red-200 hover:bg-red-50"
                      onClick={() => resolvePartnershipRequest(req.id, 'Rejected')}
                    >
                      Decline
                    </Button>
                    <Button size="sm" onClick={() => resolvePartnershipRequest(req.id, 'Accepted')}>
                      Accept
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      {/* Active Interns Section */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-start gap-3 mb-4">
            <div className="p-2.5 bg-blue-100 text-blue-700 rounded-lg">
              <CheckCircle className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Active Interns</h2>
              <p className="text-sm text-slate-600 mt-1">
                Currently enrolled interns and their progress
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {activeInterns.map((intern) => (
              <div key={intern.id} className="border border-slate-200 rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-slate-900">{intern.name}</h3>
                      <span className="inline-flex bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-medium">
                        {intern.performance}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 mb-2">{intern.position}</p>
                    <div className="grid grid-cols-2 gap-2 text-xs text-slate-500">
                      <div>Department: {intern.department}</div>
                      <div>Supervisor: {intern.supervisor}</div>
                      <div>Start: {intern.startDate}</div>
                      <div>End: {intern.endDate}</div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">View Profile</Button>
                    <Button variant="outline" size="sm">Evaluate</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Upcoming Deadlines Section */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-start gap-3 mb-4">
            <div className="p-2.5 bg-amber-100 text-amber-700 rounded-lg">
              <Calendar className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Upcoming Deadlines</h2>
              <p className="text-sm text-slate-600 mt-1">
                Important dates for intern evaluations and completions
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {upcomingDeadlines.map((deadline) => (
              <div key={deadline.id} className="flex items-center gap-3 p-3 rounded-lg border border-slate-200">
                <div className="p-2 bg-amber-50 rounded-lg">
                  <Clock className="h-4 w-4 text-amber-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-slate-900">{deadline.title}</p>
                  <p className="text-sm text-slate-500">{deadline.date}</p>
                </div>
                <span className="inline-flex bg-slate-100 text-slate-700 px-2 py-1 rounded-full text-xs font-medium">
                  {deadline.type}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Your Active Internships</h2>
          <div className="space-y-4">
            {visibleJobs.length === 0 ? (
              <p className="text-slate-500 bg-slate-50 p-6 rounded-xl border border-slate-200 border-dashed text-center">No active internships.</p>
            ) : (
              visibleJobs.map(job => (
                <Card key={job.id} className="hover:border-primary-200 transition-colors">
                  <CardContent className="p-5 flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-slate-900">{job.title}</h3>
                      <p className="text-sm text-slate-500 mt-1">{job.location} • Posted {job.posted}</p>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-center hidden sm:block">
                        <p className="text-sm font-bold text-slate-900">{companyApplicants.filter((app) => app.jobId === job.id).length}</p>
                        <p className="text-xs text-slate-500">Applicants</p>
                      </div>
                      <Button variant="outline" size="sm" onClick={() => setManagedJobId(job.id)}>Manage</Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900 mb-4">Recent Applicants</h2>
          <Card>
            <CardContent className="p-0">
              <div className="divide-y divide-slate-100">
                {recentApplicants.length === 0 ? (
                  <div className="p-4 text-sm text-slate-500">No applicants yet.</div>
                ) : (
                  recentApplicants.map((app) => (
                  <div key={app.id} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm text-slate-900">Applicant #{app.id}</p>
                      <p className="text-xs text-slate-500 mt-0.5">Applied for {app.jobTitle}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 rounded-full"
                      onClick={() => setSelectedRecentApplicantId(app.id)}
                    >
                      <Eye size={16} />
                    </Button>
                  </div>
                ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Modal
        isOpen={selectedRecentApplicant !== null}
        onClose={() => setSelectedRecentApplicantId(null)}
        title={selectedRecentApplicant ? `Applicant #${selectedRecentApplicant.id}` : 'Applicant Profile'}
        footer={<Button onClick={() => setSelectedRecentApplicantId(null)}>Close</Button>}
      >
        {selectedRecentApplicant ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                <p className="text-xs text-slate-500">Position</p>
                <p className="text-sm font-semibold text-slate-900">{selectedRecentApplicant.jobTitle}</p>
              </div>
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                <p className="text-xs text-slate-500">Applied Date</p>
                <p className="text-sm font-semibold text-slate-900">{selectedRecentApplicant.appliedDate}</p>
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 p-3">
              <p className="text-xs text-slate-500 mb-1">Status</p>
              <span className="inline-flex bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full text-xs font-semibold">
                {selectedRecentApplicant.status}
              </span>
            </div>
          </div>
        ) : null}
      </Modal>

      <Modal 
        isOpen={managedJob !== null}
        onClose={() => setManagedJobId(null)}
        title={managedJob ? `Manage: ${managedJob.title}` : 'Manage Listing'}
        footer={
          <Button onClick={() => setManagedJobId(null)}>Close</Button>
        }
      >
        {managedJob ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-lg bg-slate-50 p-3 border border-slate-200">
                <p className="text-xs text-slate-500">Location</p>
                <p className="text-sm font-semibold text-slate-900">{managedJob.location}</p>
              </div>
              <div className="rounded-lg bg-slate-50 p-3 border border-slate-200">
                <p className="text-xs text-slate-500">Compensation</p>
                <p className="text-sm font-semibold text-slate-900">{managedJob.stipend}</p>
              </div>
              <div className="rounded-lg bg-slate-50 p-3 border border-slate-200">
                <p className="text-xs text-slate-500">Applicants</p>
                <p className="text-sm font-semibold text-slate-900">{managedJobApplicants.length}</p>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 mb-2">Recent applicants</p>
              {managedJobApplicants.length === 0 ? (
                <p className="text-sm text-slate-500 bg-slate-50 border border-slate-200 rounded-md px-3 py-2">
                  No applicants yet for this listing.
                </p>
              ) : (
                <ul className="space-y-2">
                  {managedJobApplicants.slice(0, 5).map((app) => (
                    <li key={app.id} className="text-sm text-slate-700 border border-slate-200 rounded-md px-3 py-2">
                      Applicant #{app.id} - {app.status} ({app.appliedDate})
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ) : null}
      </Modal>

      <Modal 
        isOpen={isModalOpen}
        onClose={() => {
          setPostJobError(null);
          setIsModalOpen(false);
        }}
        title="Post New Internship"
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => {
                setPostJobError(null);
                setIsModalOpen(false);
              }}
            >
              Cancel
            </Button>
            <Button onClick={handleCreateJob}>Post Internship</Button>
          </>
        }
      >
        <div className="space-y-4">
          {postJobError ? (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-900">{postJobError}</div>
          ) : null}
          <Input 
            label="Job Title" 
            placeholder="e.g., React Developer Intern" 
            value={newJob.title}
            onChange={(e) => setNewJob({...newJob, title: e.target.value})}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input 
              label="Location" 
              placeholder="Remote or City" 
              value={newJob.location}
              onChange={(e) => setNewJob({...newJob, location: e.target.value})}
            />
            <Input 
              label="Stipend" 
              placeholder="Unpaid or Amount" 
              value={newJob.stipend}
              onChange={(e) => setNewJob({...newJob, stipend: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Employment Type</label>
            <select 
              className="flex h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus-visible:outline-none focus:ring-2 focus:ring-primary-500"
              value={newJob.type}
              onChange={(e) => setNewJob({...newJob, type: e.target.value as any})}
            >
              <option value="Internship">Internship</option>
              <option value="Part-time">Part-time</option>
              <option value="Full-time">Full-time</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Job Description</label>
            <textarea 
              className="w-full h-32 rounded-lg border border-slate-300 p-3 text-sm focus-visible:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="Describe the responsibilities and requirements..."
            />
          </div>
        </div>
      </Modal>
    </div>
  );
}
