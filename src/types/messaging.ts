export type MessagingRole = 'student' | 'company' | 'institution';

export interface InAppNotification {
  id: number;
  recipientRole: MessagingRole;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
  /** Deep link within dashboard, e.g. /company/applicants */
  link?: string;
  companyName?: string;
  institutionName?: string;
}

export interface ThreadMessage {
  id: number;
  authorRole: MessagingRole;
  body: string;
  createdAt: string;
}

export interface MessageThread {
  id: number;
  subject: string;
  contextType: 'application' | 'partnership';
  contextId: number;
  participantRoles: MessagingRole[];
  messages: ThreadMessage[];
  updatedAt: string;
  companyName?: string;
  institutionName?: string;
}
