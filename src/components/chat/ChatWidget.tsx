import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, 
  X, 
  Send, 
  Minimize2, 
  Maximize2,
  Users,
  Search,
  Circle
} from 'lucide-react';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Badge } from '../ui/Badge';
import type { MessagingRole } from '../../types/messaging';

interface ChatWidgetProps {
  role?: 'admin' | 'student' | 'faculty' | 'company' | 'school';
  className?: string;
}

interface ChatMessage {
  id: number;
  authorRole: MessagingRole;
  authorName: string;
  body: string;
  createdAt: string;
  isOwn: boolean;
}

interface ChatConversation {
  id: number;
  participantName: string;
  participantRole: MessagingRole;
  lastMessage?: string;
  updatedAt: string;
  unreadCount: number;
  isActive?: boolean;
}

export default function ChatWidget({ role = 'student', className = '' }: ChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [activeConversation, setActiveConversation] = useState<number | null>(null);
  const [message, setMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showConversations, setShowConversations] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Mock conversations for demo
  const [conversations, setConversations] = useState<ChatConversation[]>([
    {
      id: 1,
      participantName: 'Dr. Sarah Johnson',
      participantRole: 'institution',
      lastMessage: 'Sure, I can help you with that assignment question.',
      updatedAt: new Date(Date.now() - 300000).toISOString(),
      unreadCount: 2,
      isActive: true
    },
    {
      id: 2,
      participantName: 'Study Group - CS101',
      participantRole: 'student',
      lastMessage: 'Anyone available for study session tomorrow?',
      updatedAt: new Date(Date.now() - 3600000).toISOString(),
      unreadCount: 0
    },
    {
      id: 3,
      participantName: 'TechCorp HR',
      participantRole: 'company',
      lastMessage: 'Your internship application has been received.',
      updatedAt: new Date(Date.now() - 86400000).toISOString(),
      unreadCount: 1
    }
  ]);

  // Mock messages for active conversation
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      authorRole: 'student',
      authorName: 'You',
      body: 'Hi Dr. Johnson, I have a question about the algorithm assignment.',
      createdAt: new Date(Date.now() - 3600000).toISOString(),
      isOwn: true
    },
    {
      id: 2,
      authorRole: 'institution',
      authorName: 'Dr. Sarah Johnson',
      body: 'Hello! I\'d be happy to help. What specific part are you having trouble with?',
      createdAt: new Date(Date.now() - 1800000).toISOString(),
      isOwn: false
    },
    {
      id: 3,
      authorRole: 'student',
      authorName: 'You',
      body: 'I\'m confused about the time complexity analysis in question 3.',
      createdAt: new Date(Date.now() - 600000).toISOString(),
      isOwn: true
    },
    {
      id: 4,
      authorRole: 'institution',
      authorName: 'Dr. Sarah Johnson',
      body: 'Sure, I can help you with that assignment question.',
      createdAt: new Date(Date.now() - 300000).toISOString(),
      isOwn: false
    }
  ]);

  const totalUnreadCount = conversations.reduce((sum, conv) => sum + conv.unreadCount, 0);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!message.trim() || activeConversation === null) return;

    const newMessage: ChatMessage = {
      id: messages.length + 1,
      authorRole: role as MessagingRole,
      authorName: 'You',
      body: message,
      createdAt: new Date().toISOString(),
      isOwn: true
    };

    setMessages(prev => [...prev, newMessage]);
    setMessage('');

    // Update conversation last message
    setConversations(prev => prev.map(conv => 
      conv.id === activeConversation 
        ? { ...conv, lastMessage: message, updatedAt: new Date().toISOString() }
        : conv
    ));

    // Simulate response after delay
    setTimeout(() => {
      const responseMessage: ChatMessage = {
        id: messages.length + 2,
        authorRole: conversations.find(c => c.id === activeConversation)?.participantRole || 'student',
        authorName: conversations.find(c => c.id === activeConversation)?.participantName || 'Support',
        body: 'Thanks for your message! I\'ll get back to you soon.',
        createdAt: new Date().toISOString(),
        isOwn: false
      };
      setMessages(prev => [...prev, responseMessage]);
    }, 1000);
  };

  const handleSelectConversation = (conversationId: number) => {
    setActiveConversation(conversationId);
    setShowConversations(false);
    
    // Mark as read
    setConversations(prev => prev.map(conv => 
      conv.id === conversationId 
        ? { ...conv, unreadCount: 0 }
        : conv
    ));
  };

  const handleBackToList = () => {
    setShowConversations(true);
    setActiveConversation(null);
  };

  const formatTime = (iso: string) => {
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
  };

  const filteredConversations = conversations.filter(conv =>
    conv.participantName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeConv = conversations.find(c => c.id === activeConversation);

  if (!isOpen) {
    return (
      <div className={`fixed bottom-4 right-4 z-50 ${className}`}>
        <Button
          onClick={() => setIsOpen(true)}
          className="relative bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-lg transition-all duration-300 hover:scale-105"
        >
          <MessageSquare size={20} />
          {totalUnreadCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              {totalUnreadCount > 9 ? '9+' : totalUnreadCount}
            </span>
          )}
        </Button>
      </div>
    );
  }

  return (
    <div className={`fixed bottom-4 right-4 z-50 w-96 h-[600px] ${className}`}>
      <Card className="h-full flex flex-col shadow-2xl border border-gray-200">
        {/* Header */}
        <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageSquare size={20} />
              <h3 className="font-semibold">Campus Chat</h3>
              {totalUnreadCount > 0 && (
                <Badge variant="secondary" className="bg-white/20 text-white">
                  {totalUnreadCount}
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMinimized(!isMinimized)}
                className="text-white hover:bg-white/20 p-1"
              >
                {isMinimized ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20 p-1"
              >
                <X size={16} />
              </Button>
            </div>
          </div>
        </CardHeader>

        {!isMinimized && (
          <>
            {/* Conversations List */}
            {showConversations && (
              <div className="flex-1 flex flex-col">
                <div className="p-3 border-b border-gray-200">
                  <div className="relative">
                    <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <Input
                      placeholder="Search conversations..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-9 text-sm"
                    />
                  </div>
                </div>
                
                <div className="flex-1 overflow-y-auto">
                  {filteredConversations.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">
                      <Users size={48} className="mx-auto text-gray-400 mb-4" />
                      <p className="text-sm">No conversations found</p>
                    </div>
                  ) : (
                    <div className="divide-y divide-gray-100">
                      {filteredConversations.map((conv) => (
                        <div
                          key={conv.id}
                          onClick={() => handleSelectConversation(conv.id)}
                          className="p-3 hover:bg-gray-50 cursor-pointer transition-colors"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <p className="font-medium text-gray-900 text-sm truncate">
                                  {conv.participantName}
                                </p>
                                {conv.unreadCount > 0 && (
                                  <Badge variant="primary" size="sm">
                                    {conv.unreadCount}
                                  </Badge>
                                )}
                              </div>
                              <p className="text-xs text-gray-500 mt-1">
                                {conv.participantRole}
                              </p>
                              <p className="text-xs text-gray-600 mt-1 truncate">
                                {conv.lastMessage}
                              </p>
                            </div>
                            <p className="text-xs text-gray-400 ml-2">
                              {formatTime(conv.updatedAt)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Active Conversation */}
            {!showConversations && activeConv && (
              <div className="flex-1 flex flex-col">
                {/* Conversation Header */}
                <div className="p-3 border-b border-gray-200 bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleBackToList}
                        className="p-1"
                      >
                        <MessageSquare size={16} />
                      </Button>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">
                          {activeConv.participantName}
                        </p>
                        <p className="text-xs text-gray-500">
                          {activeConv.participantRole} · Active now
                        </p>
                      </div>
                    </div>
                    <Circle size={8} className="text-green-500 fill-current" />
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-gray-50">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.isOwn ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg px-3 py-2 text-sm ${
                          msg.isOwn
                            ? 'bg-blue-600 text-white'
                            : 'bg-white text-gray-800 border border-gray-200'
                        }`}
                      >
                        <p className="text-xs font-medium mb-1 opacity-80">
                          {msg.authorName}
                        </p>
                        <p className="whitespace-pre-wrap">{msg.body}</p>
                        <p className="text-xs opacity-70 mt-1">
                          {formatTime(msg.createdAt)}
                        </p>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>

                {/* Message Input */}
                <div className="p-3 border-t border-gray-200 bg-white">
                  <div className="flex items-end gap-2">
                    <div className="flex-1">
                      <textarea
                        className="w-full min-h-[36px] max-h-[100px] rounded-lg border border-gray-300 p-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Type a message..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSendMessage();
                          }
                        }}
                        rows={1}
                      />
                    </div>
                    <Button
                      onClick={handleSendMessage}
                      disabled={!message.trim()}
                      className="shrink-0 bg-blue-600 hover:bg-blue-700"
                    >
                      <Send size={16} />
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </Card>
    </div>
  );
}
