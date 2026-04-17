import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { DataTable } from '../../components/ui/DataTable';
import { Search, Building, Users, TrendingUp, Mail, Phone, Globe, Filter, BarChart3, PieChart, Activity } from 'lucide-react';

interface Company {
  id: string;
  name: string;
  industry: string;
  type: 'technology' | 'finance' | 'healthcare' | 'education' | 'consulting' | 'other';
  contactPerson: string;
  email: string;
  phone: string;
  website: string;
  size: 'small' | 'medium' | 'large' | 'enterprise';
  status: 'active' | 'requested' | 'pending' | 'inactive';
  collaborationStart: string;
  totalInternships: number;
  activeInternships: number;
  completedInternships: number;
  rating: number;
  description: string;
}

interface CollaborationStats {
  totalCompanies: number;
  activeCollaborations: number;
  pendingRequests: number;
  totalInternships: number;
  completionRate: number;
}

export default function CompanyCollaborationDashboard() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [industryFilter, setIndustryFilter] = useState('all');
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  // Mock data
  const companies: Company[] = [
    {
      id: '1',
      name: 'Tech Corp',
      industry: 'Technology',
      type: 'technology',
      contactPerson: 'John Smith',
      email: 'john@techcorp.com',
      phone: '+1 (555) 123-4567',
      website: 'www.techcorp.com',
      size: 'large',
      status: 'active',
      collaborationStart: '2023-01-15',
      totalInternships: 45,
      activeInternships: 12,
      completedInternships: 33,
      rating: 4.8,
      description: 'Leading technology company specializing in software development and AI solutions.'
    },
    {
      id: '2',
      name: 'Business Solutions Inc',
      industry: 'Finance',
      type: 'finance',
      contactPerson: 'Sarah Johnson',
      email: 'sarah@businesssolutions.com',
      phone: '+1 (555) 987-6543',
      website: 'www.businesssolutions.com',
      size: 'medium',
      status: 'active',
      collaborationStart: '2023-03-20',
      totalInternships: 28,
      activeInternships: 8,
      completedInternships: 20,
      rating: 4.5,
      description: 'Financial services company offering innovative business solutions and consulting.'
    },
    {
      id: '3',
      name: 'Innovate Labs',
      industry: 'Technology',
      type: 'technology',
      contactPerson: 'Mike Wilson',
      email: 'mike@innovatelabs.com',
      phone: '+1 (555) 456-7890',
      website: 'www.innovatelabs.com',
      size: 'small',
      status: 'requested',
      collaborationStart: '',
      totalInternships: 0,
      activeInternships: 0,
      completedInternships: 0,
      rating: 0,
      description: 'Startup focused on cutting-edge research and development in emerging technologies.'
    },
    {
      id: '4',
      name: 'Data Systems Ltd',
      industry: 'Technology',
      type: 'technology',
      contactPerson: 'Emily Brown',
      email: 'emily@datasystems.com',
      phone: '+1 (555) 234-5678',
      website: 'www.datasystems.com',
      size: 'medium',
      status: 'pending',
      collaborationStart: '',
      totalInternships: 0,
      activeInternships: 0,
      completedInternships: 0,
      rating: 0,
      description: 'Data analytics and systems integration company serving various industries.'
    }
  ];

  const stats: CollaborationStats = {
    totalCompanies: companies.length,
    activeCollaborations: companies.filter(c => c.status === 'active').length,
    pendingRequests: companies.filter(c => c.status === 'pending' || c.status === 'requested').length,
    totalInternships: companies.reduce((sum, c) => sum + c.totalInternships, 0),
    completionRate: companies.length > 0 
      ? Math.round((companies.reduce((sum, c) => sum + c.completedInternships, 0) / 
          companies.reduce((sum, c) => sum + c.totalInternships, 0)) * 100) || 0
      : 0
  };

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'active', label: 'Active' },
    { value: 'requested', label: 'Requested' },
    { value: 'pending', label: 'Pending' },
    { value: 'inactive', label: 'Inactive' },
  ];

  const industryOptions = [
    { value: 'all', label: 'All Industries' },
    { value: 'technology', label: 'Technology' },
    { value: 'finance', label: 'Finance' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'education', label: 'Education' },
    { value: 'consulting', label: 'Consulting' },
    { value: 'other', label: 'Other' },
  ];

  const filteredCompanies = companies.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         company.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         company.industry.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || company.status === statusFilter;
    const matchesIndustry = industryFilter === 'all' || company.type === industryFilter;
    
    return matchesSearch && matchesStatus && matchesIndustry;
  });

  const companyColumns = [
    {
      key: 'name' as keyof Company,
      title: 'Company',
      render: (value: string, company: Company) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
            <Building className="h-5 w-5 text-primary-600" />
          </div>
          <div>
            <div className="font-medium text-gray-900">{value}</div>
            <div className="text-sm text-gray-500">{company.industry}</div>
          </div>
        </div>
      )
    },
    {
      key: 'contactPerson' as keyof Company,
      title: 'Contact Person',
      render: (value: string, company: Company) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{company.email}</div>
        </div>
      )
    },
    {
      key: 'size' as keyof Company,
      title: 'Size',
      render: (value: string) => (
        <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-700 capitalize">
          {value}
        </span>
      )
    },
    {
      key: 'internships' as keyof Company,
      title: 'Internships',
      render: (_: any, company: Company) => (
        <div className="text-center">
          <div className="font-medium text-gray-900">{company.totalInternships}</div>
          <div className="text-sm text-gray-500">
            {company.activeInternships} active, {company.completedInternships} completed
          </div>
        </div>
      )
    },
    {
      key: 'status' as keyof Company,
      title: 'Status',
      render: (value: string) => (
        <StatusBadge status={value as 'active' | 'requested' | 'pending' | 'inactive'} size="sm" />
      )
    },
    {
      key: 'rating' as keyof Company,
      title: 'Rating',
      render: (value: number) => (
        <div className="flex items-center gap-1">
          {value > 0 ? (
            <>
              <span className="font-medium text-gray-900">{value.toFixed(1)}</span>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`h-4 w-4 ${i < Math.floor(value) ? 'text-yellow-400' : 'text-gray-300'}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </>
          ) : (
            <span className="text-gray-400">—</span>
          )}
        </div>
      )
    },
    {
      key: 'actions' as keyof Company,
      title: 'Actions',
      render: (_: any, company: Company) => (
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setSelectedCompany(company);
              setShowDetails(true);
            }}
          >
            View Details
          </Button>
          {company.status === 'requested' && (
            <Button size="sm">
              Review
            </Button>
          )}
        </div>
      )
    }
  ];

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`h-4 w-4 ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
        <span className="ml-1 text-sm text-gray-600">{rating.toFixed(1)}</span>
      </div>
    );
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Company Collaboration Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage and monitor company partnerships for internships</p>
        </div>
        <div className="flex gap-3">
          <Button onClick={() => navigate('/collaboration/request')}>
            Request Collaboration
          </Button>
          <Button variant="outline" onClick={() => navigate('/admin/dashboard')}>
            Back to Dashboard
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="card-hover-lift">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                <Building className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Total Companies</p>
                <h3 className="text-2xl font-bold text-gray-900">{stats.totalCompanies}</h3>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-hover-lift">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                <Activity className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Active</p>
                <h3 className="text-2xl font-bold text-gray-900">{stats.activeCollaborations}</h3>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-hover-lift">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-amber-100 text-amber-600 rounded-lg">
                <Filter className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Pending</p>
                <h3 className="text-2xl font-bold text-gray-900">{stats.pendingRequests}</h3>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-hover-lift">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Total Internships</p>
                <h3 className="text-2xl font-bold text-gray-900">{stats.totalInternships}</h3>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-hover-lift">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-emerald-100 text-emerald-600 rounded-lg">
                <TrendingUp className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Completion Rate</p>
                <h3 className="text-2xl font-bold text-gray-900">{stats.completionRate}%</h3>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search companies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select
              label="Status"
              options={statusOptions}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            />
            <Select
              label="Industry"
              options={industryOptions}
              value={industryFilter}
              onChange={(e) => setIndustryFilter(e.target.value)}
            />
            <div className="flex items-end">
              <Button variant="outline" className="w-full">
                <Filter className="h-4 w-4 mr-2" />
                Reset Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Companies Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building className="h-5 w-5" />
            Partner Companies ({filteredCompanies.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={filteredCompanies}
            columns={companyColumns}
          />
        </CardContent>
      </Card>

      {/* Company Details Modal */}
      {showDetails && selectedCompany && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Building className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{selectedCompany.name}</h2>
                  <p className="text-gray-600">{selectedCompany.industry}</p>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Company Information</h3>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Building className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-600">Industry:</span>
                        <span className="font-medium">{selectedCompany.industry}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Users className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-600">Size:</span>
                        <span className="font-medium capitalize">{selectedCompany.size}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Globe className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-600">Website:</span>
                        <a href={`https://${selectedCompany.website}`} className="font-medium text-primary-600 hover:underline">
                          {selectedCompany.website}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Contact Information</h3>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Users className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-600">Contact Person:</span>
                        <span className="font-medium">{selectedCompany.contactPerson}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-600">Email:</span>
                        <a href={`mailto:${selectedCompany.email}`} className="font-medium text-primary-600 hover:underline">
                          {selectedCompany.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-600">Phone:</span>
                        <span className="font-medium">{selectedCompany.phone}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Collaboration Status</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Status:</span>
                        <StatusBadge status={selectedCompany.status} />
                      </div>
                      {selectedCompany.collaborationStart && (
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Started:</span>
                          <span className="font-medium">{selectedCompany.collaborationStart}</span>
                        </div>
                      )}
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Rating:</span>
                        {renderStars(selectedCompany.rating)}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Internship Statistics</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Total Internships:</span>
                        <span className="font-medium">{selectedCompany.totalInternships}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Active:</span>
                        <span className="font-medium text-green-600">{selectedCompany.activeInternships}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Completed:</span>
                        <span className="font-medium text-blue-600">{selectedCompany.completedInternships}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-medium text-gray-900 mb-2">Description</h3>
                <p className="text-gray-600">{selectedCompany.description}</p>
              </div>

              <div className="flex gap-3 pt-4 border-t">
                <Button onClick={() => navigate(`/collaboration/request?company=${selectedCompany.id}`)}>
                  Send Message
                </Button>
                <Button variant="outline" onClick={() => setShowDetails(false)}>
                  Close
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
