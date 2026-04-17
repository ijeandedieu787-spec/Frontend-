import { createContext, useContext, useState, useEffect, useRef, ReactNode } from 'react';
import type { InAppNotification, MessageThread, MessagingRole } from '../types/messaging';

// Domain Types
export type JobType = 'Full-time' | 'Part-time' | 'Contract' | 'Internship';

export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  stipend: string;
  type: JobType;
  posted: string;
  description?: string;
}

export type AppStatus = 'Pending' | 'Reviewed' | 'Interview' | 'Accepted' | 'Rejected';

export interface Application {
  id: number;
  jobId: number;
  jobTitle: string;
  company: string;
  appliedDate: string;
  status: AppStatus;
}

export type CompanyPaymentMethodKey =
  | 'bankTransfer'
  | 'creditDebitCard'
  | 'mobileMoney'
  | 'paypal';

export type CompanyPaymentMethods = Record<CompanyPaymentMethodKey, boolean>;
export type PaymentMethodLabelMap = Record<CompanyPaymentMethodKey, string>;

const PAYMENT_METHOD_LABELS: PaymentMethodLabelMap = {
  bankTransfer: 'Bank transfer',
  creditDebitCard: 'Credit / debit card',
  mobileMoney: 'Mobile money',
  paypal: 'PayPal',
};

export interface CompanySettings {
  companyName: string;
  contactEmail: string;
  googleLocation: string;
  paymentMethods: CompanyPaymentMethods;
}

export interface InstitutionSettings {
  institutionName: string;
}

export type PartnershipRequestStatus = 'Pending' | 'Accepted' | 'Rejected';

export interface PartnershipRequest {
  id: number;
  institutionName: string;
  companyName: string;
  message: string;
  submittedAt: string;
  status: PartnershipRequestStatus;
}

interface AppContextType {
  userRole: 'student' | 'company' | 'institution';
  jobs: Job[];
  applications: Application[];
  companySettings: CompanySettings;
  institutionSettings: InstitutionSettings;
  partnershipRequests: PartnershipRequest[];
  setUserRole: (role: 'student' | 'company' | 'institution') => void;
  addJob: (job: Omit<Job, 'id' | 'posted'>) => void;
  applyToJob: (jobId: number) => void;
  getCompanyJobs: () => Job[];
  updateCompanySettings: (settings: Partial<CompanySettings>) => void;
  updateInstitutionSettings: (settings: Partial<InstitutionSettings>) => void;
  submitPartnershipRequest: (companyName: string, message: string) => boolean;
  resolvePartnershipRequest: (requestId: number, status: 'Accepted' | 'Rejected') => void;
  removeJob: (jobId: number) => void;
  archiveJob: (jobId: number) => void;
  restoreJob: (jobId: number) => void;
  getArchivedCompanyJobs: () => Job[];
  updateApplicationStatus: (applicationId: number, status: AppStatus) => void;
  getPaymentMethodsForCompany: (companyName: string) => CompanyPaymentMethods;
  getEnabledPaymentMethodLabels: (companyName: string) => string[];
  getPartnershipRequestsForCompany: (companyName: string) => PartnershipRequest[];
  getCompanyContactEmail: (companyName: string) => string | undefined;
  inAppNotifications: InAppNotification[];
  messageThreads: MessageThread[];
  getVisibleNotifications: (viewerRole: MessagingRole) => InAppNotification[];
  getVisibleThreads: (viewerRole: MessagingRole) => MessageThread[];
  markNotificationRead: (id: number) => void;
  markAllNotificationsRead: (viewerRole: MessagingRole) => void;
  sendThreadMessage: (threadId: number, body: string, authorRole: MessagingRole) => void;
}

const INITIAL_JOBS: Job[] = [
  { id: 1, title: 'Frontend Developer Intern', company: 'TechCorp', location: 'Remote', stipend: '$1500/mo', type: 'Full-time', posted: '2 days ago' },
  { id: 2, title: 'Data Science Intern', company: 'AnalyticsIO', location: 'San Francisco, CA', stipend: '$2000/mo', type: 'Part-time', posted: '5 days ago' },
  { id: 3, title: 'UX Research Intern', company: 'DesignStudio', location: 'London, UK', stipend: 'Unpaid', type: 'Part-time', posted: '1 week ago' },
  { id: 4, title: 'Backend Engineer', company: 'StartupInc', location: 'Remote', stipend: '$1800/mo', type: 'Full-time', posted: 'Just now' },
];

