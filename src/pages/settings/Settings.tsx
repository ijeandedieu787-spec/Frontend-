import { useState } from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import {
  Bell,
  Lock,
  User,
  Shield,
  AlertTriangle,
  Building,
  CreditCard,
  Landmark,
  Smartphone,
  Wallet,
} from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import type { CompanyPaymentMethodKey } from '../../context/AppContext';
import { Modal } from '../../components/ui/Modal';

type Tab = 'account' | 'notifications' | 'security' | 'privacy';

const PAYMENT_METHOD_ROWS: {
  key: CompanyPaymentMethodKey;
  label: string;
  description: string;
  Icon: typeof CreditCard;
}[] = [
  {
    key: 'bankTransfer',
    label: 'Bank transfer',
    description: 'Wire transfers for stipends and reimbursements.',
    Icon: Landmark,
  },
  {
    key: 'creditDebitCard',
    label: 'Credit / debit card',
    description: 'Card payments for internship payouts.',
    Icon: CreditCard,
  },
  {
    key: 'mobileMoney',
    label: 'Mobile money',
    description: 'MTN, Airtel, and other wallet transfers.',
    Icon: Smartphone,
  },
  {
    key: 'paypal',
    label: 'PayPal',
    description: 'Cross-border and contractor-style payments.',
    Icon: Wallet,
  },
];

