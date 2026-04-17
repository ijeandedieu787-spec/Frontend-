import { apiGet, apiPost, apiPut, apiDelete, ApiResponse } from './api';

// Types
export interface Message {
  id: number;
  senderId: number;
  receiverId: number;
  subject: string;
  content: string;
  attachments?: string[];
  isRead: boolean;
  createdAt: string;
  updatedAt: string;
  sender?: User;
  receiver?: User;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'student' | 'instructor' | 'admin';
}

export interface Conversation {
  id: number;
  participant: User;
  lastMessage?: Message;
  unreadCount: number;
  updatedAt: string;
}

// Message Service
export const messageService = {
  // Get all messages for current user
  getAllMessages: async (): Promise<ApiResponse<Message[]>> => {
    try {
      const response = await apiGet<Message[]>('/messages');
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to fetch messages' };
    }
  },

  // Get sent messages
  getSentMessages: async (): Promise<ApiResponse<Message[]>> => {
    try {
      const response = await apiGet<Message[]>('/messages/sent');
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to fetch sent messages' };
    }
  },

  // Get received messages
  getReceivedMessages: async (): Promise<ApiResponse<Message[]>> => {
    try {
      const response = await apiGet<Message[]>('/messages/received');
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to fetch received messages' };
    }
  },

  // Get message by ID
  getMessageById: async (messageId: number): Promise<ApiResponse<Message>> => {
    try {
      const response = await apiGet<Message>(`/messages/${messageId}`);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to fetch message' };
    }
  },

  // Send new message
  sendMessage: async (messageData: Partial<Message>): Promise<ApiResponse<Message>> => {
    try {
      const response = await apiPost<Message>('/messages', messageData);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to send message' };
    }
  },

  // Reply to message
  replyToMessage: async (messageId: number, replyData: { content: string }): Promise<ApiResponse<Message>> => {
    try {
      const response = await apiPost<Message>(`/messages/${messageId}/reply`, replyData);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to reply to message' };
    }
  },

  // Mark message as read
  markAsRead: async (messageId: number): Promise<ApiResponse<Message>> => {
    try {
      const response = await apiPut<Message>(`/messages/${messageId}/read`);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to mark message as read' };
    }
  },

  // Mark multiple messages as read
  markMultipleAsRead: async (messageIds: number[]): Promise<ApiResponse<void>> => {
    try {
      const response = await apiPut<void>('/messages/mark-read', { messageIds });
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to mark messages as read' };
    }
  },

  // Delete message
  deleteMessage: async (messageId: number): Promise<ApiResponse<void>> => {
    try {
      const response = await apiDelete<void>(`/messages/${messageId}`);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to delete message' };
    }
  },

  // Get conversations
  getConversations: async (): Promise<ApiResponse<Conversation[]>> => {
    try {
      const response = await apiGet<Conversation[]>('/messages/conversations');
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to fetch conversations' };
    }
  },

  // Get conversation with user
  getConversationWithUser: async (userId: number): Promise<ApiResponse<Message[]>> => {
    try {
      const response = await apiGet<Message[]>(`/messages/conversation/${userId}`);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to fetch conversation' };
    }
  },

  // Search messages
  searchMessages: async (query: string): Promise<ApiResponse<Message[]>> => {
    try {
      const response = await apiGet<Message[]>(`/messages/search?q=${encodeURIComponent(query)}`);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to search messages' };
    }
  },

  // Get unread count
  getUnreadCount: async (): Promise<ApiResponse<{ count: number }>> => {
    try {
      const response = await apiGet<{ count: number }>('/messages/unread-count');
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to get unread count' };
    }
  }
};

export default messageService;
