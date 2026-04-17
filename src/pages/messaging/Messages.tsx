import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { MessageSquare, Search, Send, Paperclip, Phone, Video } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import type { MessagingRole } from '../../types/messaging';

function viewerRoleFromPath(pathname: string): MessagingRole {
  if (pathname.includes('/admin/')) return 'student'; // Temporarily map to existing roles
  if (pathname.includes('/faculty/')) return 'student';
  if (pathname.includes('/student/')) return 'student';
  return 'student';
}

function formatWhen(iso: string) {
  try {
    const date = new Date(iso);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    } else if (diffDays === 1) {
      return 'Yesterday';
    } else if (diffDays < 7) {
      return date.toLocaleDateString('en-US', { weekday: 'short' });
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  } catch {
    return iso;
  }
}

const roleLabel: Record<MessagingRole, string> = {
  student: 'Student',
  company: 'Company',
  institution: 'Institution',
};

export default function Messages() {
  const location = useLocation();
  const role = viewerRoleFromPath(location.pathname);
  const { getVisibleThreads, sendThreadMessage } = useApp();
  const threads = [...getVisibleThreads(role)].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  const [activeId, setActiveId] = useState<number | null>(null);
  const [draft, setDraft] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const resolvedThreadId =
    activeId !== null && threads.some((t) => t.id === activeId) ? activeId : threads[0]?.id ?? null;
  const active = threads.find((t) => t.id === resolvedThreadId) ?? null;

  const handleSend = () => {
    if (!resolvedThreadId || !draft.trim()) return;
    sendThreadMessage(resolvedThreadId, draft, role);
    setDraft('');
  };

  const filteredThreads = threads.filter(thread => 
    thread.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Mock campus-specific conversations if no threads exist
  const campusConversations = [
    {
      id: 999,
      subject: 'CS101 Assignment Question',
      contextType: 'course' as const,
      updatedAt: new Date().toISOString(),
      messages: [
        {
          id: 1,
          authorRole: 'student' as MessagingRole,
          body: 'Hi Dr. Johnson, I have a question about the algorithm assignment.',
          createdAt: new Date(Date.now() - 3600000).toISOString(),
        },
        {
          id: 2,
          authorRole: 'institution' as MessagingRole,
          body: 'Hello! I\'d be happy to help. What specific part are you having trouble with?',
          createdAt: new Date(Date.now() - 1800000).toISOString(),
        }
      ]
    },
    {
      id: 998,
      subject: 'Study Group - Physics Lab',
      contextType: 'course' as const,
      updatedAt: new Date(Date.now() - 7200000).toISOString(),
      messages: [
        {
          id: 1,
          authorRole: 'student' as MessagingRole,
          body: 'Is anyone available to study for the physics lab tomorrow?',
          createdAt: new Date(Date.now() - 7200000).toISOString(),
        }
      ]
    }
  ];

  const displayThreads = threads.length > 0 ? filteredThreads : campusConversations;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <MessageSquare className="h-7 w-7 text-primary-600" />
            Messages
          </h1>
          <p className="text-gray-600 mt-1">
            Communicate with instructors, students, and campus staff
          </p>
        </div>
        <Button>
          <MessageSquare size={16} className="mr-2" />
          New Message
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 min-h-[600px]">
        {/* Conversations List */}
        <Card className="lg:col-span-2 overflow-hidden flex flex-col">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Conversations</CardTitle>
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Search conversations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 text-sm"
              />
            </div>
          </CardHeader>
          <CardContent className="p-0 flex flex-col flex-1 min-h-0">
            <div className="overflow-y-auto flex-1">
              {displayThreads.length === 0 ? (
                <div className="p-8 text-center">
                  <MessageSquare size={48} className="mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No conversations yet</h3>
                  <p className="text-gray-600 text-sm">Start a new message to get began</p>
                </div>
              ) : (
                <ul>
                  {displayThreads.map((t) => {
                    const unreadCount = t.messages.filter(m => m.authorRole !== role).length - 
                                     (active?.id === t.id ? 1 : 0);
                    return (
                      <li key={t.id} className="border-b border-gray-100 last:border-0">
                        <button
                          type="button"
                          onClick={() => setActiveId(t.id)}
                          className={`w-full text-left px-4 py-3 transition-colors ${
                            resolvedThreadId === t.id ? 'bg-primary-50 border-l-4 border-primary-600' : 'hover:bg-gray-50'
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <p className="font-medium text-gray-900 text-sm truncate">{t.subject}</p>
                                {unreadCount > 0 && (
                                  <Badge variant="primary" size="sm" className="shrink-0">
                                    {unreadCount}
                                  </Badge>
                                )}
                              </div>
                              <p className="text-xs text-gray-500 mt-0.5">
                                {t.contextType === 'application' ? 'Application' : 
                                 t.contextType === 'partnership' ? 'Partnership' : 'Course'} ·{' '}
                                {formatWhen(t.updatedAt)}
                              </p>
                              <p className="text-xs text-gray-600 mt-1 truncate">
                                {t.messages[t.messages.length - 1]?.body}
                              </p>
                            </div>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Message View */}
        <Card className="lg:col-span-3 flex flex-col min-h-[600px]">
          <CardContent className="p-0 flex flex-col flex-1 min-h-0">
            {!active ? (
              <div className="p-8 text-center text-gray-500">
                <MessageSquare size={48} className="mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
                <p className="text-sm">Choose a conversation from the list to start messaging</p>
              </div>
            ) : (
              <>
                {/* Conversation Header */}
                <div className="px-6 py-4 border-b border-gray-200 bg-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="font-semibold text-gray-900">{active.subject}</h2>
                      <p className="text-xs text-gray-500 mt-0.5">
                        You are messaging as <span className="font-medium text-gray-700">{roleLabel[role]}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
                        <Phone size={16} />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Video size={16} />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
                  {active.messages.map((m) => (
                    <div
                      key={m.id}
                      className={`flex ${m.authorRole === role ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[70%] rounded-lg px-4 py-2 text-sm ${
                          m.authorRole === role
                            ? 'bg-primary-600 text-white'
                            : 'bg-white text-gray-800 border border-gray-200'
                        }`}
                      >
                        <p className="text-xs font-medium mb-1 opacity-80">
                          {roleLabel[m.authorRole]}
                        </p>
                        <p className="whitespace-pre-wrap">{m.body}</p>
                        <p className="text-xs opacity-70 mt-1">{formatWhen(m.createdAt)}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Message Input */}
                <div className="p-4 border-t border-gray-200 bg-white">
                  <div className="flex items-end gap-2">
                    <Button variant="ghost" size="sm" className="shrink-0">
                      <Paperclip size={16} />
                    </Button>
                    <div className="flex-1">
                      <textarea
                        className="w-full min-h-[44px] max-h-[120px] rounded-lg border border-gray-300 p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="Type a message..."
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSend();
                          }
                        }}
                        rows={1}
                      />
                    </div>
                    <Button 
                      onClick={handleSend} 
                      disabled={!draft.trim()}
                      className="shrink-0"
                    >
                      <Send size={16} />
                    </Button>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">Press Enter to send, Shift+Enter for new line</p>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