const INITIAL_APPLICATIONS: Application[] = [
  { id: 101, jobId: 1, jobTitle: 'Frontend Developer Intern', company: 'TechCorp', appliedDate: 'Oct 24, 2026', status: 'Pending' },
  { id: 102, jobId: 3, jobTitle: 'UX Research Intern', company: 'DesignStudio', appliedDate: 'Oct 20, 2026', status: 'Accepted' },
];

const INITIAL_COMPANY_SETTINGS: CompanySettings = {
  companyName: 'TechCorp',
  contactEmail: 'hr@techcorp.com',
  googleLocation: 'https://maps.google.com/?q=Kigali',
  paymentMethods: {
    bankTransfer: true,
    creditDebitCard: true,
    mobileMoney: true,
    paypal: false,
  },
};

const COMPANY_PAYMENT_METHODS_BY_NAME: Record<string, CompanyPaymentMethods> = {
  TechCorp: {
    bankTransfer: true,
    creditDebitCard: true,
    mobileMoney: true,
    paypal: false,
  },
  AnalyticsIO: {
    bankTransfer: true,
    creditDebitCard: false,
    mobileMoney: false,
    paypal: true,
  },
  DesignStudio: {
    bankTransfer: true,
    creditDebitCard: true,
    mobileMoney: false,
    paypal: true,
  },
  'Bank of Kigali': {
    bankTransfer: true,
    creditDebitCard: true,
    mobileMoney: true,
    paypal: false,
  },
  'Your Company': INITIAL_COMPANY_SETTINGS.paymentMethods,
};

const COMPANY_CONTACT_EMAIL: Record<string, string> = {
  TechCorp: 'hr@techcorp.com',
  AnalyticsIO: 'talent@analyticsio.com',
  DesignStudio: 'hello@designstudio.io',
  StartupInc: 'people@startupinc.com',
  'Bank of Kigali': 'interns@bk.rw',
};

const INITIAL_INSTITUTION_SETTINGS: InstitutionSettings = {
  institutionName: 'Kigali Independent University (ULK)',
};

const INITIAL_PARTNERSHIP_REQUESTS: PartnershipRequest[] = [
  {
    id: 1,
    institutionName: 'Kigali Independent University (ULK)',
    companyName: 'TechCorp',
    message: 'We would like to formalize our internship pipeline and MoU renewal.',
    submittedAt: 'Jan 12, 2024',
    status: 'Accepted',
  },
  {
    id: 2,
    institutionName: 'Kigali Independent University (ULK)',
    companyName: 'AnalyticsIO',
    message: 'Exploring data science placements for final-year students.',
    submittedAt: 'Mar 2, 2025',
    status: 'Pending',
  },
];

const STORAGE_KEY = 'compuslink-app-v1';

type PersistedSnapshot = {
  v: 1;
  userRole: 'student' | 'company' | 'institution';
  jobs: Job[];
  applications: Application[];
  companySettings: CompanySettings;
  institutionSettings: InstitutionSettings;
  partnershipRequests: PartnershipRequest[];
  archivedJobs: Job[];
  inAppNotifications: InAppNotification[];
  messageThreads: MessageThread[];
};

function mergeCompanySettings(raw: unknown): CompanySettings {
  if (!raw || typeof raw !== 'object') return INITIAL_COMPANY_SETTINGS;
  const o = raw as Record<string, unknown>;
  const pm = o.paymentMethods;
  return {
    ...INITIAL_COMPANY_SETTINGS,
    companyName: typeof o.companyName === 'string' ? o.companyName : INITIAL_COMPANY_SETTINGS.companyName,
    contactEmail: typeof o.contactEmail === 'string' ? o.contactEmail : INITIAL_COMPANY_SETTINGS.contactEmail,
    googleLocation:
      typeof o.googleLocation === 'string' ? o.googleLocation : INITIAL_COMPANY_SETTINGS.googleLocation,
    paymentMethods:
      pm && typeof pm === 'object'
        ? { ...INITIAL_COMPANY_SETTINGS.paymentMethods, ...(pm as CompanyPaymentMethods) }
        : INITIAL_COMPANY_SETTINGS.paymentMethods,
  };
}

