import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { DataTable } from '../../components/ui/DataTable';
import { Search, Building, Mail, Phone, User, Calendar, Send, CheckCircle, XCircle, Clock, MessageSquare, FileText } from 'lucide-react';

interface CollaborationRequest {
  id: string;
  type: 'school_to_company' | 'company_to_school';
  requesterName: string;
  requesterEmail: string;
  requesterType: 'school' | 'company';
  targetName: string;
  targetEmail: string;
  targetType: 'school' | 'company';
  message: string;
  proposedStartDate: string;
  internshipType: string;
  expectedInterns: number;
  status: 'pending' | 'approved' | 'rejected' | 'withdrawn';
  requestedAt: string;
  respondedAt?: string;
  responseMessage?: string;
  attachments?: string[];
}

export default function RequestCollaboration() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [selectedRequest, setSelectedRequest] = useState<CollaborationRequest | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  // Check if we're coming from company dashboard
  const companyId = searchParams.get('company');
  const isCompanyRequest = !!companyId;

  // Mock data
  const requests: CollaborationRequest[] = [
    {
      id: '1',
      type: 'school_to_company',
      requesterName: 'CompusLink University',
      requesterEmail: 'partnerships@compuslink.edu',
      requesterType: 'school',
      targetName: 'Tech Corp',
      targetEmail: 'partnerships@techcorp.com',
      targetType: 'company',
      message: 'We would like to establish a partnership for internship opportunities for our Computer Science students.',
      proposedStartDate: '2024-06-01',
      internshipType: 'Software Development',
      expectedInterns: 10,
      status: 'pending',
      requestedAt: '2024-05-10',
      attachments: ['partnership_proposal.pdf', 'internship_program.pdf']
    },
    {
      id: '2',
      type: 'company_to_school',
      requesterName: 'Business Solutions Inc',
      requesterEmail: 'hr@businesssolutions.com',
      requesterType: 'company',
      targetName: 'CompusLink University',
      targetEmail: 'careers@compuslink.edu',
      targetType: 'school',
      message: 'We are interested in recruiting finance interns for our summer program.',
      proposedStartDate: '2024-05-15',
      internshipType: 'Finance & Accounting',
      expectedInterns: 5,
      status: 'approved',
      requestedAt: '2024-04-20',
      respondedAt: '2024-04-25',
      responseMessage: 'We approve this collaboration request. Please send us the detailed internship requirements.'
    },
    {
      id: '3',
      type: 'school_to_company',
      requesterName: 'CompusLink University',
      requesterEmail: 'partnerships@compuslink.edu',
      requesterType: 'school',
      targetName: 'Innovate Labs',
      targetEmail: 'careers@innovatelabs.com',
      targetType: 'company',
      message: 'Looking for research internship opportunities for our advanced students.',
      proposedStartDate: '2024-07-01',
      internshipType: 'Research & Development',
      expectedInterns: 3,
      status: 'rejected',
      requestedAt: '2024-05-05',
      respondedAt: '2024-05-08',
      responseMessage: 'Thank you for your interest, but we are not accepting new interns at this time.'
    },
    {
      id: '4',
      type: 'company_to_school',
      requesterName: 'Data Systems Ltd',
      requesterEmail: 'recruitment@datasystems.com',
      requesterType: 'company',
      targetName: 'CompusLink University',
      targetEmail: 'careers@compuslink.edu',
      targetType: 'school',
      message: 'We would like to partner for data analytics internships.',
      proposedStartDate: '2024-06-15',
      internshipType: 'Data Analytics',
      expectedInterns: 8,
      status: 'pending',
      requestedAt: '2024-05-12'
    }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'pending', label: 'Pending' },
    { value: 'approved', label: 'Approved' },
    { value: 'rejected', label: 'Rejected' },
    { value: 'withdrawn', label: 'Withdrawn' },
  ];

  const typeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'school_to_company', label: 'School to Company' },
    { value: 'company_to_school', label: 'Company to School' },
  ];

  const internshipTypes = [
    { value: 'software-development', label: 'Software Development' },
    { value: 'data-analytics', label: 'Data Analytics' },
    { value: 'finance', label: 'Finance & Accounting' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'research', label: 'Research & Development' },
    { value: 'design', label: 'Design' },
    { value: 'consulting', label: 'Consulting' },
    { value: 'other', label: 'Other' },
  ];

  const filteredRequests = requests.filter(request => {
    const matchesSearch = request.requesterName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.targetName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.message.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
    const matchesType = typeFilter === 'all' || request.type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const handleSubmitRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSuccessMessage('Collaboration request sent successfully!');
      setShowForm(false);
      
      // Reset form
      (e.target as HTMLFormElement).reset();
    } catch (error) {
      setErrorMessage('Failed to send request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleApproveRequest = async (requestId: string) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      setSuccessMessage('Request approved successfully!');
      setShowDetails(false);
    } catch (error) {
      setErrorMessage('Failed to approve request. Please try again.');
    }
  };

  const handleRejectRequest = async (requestId: string) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      setSuccessMessage('Request rejected successfully!');
      setShowDetails(false);
    } catch (error) {
      setErrorMessage('Failed to reject request. Please try again.');
    }
  };

  const requestColumns = [
    {
      key: 'requester' as keyof CollaborationRequest,
      title: 'From',
      render: (_: any, request: CollaborationRequest) => (
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
            request.requesterType === 'school' ? 'bg-blue-100' : 'bg-green-100'
          }`}>
            {request.requesterType === 'school' ? (
              <Building className="h-4 w-4 text-blue-600" />
            ) : (
              <User className="h-4 w-4 text-green-600" />
            )}
          </div>
          <div>
            <div className="font-medium text-gray-900">{request.requesterName}</div>
            <div className="text-sm text-gray-500">{request.requesterEmail}</div>
          </div>
        </div>
      )
    },
    {
      key: 'target' as keyof CollaborationRequest,
      title: 'To',
      render: (_: any, request: CollaborationRequest) => (
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
            request.targetType === 'school' ? 'bg-blue-100' : 'bg-green-100'
          }`}>
            {request.targetType === 'school' ? (
              <Building className="h-4 w-4 text-blue-600" />
            ) : (
              <User className="h-4 w-4 text-green-600" />
            )}
          </div>
          <div>
            <div className="font-medium text-gray-900">{request.targetName}</div>
            <div className="text-sm text-gray-500">{request.targetEmail}</div>
          </div>
        </div>
      )
    },
    {
      key: 'internshipType' as keyof CollaborationRequest,
      title: 'Internship Type',
      render: (value: string) => (
        <span className="px-2 py-1 text-xs font-medium rounded-full bg-purple-100 text-purple-700">
          {value}
        </span>
      )
    },
    {
      key: 'expectedInterns' as keyof CollaborationRequest,
      title: 'Expected Interns',
      render: (value: number) => (
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-gray-400" />
          <span className="font-medium">{value}</span>
        </div>
      )
    },
    {
      key: 'proposedStartDate' as keyof CollaborationRequest,
      title: 'Start Date',
      render: (value: string) => (
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-gray-400" />
          <span>{value}</span>
        </div>
      )
    },
    {
      key: 'status' as keyof CollaborationRequest,
      title: 'Status',
      render: (value: string) => (
        <StatusBadge status={value as 'pending' | 'approved' | 'rejected' | 'withdrawn'} size="sm" />
      )
    },
    {
      key: 'requestedAt' as keyof CollaborationRequest,
      title: 'Requested',
      render: (value: string) => (
        <div className="text-sm text-gray-500">{value}</div>
      )
    },
    {
      key: 'actions' as keyof CollaborationRequest,
      title: 'Actions',
      render: (_: any, request: CollaborationRequest) => (
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setSelectedRequest(request);
              setShowDetails(true);
            }}
          >
            View Details
          </Button>
          {request.status === 'pending' && (
            <>
              <Button
                size="sm"
                onClick={() => handleApproveRequest(request.id)}
              >
                Approve
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleRejectRequest(request.id)}
              >
                Reject
              </Button>
            </>
          )}
        </div>
      )
    }
  ];

  useEffect(() => {
    if (companyId) {
      setShowForm(true);
    }
  }, [companyId]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Request Collaboration</h1>
          <p className="text-gray-600 mt-1">Manage collaboration requests between schools and companies</p>
        </div>
        <div className="flex gap-3">
          <Button onClick={() => setShowForm(true)}>
            <Send className="h-4 w-4 mr-2" />
            New Request
          </Button>
          <Button variant="outline" onClick={() => navigate('/admin/dashboard')}>
            Back to Dashboard
          </Button>
        </div>
      </div>

      {/* Success/Error Messages */}
      {successMessage && (
        <div className="p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg flex items-center gap-2">
          <CheckCircle className="h-4 w-4" />
          {successMessage}
        </div>
      )}
      
      {errorMessage && (
        <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg flex items-center gap-2">
          <XCircle className="h-4 w-4" />
          {errorMessage}
        </div>
      )}

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search requests..."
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
              label="Type"
              options={typeOptions}
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            />
            <div className="flex items-end">
              <Button variant="outline" className="w-full">
                Reset Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Requests Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            Collaboration Requests ({filteredRequests.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={filteredRequests}
            columns={requestColumns}
          />
        </CardContent>
      </Card>

      {/* New Request Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Send className="h-5 w-5" />
                Send Collaboration Request
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmitRequest} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Select
                    label="Request Type"
                    options={[
                      { value: 'school_to_company', label: 'School to Company' },
                      { value: 'company_to_school', label: 'Company to School' },
                    ]}
                    required
                  />
                  <Select
                    label="Target Organization"
                    options={[
                      { value: 'tech-corp', label: 'Tech Corp' },
                      { value: 'business-solutions', label: 'Business Solutions Inc' },
                      { value: 'innovate-labs', label: 'Innovate Labs' },
                    ]}
                    required
                  />
                </div>

                <Input
                  label="Your Name/Organization"
                  placeholder="Enter your name or organization"
                  required
                />

                <Input
                  label="Email Address"
                  type="email"
                  placeholder="your@email.com"
                  required
                />

                <Select
                  label="Internship Type"
                  options={internshipTypes}
                  required
                />

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Expected Number of Interns"
                    type="number"
                    placeholder="5"
                    min="1"
                    required
                  />
                  <Input
                    label="Proposed Start Date"
                    type="date"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describe your collaboration proposal..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Attachments (Optional)
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                    <FileText className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-500">
                      Drop files here or click to browse
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      PDF, DOC, DOCX files up to 10MB
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="submit"
                    loading={loading}
                    className="flex-1"
                  >
                    Send Request
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Request Details Modal */}
      {showDetails && selectedRequest && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  selectedRequest.requesterType === 'school' ? 'bg-blue-100' : 'bg-green-100'
                }`}>
                  {selectedRequest.requesterType === 'school' ? (
                    <Building className="h-5 w-5 text-blue-600" />
                  ) : (
                    <User className="h-5 w-5 text-green-600" />
                  )}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Collaboration Request</h2>
                  <p className="text-gray-600">ID: {selectedRequest.id}</p>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Request Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">From</h3>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        {selectedRequest.requesterType === 'school' ? (
                          <Building className="h-4 w-4 text-blue-600" />
                        ) : (
                          <User className="h-4 w-4 text-green-600" />
                        )}
                        <span className="font-medium">{selectedRequest.requesterName}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Mail className="h-4 w-4" />
                        <span>{selectedRequest.requesterEmail}</span>
                      </div>
                      <StatusBadge status={selectedRequest.requesterType as 'school' | 'company'} />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">To</h3>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        {selectedRequest.targetType === 'school' ? (
                          <Building className="h-4 w-4 text-blue-600" />
                        ) : (
                          <User className="h-4 w-4 text-green-600" />
                        )}
                        <span className="font-medium">{selectedRequest.targetName}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Mail className="h-4 w-4" />
                        <span>{selectedRequest.targetEmail}</span>
                      </div>
                      <StatusBadge status={selectedRequest.targetType as 'school' | 'company'} />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Request Details</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Status:</span>
                        <StatusBadge status={selectedRequest.status} />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Internship Type:</span>
                        <span className="font-medium">{selectedRequest.internshipType}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Expected Interns:</span>
                        <span className="font-medium">{selectedRequest.expectedInterns}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Proposed Start:</span>
                        <span className="font-medium">{selectedRequest.proposedStartDate}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Requested:</span>
                        <span className="font-medium">{selectedRequest.requestedAt}</span>
                      </div>
                      {selectedRequest.respondedAt && (
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Responded:</span>
                          <span className="font-medium">{selectedRequest.respondedAt}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Message</h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-700">{selectedRequest.message}</p>
                </div>
              </div>

              {/* Response */}
              {selectedRequest.responseMessage && (
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Response</h3>
                  <div className="bg-blue-50 rounded-lg p-4">
                    <p className="text-gray-700">{selectedRequest.responseMessage}</p>
                  </div>
                </div>
              )}

              {/* Attachments */}
              {selectedRequest.attachments && selectedRequest.attachments.length > 0 && (
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Attachments</h3>
                  <div className="space-y-2">
                    {selectedRequest.attachments.map((attachment, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-gray-600">
                        <FileText className="h-4 w-4" />
                        <span>{attachment}</span>
                        <Button size="sm" variant="outline">
                          Download
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3 pt-4 border-t">
                {selectedRequest.status === 'pending' && (
                  <>
                    <Button onClick={() => handleApproveRequest(selectedRequest.id)}>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Approve Request
                    </Button>
                    <Button variant="outline" onClick={() => handleRejectRequest(selectedRequest.id)}>
                      <XCircle className="h-4 w-4 mr-2" />
                      Reject Request
                    </Button>
                  </>
                )}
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
