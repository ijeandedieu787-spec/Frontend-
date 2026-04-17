import { useMemo, useState } from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Building2, Handshake, Link2, Send } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const EXTRA_COMPANY_NAMES = ['Bank of Kigali'];

export default function InstitutionPartners() {
  const {
    jobs,
    institutionSettings,
    partnershipRequests,
    submitPartnershipRequest,
    getCompanyContactEmail,
  } = useApp();

  const [selectedCompany, setSelectedCompany] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [mouCompany, setMouCompany] = useState<string | null>(null);

  const companyOptions = useMemo(() => {
    const fromJobs = [...new Set(jobs.map((j) => j.company))];
    return [...new Set([...fromJobs, ...EXTRA_COMPANY_NAMES])].sort((a, b) =>
      a.localeCompare(b)
    );
  }, [jobs]);

  const myRequests = partnershipRequests.filter(
    (r) => r.institutionName === institutionSettings.institutionName
  );

  const activePartners = myRequests.filter((r) => r.status === 'Accepted');
  const sortedRequests = [...myRequests].sort((a, b) => b.id - a.id);

  const handleApply = () => {
    setFormError(null);
    setFormSuccess(null);
    if (!selectedCompany) {
      setFormError('Please select a company.');
      return;
    }
    if (!message.trim()) {
      setFormError('Please add a short message describing your partnership goals.');
      return;
    }
    const ok = submitPartnershipRequest(selectedCompany, message);
    if (!ok) {
      setFormError(
        'You already have a pending or accepted partnership with this company. You can apply again only after a request is rejected.'
      );
      return;
    }
    setMessage('');
    setSelectedCompany('');
    setFormSuccess('Partnership request sent. The company will review it on their dashboard.');
    window.setTimeout(() => setFormSuccess(null), 5000);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Partner Companies</h1>
        <p className="text-slate-600 mt-1">
          Request formal partnerships (MoUs) with employers for student placements. Acting as{' '}
          <span className="font-medium text-slate-800">{institutionSettings.institutionName}</span>.
        </p>
      </div>

      <Card className="border-primary-100 bg-linear-to-br from-white to-primary-50/30">
        <CardContent className="p-6">
          <div className="flex items-start gap-3 mb-4">
            <div className="p-2.5 bg-primary-100 text-primary-600 rounded-lg">
              <Handshake className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Apply for a partnership</h2>
              <p className="text-sm text-slate-600 mt-1">
                Choose a company on the platform and send a partnership proposal. They can accept or decline from
                their company dashboard.
              </p>
            </div>
          </div>

          <div className="space-y-4 max-w-2xl">
            {formError ? (
              <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">{formError}</div>
            ) : null}
            {formSuccess ? (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
                {formSuccess}
              </div>
            ) : null}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Company</label>
              <select
                className="flex h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus-visible:outline-none focus:ring-2 focus:ring-primary-500"
                value={selectedCompany}
                onChange={(e) => setSelectedCompany(e.target.value)}
              >
                <option value="">Select a company…</option>
                {companyOptions.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Message</label>
              <textarea
                className="w-full min-h-[120px] rounded-lg border border-slate-300 p-3 text-sm focus-visible:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Describe placement goals, expected cohort size, and how you would like to collaborate…"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>
            <Button className="flex items-center gap-2" onClick={handleApply}>
              <Send className="h-4 w-4" />
              Submit partnership request
            </Button>
          </div>
        </CardContent>
      </Card>

      <div>
        <h2 className="text-xl font-bold text-slate-900 mb-4">Your partnership requests</h2>
        {sortedRequests.length === 0 ? (
          <p className="text-slate-500 bg-slate-50 p-8 rounded-xl border border-slate-200 border-dashed text-center text-sm">
            No requests yet. Use the form above to apply to a company.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3">Company</th>
                  <th className="px-4 py-3">Submitted</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Message</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sortedRequests.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50/80">
                    <td className="px-4 py-3 font-medium text-slate-900">{r.companyName}</td>
                    <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{r.submittedAt}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`text-xs font-bold px-2 py-1 rounded-md ${
                          r.status === 'Accepted'
                            ? 'bg-emerald-100 text-emerald-700'
                            : r.status === 'Pending'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {r.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600 max-w-md truncate" title={r.message}>
                      {r.message || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div>
        <h2 className="text-xl font-bold text-slate-900 mb-4">Active partners</h2>
        {activePartners.length === 0 ? (
          <p className="text-slate-500 text-sm">Accepted partnerships will appear here with contact details.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activePartners.map((partner) => {
              const contact = getCompanyContactEmail(partner.companyName);
              return (
                <Card key={partner.id} className="hover:border-primary-300 transition-colors">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-3 bg-primary-50 text-primary-600 rounded-lg">
                        <Building2 size={24} />
                      </div>
                      <span className="text-xs font-bold px-2 py-1 rounded-md bg-emerald-100 text-emerald-700">
                        Active
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 mb-1">{partner.companyName}</h3>
                    <p className="text-sm text-slate-500 mb-4 flex items-center gap-2">
                      <Link2 className="h-4 w-4" /> Since {partner.submittedAt}
                    </p>

                    <div className="pt-4 border-t border-slate-100 space-y-3">
                      <div>
                        <p className="text-xs font-semibold text-slate-400 uppercase">Primary contact</p>
                        <p className="text-sm font-medium text-slate-700">{contact ?? '—'}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={() => setMouCompany(partner.companyName)}
                        >
                          View MoU
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          disabled={!contact}
                          onClick={() => contact && (window.location.href = `mailto:${contact}`)}
                        >
                          Contact
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      <Modal
        isOpen={mouCompany !== null}
        onClose={() => setMouCompany(null)}
        title={mouCompany ? `Memorandum of Understanding — ${mouCompany}` : 'MoU'}
        footer={<Button onClick={() => setMouCompany(null)}>Close</Button>}
      >
        {mouCompany ? (
          <div className="space-y-3 text-sm text-slate-700">
            <p>
              This is a placeholder MoU summary for <strong>{mouCompany}</strong>. In production, this would show the
              signed document, renewal date, and key contacts.
            </p>
            <ul className="list-disc pl-5 text-slate-600 space-y-1">
              <li>Scope: student internships and placements</li>
              <li>Status: active (demo)</li>
              <li>Primary contact: {getCompanyContactEmail(mouCompany) ?? 'Not on file'}</li>
            </ul>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
