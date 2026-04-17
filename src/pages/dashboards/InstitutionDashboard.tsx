import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { GraduationCap, Building, BarChart, Download } from 'lucide-react';

export default function InstitutionDashboard() {
  const exportPlacementReport = () => {
    const lines = [
      'ULK Placement Summary (demo export)',
      `Generated: ${new Date().toLocaleString()}`,
      '',
      'Students Registered: 1,245',
      'Placement Rate: 84%',
      'Partner Companies: 156',
      '',
      'Recent placements (sample rows from dashboard):',
      'Sarah Jenkins | Computer Science | Google | SWE Intern | Active',
      'Michael Chen | Business Admin | Deloitte | Analyst Intern | Completed',
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'institution-placement-report.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 text-primary-700">Kigali Independent University (ULK)</h1>
          <p className="text-slate-600 mt-1">Institution Admin Dashboard • Monitor student progress and placements.</p>
        </div>
        <Button variant="outline" className="flex items-center gap-2" onClick={exportPlacementReport}>
          <Download size={18} /> Export Report
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-purple-100 text-purple-600 rounded-lg"><GraduationCap size={24} /></div>
            <div>
              <p className="text-sm font-medium text-slate-500">Students Registered</p>
              <h3 className="text-2xl font-bold text-slate-900">1,245</h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-emerald-100 text-emerald-600 rounded-lg"><BarChart size={24} /></div>
            <div>
              <p className="text-sm font-medium text-slate-500">Placement Rate</p>
              <h3 className="text-2xl font-bold text-slate-900">84%</h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-pink-100 text-pink-600 rounded-lg"><Building size={24} /></div>
            <div>
              <p className="text-sm font-medium text-slate-500">Partner Companies</p>
              <h3 className="text-2xl font-bold text-slate-900">156</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-bold text-slate-900 mb-4">Recent Placements</h2>
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 font-medium">Student Name</th>
                  <th className="px-6 py-4 font-medium">Department</th>
                  <th className="px-6 py-4 font-medium">Company</th>
                  <th className="px-6 py-4 font-medium">Role</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-900">Sarah Jenkins</td>
                  <td className="px-6 py-4 text-slate-600">Computer Science</td>
                  <td className="px-6 py-4 text-slate-600">Google</td>
                  <td className="px-6 py-4 text-slate-600">SWE Intern</td>
                  <td className="px-6 py-4"><span className="bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full text-xs font-semibold">Active</span></td>
                </tr>
                <tr className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-900">Michael Chen</td>
                  <td className="px-6 py-4 text-slate-600">Business Admin</td>
                  <td className="px-6 py-4 text-slate-600">Deloitte</td>
                  <td className="px-6 py-4 text-slate-600">Analyst Intern</td>
                  <td className="px-6 py-4"><span className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full text-xs font-semibold">Completed</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
