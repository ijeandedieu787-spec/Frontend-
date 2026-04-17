import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { FileText, Building2, Calendar, Clock, CheckCircle2, XCircle } from 'lucide-react';

export default function StudentApplications() {
  const { applications } = useApp();
  const [detailId, setDetailId] = useState<number | null>(null);
  const detailApp = applications.find((a) => a.id === detailId) ?? null;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 text-primary-700">My Applications</h1>
        <p className="text-slate-600 mt-1">Track the status of all your internship applications.</p>
      </div>

      <div className="space-y-4">
        {applications.length === 0 ? (
          <div className="text-center bg-slate-50 border border-slate-200 border-dashed rounded-xl py-16 text-slate-500">
            You haven't applied to any internships yet. <br />
            <Button className="mt-4" onClick={() => window.location.href = '/internships'}>Browse Internships</Button>
          </div>
        ) : (
          applications.map(app => (
            <Card key={app.id} className="hover:border-primary-200 transition-all shadow-sm">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                  
                  {/* Left info */}
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-slate-900">{app.jobTitle}</h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600">
                      <div className="flex items-center gap-1.5 font-medium">
                        <Building2 className="h-4 w-4" /> {app.company}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-4 w-4 text-slate-400" /> Applied: {app.appliedDate}
                      </div>
                    </div>
                  </div>

                  {/* Right Status */}
                  <div className="flex items-center gap-4">
                    <div className="flex flex-col items-end">
                      <p className="text-xs text-slate-500 font-semibold uppercase mb-1">Current Status</p>
                      <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-bold ${
                        app.status === 'Accepted' ? 'bg-emerald-100 text-emerald-700' :
                        app.status === 'Pending' ? 'bg-amber-100 text-amber-700' :
                        app.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                        'bg-primary-100 text-primary-700'
                      }`}>
                        {app.status === 'Accepted' && <CheckCircle2 className="h-4 w-4" />}
                        {app.status === 'Pending' && <Clock className="h-4 w-4" />}
                        {app.status === 'Rejected' && <XCircle className="h-4 w-4" />}
                        {app.status}
                      </div>
                    </div>
                    <Button variant="outline" onClick={() => setDetailId(app.id)}>
                      <FileText className="h-4 w-4 mr-2" /> Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      <Modal
        isOpen={detailApp !== null}
        onClose={() => setDetailId(null)}
        title={detailApp ? detailApp.jobTitle : 'Application details'}
        footer={<Button onClick={() => setDetailId(null)}>Close</Button>}
      >
        {detailApp ? (
          <div className="space-y-4 text-sm text-slate-700">
            <div className="flex items-center gap-2 font-medium text-slate-900">
              <Building2 className="h-4 w-4" /> {detailApp.company}
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-slate-400" /> Applied {detailApp.appliedDate}
            </div>
            <div>
              <p className="text-xs font-semibold uppercase text-slate-500 mb-1">Status</p>
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-bold ${
                  detailApp.status === 'Accepted'
                    ? 'bg-emerald-100 text-emerald-700'
                    : detailApp.status === 'Pending'
                      ? 'bg-amber-100 text-amber-700'
                      : detailApp.status === 'Rejected'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-primary-100 text-primary-700'
                }`}
              >
                {detailApp.status}
              </span>
            </div>
            <ul className="list-disc pl-5 text-slate-600 space-y-1 text-xs">
              <li>Application submitted</li>
              <li>Company review (mock)</li>
              <li>Next steps appear here when the backend is connected</li>
            </ul>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
