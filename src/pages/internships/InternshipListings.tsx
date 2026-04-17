import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building, MapPin, DollarSign, Clock, Search, Filter } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card, CardContent } from '../../components/ui/Card';
import { Modal } from '../../components/ui/Modal';
import { useApp } from '../../context/AppContext';

export default function InternshipListings() {  
  const { jobs, applications, getEnabledPaymentMethodLabels } = useApp();
  const navigate = useNavigate();
  const [detailJobId, setDetailJobId] = useState<number | null>(null);
  const detailJob = jobs.find((j) => j.id === detailJobId) ?? null;
  
  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<string[]>([]);

  const handleApply = () => {
    navigate('/register');
  };

  const handleFilterChange = (type: string) => {
    if (filters.includes(type)) {
      setFilters(filters.filter(f => f !== type));
    } else {
      setFilters([...filters, type]);
    }
  };

  // Filter Jobs
  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          job.company.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Quick heuristic: If filter is checked, check if job location includes the word
    const matchesLocation = filters.length === 0 || filters.some(f => {
      if (f === 'Remote') return job.location.includes('Remote');
      if (f === 'On-site') return !job.location.includes('Remote') && !job.location.includes('Hybrid');
      if (f === 'Hybrid') return job.location.includes('Hybrid');
      return true;
    });

    return matchesSearch && matchesLocation;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Find Internships</h1>
          <p className="text-slate-600 mt-1">Discover your next career-defining opportunity</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Filters Sidebar */}
        <div className="w-full lg:w-64 shrink-0 space-y-6">
          <Card>
            <CardContent className="p-5">
              <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <Filter className="h-4 w-4" /> Filters
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-slate-700 block mb-2">Search</label>
                  <div className="relative">
                    <Search className="h-4 w-4 absolute left-3 top-3.5 text-slate-400" />
                    <Input 
                      className="pl-9" 
                      placeholder="Keywords..." 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-700 block mb-2">Location Type</label>
                  <div className="space-y-2">
                    {['Remote', 'On-site', 'Hybrid'].map(type => (
                      <label key={type} className="flex items-center gap-2">
                        <input 
                          type="checkbox" 
                          className="rounded text-primary-600 border-slate-300 focus:ring-primary-500" 
                          checked={filters.includes(type)}
                          onChange={() => handleFilterChange(type)}
                        />
                        <span className="text-sm text-slate-600">{type}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Listings Grid */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredJobs.length === 0 ? (
            <div className="col-span-full py-12 text-center text-slate-500 bg-slate-50 rounded-xl border border-slate-200 border-dashed">
              No internships match your specific search criteria. Try modifying your filters!
            </div>
          ) : (
            filteredJobs.map(job => {
              const hasApplied = applications.some(app => app.jobId === job.id);
              const enabledPaymentMethods = getEnabledPaymentMethodLabels(job.company);
              
              return (
                <Card key={job.id} className="hover:border-primary-200 hover:shadow-md transition-all group">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-bold text-lg text-slate-900 group-hover:text-primary-600 transition-colors">{job.title}</h3>
                        <div className="flex items-center gap-1.5 text-slate-600 mt-1">
                          <Building className="h-4 w-4" />
                          <span className="text-sm font-medium">{job.company}</span>
                        </div>
                      </div>
                      <div className="bg-primary-50 text-primary-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                        {job.type}
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-y-2 gap-x-4 mb-6">
                      <div className="flex items-center gap-1.5 text-slate-500 text-sm">
                        <MapPin className="h-4 w-4" /> {job.location}
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-500 text-sm">
                        <DollarSign className="h-4 w-4" /> {job.stipend}
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-500 text-sm">
                        <Clock className="h-4 w-4" /> {job.posted}
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">
                        Payment methods
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {enabledPaymentMethods.map((method) => (
                          <span
                            key={method}
                            className="bg-primary-50 text-primary-700 border border-primary-100 px-2.5 py-1 rounded-full text-xs font-medium"
                          >
                            {method}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button 
                        size="sm" 
                        className="flex-1"
                        variant={hasApplied ? "secondary" : "primary"}
                        disabled={hasApplied}
                        onClick={handleApply}
                      >
                        {hasApplied ? 'Applied ✓' : 'Apply Now'}
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setDetailJobId(job.id)}
                      >
                        Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
      </div>

      <Modal
        isOpen={detailJob !== null}
        onClose={() => setDetailJobId(null)}
        title={detailJob ? detailJob.title : 'Listing details'}
        footer={<Button onClick={() => setDetailJobId(null)}>Close</Button>}
      >
        {detailJob ? (
          <div className="space-y-3 text-sm text-slate-700">
            <p>
              <span className="font-semibold text-slate-900">Company:</span> {detailJob.company}
            </p>
            <p>
              <span className="font-semibold text-slate-900">Location:</span> {detailJob.location}
            </p>
            <p>
              <span className="font-semibold text-slate-900">Type:</span> {detailJob.type}
            </p>
            <p>
              <span className="font-semibold text-slate-900">Stipend:</span> {detailJob.stipend}
            </p>
            <p>
              <span className="font-semibold text-slate-900">Posted:</span> {detailJob.posted}
            </p>
            <div>
              <p className="text-xs font-semibold uppercase text-slate-500 mb-1">Description</p>
              <p className="text-slate-600">
                {detailJob.description?.trim()
                  ? detailJob.description
                  : 'No full description was added for this listing yet. The hiring team can add responsibilities and requirements in the company dashboard.'}
              </p>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