function loadPersistedState(): Omit<PersistedSnapshot, 'v'> | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PersistedSnapshot>;
    if (parsed.v !== 1 || !Array.isArray(parsed.jobs)) return null;
    return {
      userRole:
        parsed.userRole === 'student' || parsed.userRole === 'company' || parsed.userRole === 'institution'
          ? parsed.userRole
          : 'student',
      jobs: parsed.jobs as Job[],
      applications: Array.isArray(parsed.applications) ? (parsed.applications as Application[]) : INITIAL_APPLICATIONS,
      companySettings: mergeCompanySettings(parsed.companySettings),
      institutionSettings:
        parsed.institutionSettings &&
        typeof parsed.institutionSettings === 'object' &&
        typeof (parsed.institutionSettings as InstitutionSettings).institutionName === 'string'
          ? (parsed.institutionSettings as InstitutionSettings)
          : INITIAL_INSTITUTION_SETTINGS,
      partnershipRequests: Array.isArray(parsed.partnershipRequests)
        ? (parsed.partnershipRequests as PartnershipRequest[])
        : INITIAL_PARTNERSHIP_REQUESTS,
      archivedJobs: Array.isArray(parsed.archivedJobs) ? (parsed.archivedJobs as Job[]) : [],
      inAppNotifications: Array.isArray(parsed.inAppNotifications)
        ? (parsed.inAppNotifications as InAppNotification[])
        : [],
      messageThreads: Array.isArray(parsed.messageThreads) ? (parsed.messageThreads as MessageThread[]) : [],
    };
  } catch {
    return null;
  }
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const persistedRef = useRef<ReturnType<typeof loadPersistedState>>(undefined);
  if (persistedRef.current === undefined) {
    persistedRef.current = loadPersistedState();
  }
  const persisted = persistedRef.current;

  const [userRole, setUserRole] = useState<'student' | 'company' | 'institution'>(() => persisted?.userRole ?? 'student');
  const [jobs, setJobs] = useState<Job[]>(() => persisted?.jobs ?? INITIAL_JOBS);
  const [applications, setApplications] = useState<Application[]>(() => persisted?.applications ?? INITIAL_APPLICATIONS);
  const [companySettings, setCompanySettings] = useState<CompanySettings>(
    () => persisted?.companySettings ?? INITIAL_COMPANY_SETTINGS
  );
  const [institutionSettings, setInstitutionSettings] = useState<InstitutionSettings>(
    () => persisted?.institutionSettings ?? INITIAL_INSTITUTION_SETTINGS
  );
  const [partnershipRequests, setPartnershipRequests] = useState<PartnershipRequest[]>(
    () => persisted?.partnershipRequests ?? INITIAL_PARTNERSHIP_REQUESTS
  );
  const [archivedJobs, setArchivedJobs] = useState<Job[]>(() => persisted?.archivedJobs ?? []);
  const [inAppNotifications, setInAppNotifications] = useState<InAppNotification[]>(
    () => persisted?.inAppNotifications ?? []
  );
  const [messageThreads, setMessageThreads] = useState<MessageThread[]>(() => persisted?.messageThreads ?? []);

  const jobsRef = useRef(jobs);
  jobsRef.current = jobs;

  useEffect(() => {
    const snapshot: PersistedSnapshot = {
      v: 1,
      userRole,
      jobs,
      applications,
      companySettings,
      institutionSettings,
      partnershipRequests,
      archivedJobs,
      inAppNotifications,
      messageThreads,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    } catch {
      // ignore quota / private mode
    }
  }, [
    userRole,
    jobs,
    applications,
    companySettings,
    institutionSettings,
    partnershipRequests,
    archivedJobs,
    inAppNotifications,
    messageThreads,
  ]);

  const addJob = (jobDetails: Omit<Job, 'id' | 'posted'>) => {
    setJobs((prev) => {
      const newJob: Job = {
        ...jobDetails,
        id: Math.max(0, ...prev.map((j) => j.id)) + 1,
        posted: 'Just now',
      };
      return [newJob, ...prev];
    });
  };

  const applyToJob = (jobId: number) => {
    setApplications((prevApps) => {
      if (prevApps.some((app) => app.jobId === jobId)) return prevApps;
      const job = jobsRef.current.find((j) => j.id === jobId);
      if (!job) return prevApps;
      const newApp: Application = {
        id: Math.max(0, ...prevApps.map((a) => a.id)) + 1,
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        appliedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        status: 'Pending',
      };
      const now = new Date().toISOString();
      setInAppNotifications((prevN) => {
        let id = Math.max(0, ...prevN.map((n) => n.id), 0);
        const companyNote: InAppNotification = {
          id: ++id,
          recipientRole: 'company',
          title: 'New application received',
          body: `A student applied for "${job.title}" at ${job.company}.`,
          createdAt: now,
          read: false,
          link: '/company/applicants',
          companyName: job.company,
        };
        const studentNote: InAppNotification = {
          id: ++id,
          recipientRole: 'student',
          title: 'Application sent',
          body: `Your application to ${job.company} for "${job.title}" was submitted.`,
          createdAt: now,
          read: false,
          link: '/student/applications',
        };
        return [companyNote, studentNote, ...prevN];
      });
      setMessageThreads((prevT) => {
        if (prevT.some((t) => t.contextType === 'application' && t.contextId === newApp.id)) return prevT;
        const tid = Math.max(0, ...prevT.map((t) => t.id), 0) + 1;
        const mid = Math.max(0, ...prevT.flatMap((t) => t.messages.map((m) => m.id)), 0) + 1;
        const thread: MessageThread = {
          id: tid,
          subject: `Application · ${job.title}`,
          contextType: 'application',
          contextId: newApp.id,
          participantRoles: ['student', 'company'],
          companyName: job.company,
          messages: [
            {
              id: mid,
              authorRole: 'student',
              body: `Application submitted for "${job.title}". Use this thread to follow up with ${job.company}.`,
              createdAt: now,
            },
          ],
          updatedAt: now,
        };
        return [thread, ...prevT];
      });
      return [newApp, ...prevApps];
    });
  };

  const isCompanyListing = (job: Job) =>
    job.company === 'TechCorp' ||
    job.company === 'Your Company' ||
    job.company === companySettings.companyName;

  // For mock purposes, if logged in as company, we treat "TechCorp" as their company.
  const getCompanyJobs = () => {
    return jobs.filter((job) => isCompanyListing(job));
  };

  const getArchivedCompanyJobs = () => {
    return archivedJobs.filter((job) => isCompanyListing(job));
  };

  const updateCompanySettings = (settings: Partial<CompanySettings>) => {
    setCompanySettings((prev) => ({ ...prev, ...settings }));
  };

  const updateInstitutionSettings = (settings: Partial<InstitutionSettings>) => {
    setInstitutionSettings((prev) => ({ ...prev, ...settings }));
  };

  const submitPartnershipRequest = (companyName: string, message: string) => {
    const institutionName = institutionSettings.institutionName;
    const blocked = partnershipRequests.some(
      (r) =>
        r.institutionName === institutionName &&
        r.companyName === companyName &&
        (r.status === 'Pending' || r.status === 'Accepted')
    );
    if (blocked) {
      return false;
    }
    const newReq: PartnershipRequest = {
      id: Math.max(0, ...partnershipRequests.map((r) => r.id)) + 1,
      institutionName,
      companyName,
      message: message.trim(),
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      status: 'Pending',
    };
    const now = new Date().toISOString();
    const preview = message.trim().slice(0, 280) || 'New partnership request.';
    setPartnershipRequests((prev) => [newReq, ...prev]);
    setInAppNotifications((prevN) => {
      let id = Math.max(0, ...prevN.map((n) => n.id), 0);
      return [
        {
          id: ++id,
          recipientRole: 'company',
          title: `Partnership request from ${institutionName}`,
          body: preview,
          createdAt: now,
          read: false,
          link: '/company/dashboard',
          companyName,
          institutionName,
        },
        {
          id: ++id,
          recipientRole: 'institution',
          title: 'Partnership request sent',
          body: `Your request to ${companyName} was submitted.`,
          createdAt: now,
          read: false,
          link: '/institution/partners',
          companyName,
          institutionName,
        },
        ...prevN,
      ];
    });
    setMessageThreads((prevT) => {
      const tid = Math.max(0, ...prevT.map((t) => t.id), 0) + 1;
      const mid = Math.max(0, ...prevT.flatMap((t) => t.messages.map((m) => m.id)), 0) + 1;
      const thread: MessageThread = {
        id: tid,
        subject: `Partnership · ${institutionName} × ${companyName}`,
        contextType: 'partnership',
        contextId: newReq.id,
        participantRoles: ['institution', 'company'],
        companyName,
        institutionName,
        messages: [
          {
            id: mid,
            authorRole: 'institution',
            body: message.trim() || '(No message body.)',
            createdAt: now,
          },
        ],
        updatedAt: now,
      };
      return [thread, ...prevT];
    });
    return true;
  };

  const resolvePartnershipRequest = (requestId: number, status: 'Accepted' | 'Rejected') => {
    setPartnershipRequests((prev) => {
      const req = prev.find((r) => r.id === requestId);
      const next = prev.map((r) => (r.id === requestId ? { ...r, status } : r));
      if (req) {
        const now = new Date().toISOString();
        setInAppNotifications((prevN) => {
          let id = Math.max(0, ...prevN.map((n) => n.id), 0);
          return [
            {
              id: ++id,
              recipientRole: 'company',
              title: `Partnership ${status}`,
              body: `Your partnership request with ${req.institutionName} was ${status.toLowerCase()}.`,
              createdAt: now,
              read: false,
              link: '/company/dashboard',
              companyName: req.companyName,
              institutionName: req.institutionName,
            },
            {
              id: ++id,
              recipientRole: 'institution',
              title: `Partnership ${status}`,
              body: `The request with ${req.companyName} was ${status.toLowerCase()}.`,
              createdAt: now,
              read: false,
              link: '/institution/partners',
              companyName: req.companyName,
              institutionName: req.institutionName,
            },
            ...prevN,
          ];
        });
        setMessageThreads((prevT) => {
          const mid = Math.max(0, ...prevT.flatMap((x) => x.messages.map((m) => m.id)), 0) + 1;
          return prevT.map((t) => {
            if (t.contextType !== 'partnership' || t.contextId !== requestId) return t;
            return {
              ...t,
              updatedAt: now,
              messages: [
                ...t.messages,
                {
                  id: mid,
                  authorRole: 'institution',
                  body: `Partnership request marked as ${status}.`,
                  createdAt: now,
                },
              ],
            };
          });
        });
      }
      return next;
    });
  };

  const getPartnershipRequestsForCompany = (companyName: string) => {
    return partnershipRequests.filter((r) => r.companyName === companyName);
  };

  const getCompanyContactEmail = (companyName: string) => {
    if (companyName === companySettings.companyName || companyName === 'Your Company') {
      return companySettings.contactEmail;
    }
    return COMPANY_CONTACT_EMAIL[companyName];
  };

  const removeJob = (jobId: number) => {
    setJobs((prev) => prev.filter((job) => job.id !== jobId));
    setArchivedJobs((prev) => prev.filter((job) => job.id !== jobId));
    // Remove orphaned applications tied to deleted listing.
    setApplications((prev) => prev.filter((app) => app.jobId !== jobId));
  };

  const archiveJob = (jobId: number) => {
    setJobs((prevJobs) => {
      const job = prevJobs.find((j) => j.id === jobId);
      if (!job || !isCompanyListing(job)) return prevJobs;
      setArchivedJobs((prevArch) => [...prevArch, job]);
      return prevJobs.filter((j) => j.id !== jobId);
    });
    setApplications((prev) => prev.filter((app) => app.jobId !== jobId));
  };

  const restoreJob = (jobId: number) => {
    setArchivedJobs((prevArch) => {
      const job = prevArch.find((j) => j.id === jobId);
      if (!job || !isCompanyListing(job)) return prevArch;
      setJobs((prevJobs) =>
        prevJobs.some((j) => j.id === jobId) ? prevJobs : [job, ...prevJobs]
      );
      return prevArch.filter((j) => j.id !== jobId);
    });
  };

  const updateApplicationStatus = (applicationId: number, status: AppStatus) => {
    setApplications((prev) => {
      const app = prev.find((a) => a.id === applicationId);
      const next = prev.map((a) => (a.id === applicationId ? { ...a, status } : a));
      if (app && app.status !== status) {
        const now = new Date().toISOString();
        setInAppNotifications((prevN) => {
          let id = Math.max(0, ...prevN.map((n) => n.id), 0);
          return [
            {
              id: ++id,
              recipientRole: 'student',
              title: 'Application status update',
              body: `"${app.jobTitle}" at ${app.company} is now: ${status}.`,
              createdAt: now,
              read: false,
              link: '/student/applications',
              companyName: app.company,
            },
            {
              id: ++id,
              recipientRole: 'company',
              title: 'Application status updated',
              body: `You set "${app.jobTitle}" to ${status}.`,
              createdAt: now,
              read: false,
              link: '/company/applicants',
              companyName: app.company,
            },
            ...prevN,
          ];
        });
        setMessageThreads((prevT) => {
          const mid = Math.max(0, ...prevT.flatMap((x) => x.messages.map((m) => m.id)), 0) + 1;
          return prevT.map((t) => {
            if (t.contextType !== 'application' || t.contextId !== applicationId) return t;
            return {
              ...t,
              updatedAt: now,
              messages: [
                ...t.messages,
                {
                  id: mid,
                  authorRole: 'company',
                  body: `Application status updated to: ${status}.`,
                  createdAt: now,
                },
              ],
            };
          });
        });
      }
      return next;
    });
  };

  const getVisibleNotifications = (viewerRole: MessagingRole) => {
    return inAppNotifications.filter((n) => {
      if (n.recipientRole !== viewerRole) return false;
      if (viewerRole === 'company') {
        return !n.companyName || n.companyName === companySettings.companyName;
      }
      if (viewerRole === 'institution') {
        return !n.institutionName || n.institutionName === institutionSettings.institutionName;
      }
      return true;
    });
  };

  const getVisibleThreads = (viewerRole: MessagingRole) => {
    return messageThreads.filter((t) => {
      if (!t.participantRoles.includes(viewerRole)) return false;
      if (viewerRole === 'company') {
        return !t.companyName || t.companyName === companySettings.companyName;
      }
      if (viewerRole === 'institution') {
        return !t.institutionName || t.institutionName === institutionSettings.institutionName;
      }
      return true;
    });
  };

  const markNotificationRead = (id: number) => {
    setInAppNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = (viewerRole: MessagingRole) => {
    setInAppNotifications((prev) =>
      prev.map((n) => {
        if (n.recipientRole !== viewerRole) return n;
        if (viewerRole === 'company' && n.companyName && n.companyName !== companySettings.companyName) return n;
        if (
          viewerRole === 'institution' &&
          n.institutionName &&
          n.institutionName !== institutionSettings.institutionName
        )
          return n;
        return { ...n, read: true };
      })
    );
  };

  const sendThreadMessage = (threadId: number, body: string, authorRole: MessagingRole) => {
    const trimmed = body.trim();
    if (!trimmed) return;
    setMessageThreads((prev) => {
      const mid = Math.max(0, ...prev.flatMap((t) => t.messages.map((m) => m.id)), 0) + 1;
      const now = new Date().toISOString();
      return prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              updatedAt: now,
              messages: [...t.messages, { id: mid, authorRole, body: trimmed, createdAt: now }],
            }
          : t
      );
    });
  };

  const getPaymentMethodsForCompany = (companyName: string) => {
    if (companyName === companySettings.companyName || companyName === 'Your Company') {
      return companySettings.paymentMethods;
    }
    return COMPANY_PAYMENT_METHODS_BY_NAME[companyName] ?? INITIAL_COMPANY_SETTINGS.paymentMethods;
  };

  const getEnabledPaymentMethodLabels = (companyName: string) => {
    const paymentMethods = getPaymentMethodsForCompany(companyName);
    return (Object.keys(PAYMENT_METHOD_LABELS) as CompanyPaymentMethodKey[])
      .filter((key) => paymentMethods[key])
      .map((key) => PAYMENT_METHOD_LABELS[key]);
  };

  return (
    <AppContext.Provider
      value={{
        userRole,
        setUserRole,
        jobs,
        applications,
        companySettings,
        institutionSettings,
        partnershipRequests,
        addJob,
        applyToJob,
        getCompanyJobs,
        updateCompanySettings,
        updateInstitutionSettings,
        submitPartnershipRequest,
        resolvePartnershipRequest,
        removeJob,
        archiveJob,
        restoreJob,
        getArchivedCompanyJobs,
        updateApplicationStatus,
        getPaymentMethodsForCompany,
        getEnabledPaymentMethodLabels,
        getPartnershipRequestsForCompany,
        getCompanyContactEmail,
        inAppNotifications,
        messageThreads,
        getVisibleNotifications,
        getVisibleThreads,
        markNotificationRead,
        markAllNotificationsRead,
        sendThreadMessage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
