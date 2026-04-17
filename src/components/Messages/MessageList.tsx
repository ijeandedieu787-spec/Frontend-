import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Modal } from '../ui/Modal';
import { 
  MessageSquare, 
  Send,
  Reply,
  Trash2,
  Search,
  User,
  Mail,
  Check,
  CheckCheck,
  Plus,
  Eye
} from 'lucide-react';
import { messageService } from '../../services';
import { useAuth } from '../../hooks/useAuth';
import type { Message, Conversation } from '../../services';

interface MessageListProps {
  showSent?: boolean;
  showConversations?: boolean;
}

const MessageList: React.FC<MessageListProps> = ({ 
  showSent = false,
  showConversations = false 
}) => {
  const {} = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showComposeModal, setShowComposeModal] = useState(false);
  const [composeData, setComposeData] = useState({
    receiverId: 0,
    subject: '',
    content: ''
  });
  const [replyingTo, setReplyingTo] = useState<number | null>(null);
  const [replyMessage, setReplyMessage] = useState('');

  useEffect(() => {
    loadMessages();
  }, [showSent, showConversations]);

  const loadMessages = async () => {
    try {
      setLoading(true);
      let response;
      
      if (showConversations) {
        response = await messageService.getConversations();
        if (response.success && response.data) {
          setConversations(response.data as Conversation[]);
        }
      } else if (showSent) {
        response = await messageService.getSentMessages();
        if (response.success && response.data) {
          setMessages(response.data as Message[]);
        }
      } else {
        response = await messageService.getReceivedMessages();
        if (response.success && response.data) {
          setMessages(response.data as Message[]);
        }
      }
    } catch (err: any) {
      setError(err.error || 'Failed to load messages');
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async () => {
    if (!composeData.receiverId || !composeData.subject.trim() || !composeData.content.trim()) {
      setError('Please fill in all fields');
      return;
    }

    try {
      const response = await messageService.sendMessage(composeData);
      if (response.success) {
        setShowComposeModal(false);
        setComposeData({ receiverId: 0, subject: '', content: '' });
        loadMessages();
      }
    } catch (err: any) {
      setError(err.error || 'Failed to send message');
    }
  };

  const handleMarkAsRead = async (messageId: number) => {
    try {
      const response = await messageService.markAsRead(messageId);
      if (response.success) {
        loadMessages();
      }
    } catch (err: any) {
      setError(err.error || 'Failed to mark message as read');
    }
  };

  const handleDelete = async (messageId: number) => {
    if (!confirm('Are you sure you want to delete this message?')) return;
    
    try {
      const response = await messageService.deleteMessage(messageId);
      if (response.success) {
        loadMessages();
      }
    } catch (err: any) {
      setError(err.error || 'Failed to delete message');
    }
  };

  const handleReply = (messageId: number) => {
    setReplyingTo(messageId);
    setReplyMessage('');
  };

  const handleSendReply = async () => {
    if (!replyingTo || !replyMessage.trim()) return;

    try {
      // For now, we'll simulate sending a reply
      // In a real implementation, you would call messageService.sendReply
      const message = messages.find(m => m.id === replyingTo);
      if (message) {
        const replyData = {
          receiverId: message.sender?.id || 0,
          subject: `Re: ${message.subject}`,
          content: replyMessage
        };
        
        const response = await messageService.sendMessage(replyData);
        if (response.success) {
          setReplyingTo(null);
          setReplyMessage('');
          loadMessages();
        }
      }
    } catch (err: any) {
      setError(err.error || 'Failed to send reply');
    }
  };



  const filteredMessages = messages.filter(message =>
    message.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
    message.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (message.sender?.name || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredConversations = conversations.filter(conversation =>
    conversation.participant.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusIcon = (isRead: boolean) => {
    return isRead ? (
      <CheckCheck className="h-4 w-4 text-gray-400" />
    ) : (
      <Check className="h-4 w-4 text-blue-500" />
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            {showConversations ? 'Conversations' : showSent ? 'Sent Messages' : 'Inbox'}
          </h2>
          <p className="text-gray-600">
            {showConversations 
              ? 'Your message conversations'
              : showSent 
              ? 'Messages you have sent'
              : 'Messages you have received'
            }
          </p>
        </div>
        
        {!showConversations && (
          <Button onClick={() => setShowComposeModal(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Compose
          </Button>
        )}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          placeholder={showConversations ? "Search conversations..." : "Search messages..."}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
          {error}
        </div>
      )}

      {/* Messages List */}
      {!showConversations && (
        <div className="space-y-4">
          {filteredMessages.length === 0 ? (
            <div className="text-center py-12">
              <Mail className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No messages found</h3>
              <p className="mt-1 text-sm text-gray-500">
                {searchQuery ? 'Try adjusting your search terms' : 'No messages in your inbox'}
              </p>
            </div>
          ) : (
            filteredMessages.map((message) => (
              <Card key={message.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3">
                      <div className="shrink-0">
                        <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                          <User className="h-5 w-5 text-indigo-600" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium text-gray-900">
                            {message.sender?.name || 'Unknown Sender'}
                          </h3>
                          {getStatusIcon(message.isRead)}
                          {!message.isRead && !showSent && (
                            <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                              New
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{message.sender?.email}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">
                        {new Date(message.createdAt).toLocaleDateString()}
                      </p>
                      <p className="text-xs text-gray-400">
                        {new Date(message.createdAt).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                  <h4 className="font-medium text-gray-900 mb-2">{message.subject}</h4>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {message.content}
                  </p>
                  
                  {/* Reply Input Section */}
                  {replyingTo === message.id && (
                    <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-start gap-2 mb-2">
                        <Reply className="h-4 w-4 text-blue-600 mt-0.5" />
                        <span className="text-sm font-medium text-blue-900">
                          Replying to {message.sender?.name}
                        </span>
                      </div>
                      <textarea
                        className="w-full min-h-[80px] rounded-lg border border-blue-300 p-3 text-sm focus:ring-blue-500 focus:border-blue-500 bg-white"
                        placeholder="Type your reply..."
                        value={replyMessage}
                        onChange={(e) => setReplyMessage(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSendReply();
                          }
                        }}
                      />
                      <div className="flex justify-end gap-2 mt-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setReplyingTo(null)}
                        >
                          Cancel
                        </Button>
                        <Button
                          size="sm"
                          onClick={handleSendReply}
                          disabled={!replyMessage.trim()}
                        >
                          <Send className="h-3 w-3 mr-1" />
                          Send Reply
                        </Button>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {!showSent && !message.isRead && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleMarkAsRead(message.id)}
                        >
                          <Eye className="h-3 w-3 mr-1" />
                          Mark as Read
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleReply(message.id)}
                      >
                        <Reply className="h-3 w-3 mr-1" />
                        Reply
                      </Button>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(message.id)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}

      {/* Conversations List */}
      {showConversations && (
        <div className="space-y-4">
          {filteredConversations.length === 0 ? (
            <div className="text-center py-12">
              <MessageSquare className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No conversations found</h3>
              <p className="mt-1 text-sm text-gray-500">
                {searchQuery ? 'Try adjusting your search terms' : 'Start a new conversation'}
              </p>
            </div>
          ) : (
            filteredConversations.map((conversation) => (
              <Card key={conversation.id} className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center">
                        <User className="h-6 w-6 text-indigo-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">
                          {conversation.participant.name}
                        </h3>
                        <p className="text-sm text-gray-600">{conversation.participant.email}</p>
                        {conversation.lastMessage && (
                          <p className="text-sm text-gray-500 mt-1 line-clamp-1">
                            {conversation.lastMessage.subject}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      {conversation.unreadCount > 0 && (
                        <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full mb-2">
                          {conversation.unreadCount} unread
                        </span>
                      )}
                      <p className="text-sm text-gray-500">
                        {new Date(conversation.updatedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}

      {/* Compose Message Modal */}
      <Modal
        isOpen={showComposeModal}
        onClose={() => setShowComposeModal(false)}
        title="Compose Message"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowComposeModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleSendMessage}>
              <Send className="h-4 w-4 mr-2" />
              Send
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Recipient
            </label>
            <select
              value={composeData.receiverId}
              onChange={(e) => setComposeData(prev => ({ ...prev, receiverId: parseInt(e.target.value) }))}
              className="w-full rounded-lg border border-gray-300 p-2 text-sm"
            >
              <option value="">Select recipient...</option>
              {/* This would be populated with actual users */}
              <option value="1">John Doe</option>
              <option value="2">Jane Smith</option>
            </select>
          </div>
          
          <Input
            label="Subject"
            value={composeData.subject}
            onChange={(e) => setComposeData(prev => ({ ...prev, subject: e.target.value }))}
            placeholder="Enter message subject"
          />
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Message
            </label>
            <textarea
              value={composeData.content}
              onChange={(e) => setComposeData(prev => ({ ...prev, content: e.target.value }))}
              className="w-full h-32 rounded-lg border border-gray-300 p-3 text-sm focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Type your message here..."
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default MessageList;
