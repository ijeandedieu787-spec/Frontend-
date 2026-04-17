import { useState } from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Download, Building2, Users, FileText } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const PARTNER_COMPANIES = [
  { 
    id: 1, 
    name: "TechCorp", 
    industry: "Software & Technology", 
    activeInterns: 12, 
    totalStudentsTaken: 45, 
    currentStudents: ["Sarah Jenkins", "Alain Niyomugabo"] 
  },
  { 
    id: 2, 
    name: "Bank of Kigali", 
    industry: "Finance", 
    activeInterns: 20, 
    totalStudentsTaken: 110, 
    currentStudents: ["Claire Mutesi", "Jean Paul", "Emmanuel N."] 
  },
  { 
    id: 3, 
    name: "AnalyticsIO", 
    industry: "Data Science", 
    activeInterns: 8, 
    totalStudentsTaken: 22, 
    currentStudents: ["Alice Johnson"] 
  },
  { 
    id: 4, 
    name: "DesignStudio", 
    industry: "Design & UX", 
    activeInterns: 3, 
    totalStudentsTaken: 15, 
    currentStudents: ["Grace Mulisa", "Kevin Kamanzi"] 
  }
];

export default function InstitutionReports() {
  const { getEnabledPaymentMethodLabels } = useApp();
  const totalActiveInterns = PARTNER_COMPANIES.reduce((sum, c) => sum + c.activeInterns, 0);
  const [selectedCompanyId, setSelectedCompanyId] = useState<number | null>(null);
  const selectedCompany = PARTNER_COMPANIES.find((c) => c.id === selectedCompanyId) ?? null;

  const downloadReport = () => {
    const lines = [
      'CompusLink Partnership Report',
      `Generated: ${new Date().toLocaleString()}`,
      '',
      ...PARTNER_COMPANIES.map((c) => `${c.name} | Industry: ${c.industry} | Active interns: ${c.activeInterns} | All-time hires: ${c.totalStudentsTaken}`),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'partnership-report.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Partnership & Placement Reports</h1>
          <p className="text-slate-600 mt-1">Detailed overview of partner companies and currently placed students.</p>
        </div>
        <Button className="flex items-center gap-2" onClick={downloadReport}>
          <Download size={18} /> Download Full Report
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-primary-50 border-primary-200">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 bg-white text-primary-600 rounded-lg shadow-sm"><Building2 size={24} /></div>
            <div>
              <p className="text-sm font-medium text-slate-600">Active Partners</p>
              <h3 className="text-2xl font-bold text-slate-900">{PARTNER_COMPANIES.length}</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-emerald-50 border-emerald-200">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 bg-white text-emerald-600 rounded-lg shadow-sm"><Users size={24} /></div>
            <div>
              <p className="text-sm font-medium text-slate-600">Active Interns</p>
              <h3 className="text-2xl font-bold text-slate-900">{totalActiveInterns}</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">Partner Companies Breakdown</h2>
        {PARTNER_COMPANIES.map(company => (
          (() => {
            const enabledPaymentMethods = getEnabledPaymentMethodLabels(company.name);
            return (
          <Card key={company.id} className="overflow-hidden hover:border-primary-200 transition-colors">
            <div className="p-0 sm:flex items-stretch border-l-4 border-l-primary-500">
              
              {/* Left Column: Company Stats */}
              <div className="p-6 bg-slate-50 sm:w-1/3 border-b sm:border-b-0 sm:border-r border-slate-200 flex flex-col justify-center">
                <h3 className="text-lg font-bold text-slate-900">{company.name}</h3>
                <p className="text-sm font-medium text-primary-600 mb-4">{company.industry}</p>
                
                <div className="flex gap-6 mt-auto">
                  <div>
                    <p className="text-2xl font-bold text-slate-900">{company.activeInterns}</p>
                    <p className="text-xs font-semibold text-slate-500 uppercase">Active Interns</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-900">{company.totalStudentsTaken}</p>
                    <p className="text-xs font-semibold text-slate-500 uppercase">All-time Hires</p>
                  </div>
                </div>
              </div>

              {/* Right Column: Currently Placed Students */}
              <div className="p-6 flex-1">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-semibold text-slate-900 flex items-center gap-2">
                    <Users className="h-4 w-4 text-slate-400" />
                    Currently Placed Students
                  </h4>
                  <Button variant="ghost" size="sm" onClick={() => setSelectedCompanyId(company.id)}>
                    <FileText className="h-4 w-4 mr-2" /> View Details
                  </Button>
                </div>

                <div className="mb-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">
                    Payment methods
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {enabledPaymentMethods.map((method) => (
                      <span
                        key={`${company.id}-${method}`}
                        className="bg-primary-50 text-primary-700 border border-primary-100 px-2.5 py-1 rounded-full text-xs font-medium"
                      >
                        {method}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {company.currentStudents.map((student, idx) => (
                    <span key={idx} className="bg-white border border-slate-200 text-slate-700 px-3 py-1.5 rounded-lg text-sm shadow-sm flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                      {student}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </Card>
            );
          })()
        ))}
      </div>

      <Modal
        isOpen={selectedCompany !== null}
        onClose={() => setSelectedCompanyId(null)}
        title={selectedCompany ? `${selectedCompany.name} Placement Details` : 'Placement Details'}
        footer={<Button onClick={() => setSelectedCompanyId(null)}>Close</Button>}
      >
        {selectedCompany ? (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg bg-slate-50 p-3">
                <p className="text-slate-500">Industry</p>
                <p className="font-semibold text-slate-900">{selectedCompany.industry}</p>
              </div>
              <div className="rounded-lg bg-slate-50 p-3">
                <p className="text-slate-500">Active Interns</p>
                <p className="font-semibold text-slate-900">{selectedCompany.activeInterns}</p>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 mb-2">Current Students</p>
              <ul className="space-y-2">
                {selectedCompany.currentStudents.map((student) => (
                  <li key={student} className="text-sm text-slate-700 rounded-md border border-slate-200 px-3 py-2">
                    {student}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
