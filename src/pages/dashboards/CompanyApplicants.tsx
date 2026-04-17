import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useApp } from '../../context/AppContext';
import { FileText, Search } from 'lucide-react';
import { useState } from 'react';

export default function CompanyApplicants() {
  const { applications, getCompanyJobs, updateApplicationStatus, getEnabledPaymentMethodLabels } = useApp();
  
  // Filter only applications made to this company's jobs
  const myJobIds = getCompanyJobs().map(j => j.id);
  const myApplicants = applications.filter(app => myJobIds.includes(app.jobId));

  const [activeTab, setActiveTab] = useState<'Pending' | 'Reviewed' | 'Accepted'>('Pending');
  const [searchQuery, setSearchQuery] = useState('');
  const downloadResume = (applicationId: number) => {
    const content = [
      `Mock Resume for Applicant #${applicationId}`,
      '',
      'This is a placeholder resume generated from the dashboard.',
      'Integrate backend file storage for real uploads/downloads.',
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `resume-applicant-${applicationId}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };
  const filteredApplicants = myApplicants.filter(app => {
    const matchesTab =
      activeTab === 'Pending'
        ? app.status === 'Pending'
        : activeTab === 'Accepted'
          ? app.status === 'Accepted'
          : app.status === 'Reviewed' || app.status === 'Rejected' || app.status === 'Interview';

    const matchesSearch =
      app.jobTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      String(app.id).includes(searchQuery);

    return matchesTab && matchesSearch;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 text-primary-700">Applicants</h1>
        <p className="text-slate-600 mt-1">Review student applications, resumes, and cover letters.</p>
      </div>

      <div className="flex gap-2 border-b border-slate-200 pb-2">
        <button 
          onClick={() => setActiveTab('Pending')}
          className={`px-4 py-2 font-medium text-sm rounded-t-lg transition-colors ${activeTab === 'Pending' ? 'bg-primary-50 text-primary-700 border-b-2 border-primary-600' : 'text-slate-500 hover:text-slate-700'}`}
        >
          New Applications ({myApplicants.filter(a => a.status === 'Pending').length})
        </button>
        <button 
          onClick={() => setActiveTab('Reviewed')}
          className={`px-4 py-2 font-medium text-sm rounded-t-lg transition-colors ${activeTab === 'Reviewed' ? 'bg-primary-50 text-primary-700 border-b-2 border-primary-600' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Reviewed
        </button>
        <button 
          onClick={() => setActiveTab('Accepted')}
          className={`px-4 py-2 font-medium text-sm rounded-t-lg transition-colors ${activeTab === 'Accepted' ? 'bg-primary-50 text-primary-700 border-b-2 border-primary-600' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Hired
        </button>
      </div>

      <div className="relative max-w-md">
        <Search className="h-4 w-4 absolute left-3 top-3.5 text-slate-400" />
        <Input
          className="pl-9"
          placeholder="Search by role or applicant ID..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="space-y-4">
        {filteredApplicants.length === 0 ? (
          <div className="text-center bg-slate-50 border border-slate-200 border-dashed rounded-xl py-12 text-slate-500">
            No applicants found in this category.
          </div>
        ) : (
          filteredApplicants.map(app => (
            <Card key={app.id}>
              <CardContent className="p-6">
                {(() => {
                  const enabledPaymentMethods = getEnabledPaymentMethodLabels(app.company);
                  return (
                    <div className="mb-3">
                      <p className="text-xs text-slate-500 mb-1.5">Company payment options</p>
                      <div className="flex flex-wrap gap-2">
                        {enabledPaymentMethods.map((method) => (
                          <span
                            key={`${app.id}-${method}`}
                            className="bg-primary-50 text-primary-700 border border-primary-100 px-2 py-0.5 rounded-full text-[11px] font-medium"
                          >
                            {method}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })()}
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Student Applicant #{app.id}</h3>
                    <p className="text-sm font-medium text-primary-600 mt-0.5">Applied for: {app.jobTitle}</p>
                    <p className="text-xs text-slate-500 mt-1">Applied on {app.appliedDate}</p>
                  </div>
                  <div>
                    <span className="bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full text-xs font-semibold">{app.status}</span>
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-lg mb-4 text-sm text-slate-600 flex items-center gap-3">
                  <FileText className="h-8 w-8 text-primary-400" />
                  <div>
                    <p className="font-semibold text-slate-900">Resume attached</p>
                    <p className="text-xs">resume_student.pdf</p>
                  </div>
                  <Button variant="outline" size="sm" className="ml-auto" onClick={() => downloadResume(app.id)}>Download Resume</Button>
                </div>

                {activeTab === 'Pending' && (
                  <div className="flex gap-3 justify-end border-t border-slate-100 pt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-red-600 hover:bg-red-50 border-red-200"
                      onClick={() => updateApplicationStatus(app.id, 'Rejected')}
                    >
                      Reject
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => updateApplicationStatus(app.id, 'Interview')}>
                      Request Interview
                    </Button>
                    <Button
                      size="sm"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white"
                      onClick={() => updateApplicationStatus(app.id, 'Accepted')}
                    >
                      Accept & Hire
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
