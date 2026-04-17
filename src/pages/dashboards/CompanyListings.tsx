import { useState } from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { useApp } from '../../context/AppContext';
import { Briefcase, Edit, Trash2, Search, ArchiveRestore } from 'lucide-react';

export default function CompanyListings() {
  const { getCompanyJobs, removeJob, addJob, companySettings, archiveJob, restoreJob, getArchivedCompanyJobs } = useApp();
  const companyJobs = getCompanyJobs();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'All' | 'Full-time' | 'Part-time' | 'Contract' | 'Internship'>('All');
  const [editingJobId, setEditingJobId] = useState<number | null>(null);
  const [editDraft, setEditDraft] = useState({ title: '', location: '', stipend: '', type: 'Internship' as 'Full-time' | 'Part-time' | 'Contract' | 'Internship' });
  const [archiveModalOpen, setArchiveModalOpen] = useState(false);
  const archivedJobs = getArchivedCompanyJobs();

  const startEdit = (jobId: number) => {
    const job = companyJobs.find((item) => item.id === jobId);
    if (!job) return;
    setEditingJobId(jobId);
    setEditDraft({
      title: job.title,
      location: job.location,
      stipend: job.stipend,
      type: job.type,
    });
  };

  const saveEdit = () => {
    if (!editingJobId) return;
    const existing = companyJobs.find((job) => job.id === editingJobId);
    if (!existing || !editDraft.title.trim()) return;
    removeJob(editingJobId);
    // Re-create listing with updated values in current mock data model.
    // This preserves a working edit flow without introducing a new context API.
    addJob({
      title: editDraft.title.trim(),
      company: existing.company || companySettings.companyName || 'Your Company',
      location: editDraft.location.trim() || existing.location,
      stipend: editDraft.stipend.trim() || existing.stipend,
      type: editDraft.type,
    });
    setEditingJobId(null);
  };

  const filteredJobs = companyJobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.location.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'All' || job.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 text-primary-700">Manage Listings</h1>
          <p className="text-slate-600 mt-1">View, edit, or remove your internship postings.</p>
        </div>
        <Button
          type="button"
          className="flex items-center gap-2"
          variant="outline"
          onClick={() => setArchiveModalOpen(true)}
        >
          <Briefcase size={18} /> View Archive
          {archivedJobs.length > 0 && (
            <span className="ml-1 rounded-full bg-slate-200 px-2 py-0.5 text-xs font-semibold text-slate-700">
              {archivedJobs.length}
            </span>
          )}
        </Button>
      </div>

      <div className="space-y-4">
        <Card>
          <CardContent className="p-4 flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="h-4 w-4 absolute left-3 top-3.5 text-slate-400" />
              <Input
                className="pl-9"
                placeholder="Search by role or location..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select
              className="h-11 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-none focus:ring-2 focus:ring-primary-500"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as typeof typeFilter)}
            >
              <option value="All">All Types</option>
              <option value="Internship">Internship</option>
              <option value="Part-time">Part-time</option>
              <option value="Full-time">Full-time</option>
              <option value="Contract">Contract</option>
            </select>
          </CardContent>
        </Card>

        {filteredJobs.length === 0 ? (
          <div className="text-center bg-slate-50 border border-slate-200 border-dashed rounded-xl py-12 text-slate-500">
            No listings found for your current search/filter.
          </div>
        ) : (
          filteredJobs.map(job => (
            <Card key={job.id} className="hover:border-primary-200 transition-colors">
              <CardContent className="p-6 sm:flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{job.title}</h3>
                  <div className="flex gap-4 items-center text-sm text-slate-500 mt-1">
                    <span>{job.location}</span>
                    <span>•</span>
                    <span>{job.type}</span>
                    <span>•</span>
                    <span className="text-primary-600 font-medium">{job.stipend}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-2">Posted: {job.posted}</p>
                </div>
                <div className="flex items-center gap-3 mt-4 sm:mt-0">
                  <Button variant="outline" size="sm" onClick={() => startEdit(job.id)}>
                    <Edit size={16} className="mr-2" /> Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-red-600 hover:bg-red-50 hover:text-red-700 border-red-200"
                    onClick={() => archiveJob(job.id)}
                  >
                    <Trash2 size={16} className="mr-2" /> Close Listing
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      <Modal
        isOpen={archiveModalOpen}
        onClose={() => setArchiveModalOpen(false)}
        title="Archived listings"
        footer={
          <Button variant="outline" onClick={() => setArchiveModalOpen(false)}>
            Close
          </Button>
        }
      >
        {archivedJobs.length === 0 ? (
          <p className="text-sm text-slate-600 py-4">
            No closed listings yet. When you use &quot;Close Listing&quot; on an active role, it appears here. You can restore a listing to make it active again.
          </p>
        ) : (
          <ul className="divide-y divide-slate-100 rounded-lg border border-slate-200 max-h-[min(60vh,420px)] overflow-y-auto">
            {archivedJobs.map((job) => (
              <li key={job.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-semibold text-slate-900">{job.title}</p>
                  <p className="text-sm text-slate-500 mt-0.5">
                    {job.location} · {job.type} · {job.stipend}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">Originally posted: {job.posted}</p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="shrink-0"
                  onClick={() => {
                    restoreJob(job.id);
                  }}
                >
                  <ArchiveRestore size={16} className="mr-2" /> Restore
                </Button>
              </li>
            ))}
          </ul>
        )}
      </Modal>

      <Modal
        isOpen={editingJobId !== null}
        onClose={() => setEditingJobId(null)}
        title="Edit Listing"
        footer={
          <>
            <Button variant="outline" onClick={() => setEditingJobId(null)}>Cancel</Button>
            <Button onClick={saveEdit}>Save Changes</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            label="Job Title"
            value={editDraft.title}
            onChange={(e) => setEditDraft({ ...editDraft, title: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Location"
              value={editDraft.location}
              onChange={(e) => setEditDraft({ ...editDraft, location: e.target.value })}
            />
            <Input
              label="Stipend"
              value={editDraft.stipend}
              onChange={(e) => setEditDraft({ ...editDraft, stipend: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Employment Type</label>
            <select
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-none focus:ring-2 focus:ring-primary-500"
              value={editDraft.type}
              onChange={(e) => setEditDraft({ ...editDraft, type: e.target.value as typeof editDraft.type })}
            >
              <option value="Internship">Internship</option>
              <option value="Part-time">Part-time</option>
              <option value="Full-time">Full-time</option>
              <option value="Contract">Contract</option>
            </select>
          </div>
        </div>
      </Modal>
    </div>
  );
}