export default function Settings() {
  const location = useLocation();
  const role = location.pathname.split('/')[1] || 'student';
  const { companySettings, updateCompanySettings, institutionSettings, updateInstitutionSettings } = useApp();

  const [activeTab, setActiveTab] = useState<Tab>('account');
  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    smsAlerts: false,
    promotional: false,
  });
  const [companyForm, setCompanyForm] = useState(companySettings);
  const [institutionForm, setInstitutionForm] = useState(institutionSettings);
  const [accountBanner, setAccountBanner] = useState<string | null>(null);
  const [securityBanner, setSecurityBanner] = useState<string | null>(null);
  const [privacyBanner, setPrivacyBanner] = useState<string | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const toggleCompanyPaymentMethod = (key: CompanyPaymentMethodKey) => {
    setCompanyForm((prev) => ({
      ...prev,
      paymentMethods: {
        ...prev.paymentMethods,
        [key]: !prev.paymentMethods[key],
      },
    }));
  };

  const handleSaveAccount = () => {
    if (role === 'company') {
      updateCompanySettings(companyForm);
      setAccountBanner('Company profile updated successfully.');
      window.setTimeout(() => setAccountBanner(null), 4000);
      return;
    }
    if (role === 'institution') {
      updateInstitutionSettings(institutionForm);
      setAccountBanner('Institution profile updated successfully.');
      window.setTimeout(() => setAccountBanner(null), 4000);
      return;
    }
    setAccountBanner('Profile updated successfully.');
    window.setTimeout(() => setAccountBanner(null), 4000);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 capitalize">{role === 'institution' ? 'Institution Settings' : `${role} Settings`}</h1>
        <p className="text-slate-600 mt-1">Manage your account preferences and security settings.</p>
      </div>

      {accountBanner && activeTab === 'account' ? (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          {accountBanner}
        </div>
      ) : null}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Settings Navigation Sidebar */}
        <div className="md:col-span-1 space-y-2 relative">
          <button 
            onClick={() => setActiveTab('account')}
            className={`w-full flex items-center gap-3 px-4 py-3 font-medium rounded-lg transition-colors ${
              activeTab === 'account' ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            {role === 'institution' ? <Building className="h-5 w-5" /> : <User className="h-5 w-5" />} 
            Account Details
          </button>
          <button 
            onClick={() => setActiveTab('notifications')}
            className={`w-full flex items-center gap-3 px-4 py-3 font-medium rounded-lg transition-colors ${
              activeTab === 'notifications' ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <Bell className="h-5 w-5" /> Notifications
          </button>
          <button 
            onClick={() => setActiveTab('security')}
            className={`w-full flex items-center gap-3 px-4 py-3 font-medium rounded-lg transition-colors ${
              activeTab === 'security' ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <Lock className="h-5 w-5" /> Security & Password
          </button>
          <button 
            onClick={() => setActiveTab('privacy')}
            className={`w-full flex items-center gap-3 px-4 py-3 font-medium rounded-lg transition-colors ${
              activeTab === 'privacy' ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <Shield className="h-5 w-5" /> Privacy
          </button>
        </div>

        {/* Settings Form Area */}
        <div className="md:col-span-3 space-y-6">
          
          {activeTab === 'account' && (
            <Card className="animate-[fadeIn_0.2s_ease-out]">
              <CardContent className="p-6 space-y-4">
                <h2 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">Profile Information</h2>
                
                {role === 'institution' ? (
                  <>
                    <Input
                      label="Institution Name"
                      value={institutionForm.institutionName}
                      onChange={(e) =>
                        setInstitutionForm({ ...institutionForm, institutionName: e.target.value })
                      }
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input label="University Domain" defaultValue="@student.ulk.ac.rw" />
                      <Input label="Admin Email" type="email" defaultValue="admin@ulk.ac.rw" />
                    </div>
                    <Input label="Office Phone" type="tel" defaultValue="+250 788 000 000" />
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Institution Address</label>
                      <textarea className="w-full rounded-lg border border-slate-300 p-3 text-sm focus:ring-primary-500" defaultValue="Kigali, Rwanda" rows={2}></textarea>
                    </div>
                  </>
                ) : role === 'company' ? (
                  <>
                    <Input
                      label="Company Name"
                      value={companyForm.companyName}
                      onChange={(e) => setCompanyForm({ ...companyForm, companyName: e.target.value })}
                    />
                    <Input
                      label="Contact Email"
                      type="email"
                      value={companyForm.contactEmail}
                      onChange={(e) => setCompanyForm({ ...companyForm, contactEmail: e.target.value })}
                    />
                    <Input
                      label="Google Location"
                      placeholder="Paste Google Maps link or place name"
                      value={companyForm.googleLocation}
                      onChange={(e) => setCompanyForm({ ...companyForm, googleLocation: e.target.value })}
                    />
                    <p className="text-xs text-slate-500 -mt-1">
                      Tip: Paste a Google Maps URL so students can find your office quickly.
                    </p>

                    <div className="pt-2">
                      <h3 className="text-sm font-semibold text-slate-900 mb-2">Methods of payment</h3>
                      <p className="text-xs text-slate-500 mb-3">
                        Choose payment options your company supports. Applicants and schools will see these methods.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {PAYMENT_METHOD_ROWS.map(({ key, label, description, Icon }) => {
                          const enabled = companyForm.paymentMethods[key];
                          return (
                            <label
                              key={key}
                              className={`flex items-start gap-3 rounded-xl border p-3 cursor-pointer transition-colors ${
                                enabled
                                  ? 'border-primary-200 bg-primary-50/60'
                                  : 'border-slate-200 bg-white hover:border-slate-300'
                              }`}
                            >
                              <input
                                type="checkbox"
                                className="mt-1 h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                                checked={enabled}
                                onChange={() => toggleCompanyPaymentMethod(key)}
                              />
                              <div className="flex gap-2 min-w-0 flex-1">
                                <div
                                  className={`shrink-0 p-2 rounded-lg ${
                                    enabled ? 'bg-primary-100 text-primary-700' : 'bg-slate-100 text-slate-500'
                                  }`}
                                >
                                  <Icon className="h-4 w-4" />
                                </div>
                                <div className="min-w-0">
                                  <p className="font-medium text-slate-900 text-sm">{label}</p>
                                  <p className="text-xs text-slate-500 mt-0.5">{description}</p>
                                </div>
                              </div>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input label="Full Name" defaultValue="John Doe" />
                      <Input label="Email Address" type="email" defaultValue="john.doe@example.com" />
                    </div>
                    <Input label="Phone Number" type="tel" defaultValue="+1 (555) 000-0000" />
                  </>
                )}

                <div className="pt-4">
                  <Button onClick={handleSaveAccount}>Save Changes</Button>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'security' && (
            <Card className="animate-[fadeIn_0.2s_ease-out]">
              <CardContent className="p-6 space-y-4">
                <h2 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">Password Update</h2>
                {securityBanner ? (
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
                    {securityBanner}
                  </div>
                ) : null}
                <Input label="Current Password" type="password" placeholder="••••••••" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input label="New Password" type="password" placeholder="Min. 8 characters" />
                  <Input label="Confirm New Password" type="password" placeholder="Min. 8 characters" />
                </div>
                <div className="pt-4">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSecurityBanner('Password update simulated. Connect authentication to enforce real changes.');
                      window.setTimeout(() => setSecurityBanner(null), 4000);
                    }}
                  >
                    Update Password
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'notifications' && (
            <Card className="animate-[fadeIn_0.2s_ease-out]">
              <CardContent className="p-6 space-y-4">
                <h2 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">Notification Preferences</h2>
                
                <div className="space-y-4 mt-4">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="mt-1 w-4 h-4 text-primary-600 border-slate-300 rounded focus:ring-primary-500"
                      checked={notifications.emailAlerts}
                      onChange={(e) => setNotifications({...notifications, emailAlerts: e.target.checked})}
                    />
                    <div>
                      <p className="font-medium text-sm text-slate-900">Email Notifications</p>
                      <p className="text-xs text-slate-500">Receive alerts about {role === 'institution' ? 'student placements and reports' : 'new internships and application updates'}.</p>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="mt-1 w-4 h-4 text-primary-600 border-slate-300 rounded focus:ring-primary-500"
                      checked={notifications.smsAlerts}
                      onChange={(e) => setNotifications({...notifications, smsAlerts: e.target.checked})}
                    />
                    <div>
                      <p className="font-medium text-sm text-slate-900">SMS Alerts</p>
                      <p className="text-xs text-slate-500">Get time-sensitive updates sent straight to your phone.</p>
                    </div>
                  </label>

                  {role === 'institution' && (
                    <label className="flex items-start gap-3 cursor-pointer pt-4 border-t border-slate-100">
                      <input 
                        type="checkbox" 
                        defaultChecked
                        className="mt-1 w-4 h-4 text-primary-600 border-slate-300 rounded focus:ring-primary-500"
                      />
                      <div>
                        <p className="font-medium text-sm text-slate-900">Partner Request Approvals</p>
                        <p className="text-xs text-slate-500">Enable automated email workflows for new partner company sign-ups.</p>
                      </div>
                    </label>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'privacy' && (
            <div className="space-y-6 animate-[fadeIn_0.2s_ease-out]">
              <Card>
                <CardContent className="p-6 space-y-4">
                  <h2 className="text-lg font-bold text-slate-900 mb-2 border-b border-slate-100 pb-2">Data Privacy</h2>
                  {privacyBanner ? (
                    <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                      {privacyBanner}
                    </div>
                  ) : null}
                  <p className="text-sm text-slate-600">
                    Control how your information is displayed locally and globally across the CompusLink network. You can request an export of your data at any time.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setPrivacyBanner('Export requested. In production, you would receive an email when the archive is ready.');
                      window.setTimeout(() => setPrivacyBanner(null), 5000);
                    }}
                  >
                    Request Data Export
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-red-200">
                <CardContent className="p-6 space-y-2 bg-red-50/50 rounded-xl">
                  <h2 className="text-lg font-bold text-red-700 flex items-center gap-2">
                    <AlertTriangle size={20} /> Danger Zone
                  </h2>
                  <p className="text-sm text-slate-600 mb-4">
                    Permanently delete your account and all associated data. This action cannot be undone.
                  </p>
                  <Button onClick={() => setShowDeleteConfirm(true)} className="bg-red-600 hover:bg-red-700 focus:ring-red-500">
                    Delete Account
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

        </div>
      </div>
      <Modal
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        title="Delete account?"
        footer={
          <>
            <Button variant="outline" onClick={() => setShowDeleteConfirm(false)}>
              Cancel
            </Button>
            <Button
              className="bg-red-600 hover:bg-red-700 focus:ring-red-500"
              onClick={() => {
                setShowDeleteConfirm(false);
                setPrivacyBanner('Deletion flow started (demo). No data was removed.');
                window.setTimeout(() => setPrivacyBanner(null), 5000);
              }}
            >
              Yes, delete
            </Button>
          </>
        }
      >
        <p className="text-sm text-slate-700">
          This is a frontend-only demo. In production, this would require re-authentication and irreversible data removal.
        </p>
      </Modal>
    </div>
  );
}
