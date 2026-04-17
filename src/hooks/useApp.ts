import { useState } from 'react';

interface Message {
  id: number;
  authorRole: 'student' | 'company' | 'institution';
  body: string;
  createdAt: string;
}

interface Thread {
  id: number;
  subject: string;
  contextType: 'course' | 'application' | 'partnership';
  updatedAt: string;
  messages: Message[];
}

export const useApp = () => {
  const [threads, setThreads] = useState<Thread[]>([
    {
      id: 1,
      subject: 'CS101 Assignment Question',
      contextType: 'course',
      updatedAt: new Date().toISOString(),
      messages: [
        {
          id: 1,
          authorRole: 'student',
          body: 'Hi Dr. Johnson, I have a question about the algorithm assignment.',
          createdAt: new Date(Date.now() - 3600000).toISOString(),
        },
        {
          id: 2,
          authorRole: 'institution',
          body: 'Hello! I\'d be happy to help. What specific part are you having trouble with?',
          createdAt: new Date(Date.now() - 1800000).toISOString(),
        }
      ]
    }
  ]);

  const getVisibleThreads = (role: 'student' | 'company' | 'institution') => {
    return threads;
  };

  const sendThreadMessage = (threadId: number, message: string, role: 'student' | 'company' | 'institution') => {
    const newMessage: Message = {
      id: Date.now(),
      authorRole: role,
      body: message,
      createdAt: new Date().toISOString()
    };

    setThreads(prev => prev.map(thread => 
      thread.id === threadId 
        ? { ...thread, messages: [...thread.messages, newMessage], updatedAt: new Date().toISOString() }
        : thread
    ));
  };

  return {
    threads,
    getVisibleThreads,
    sendThreadMessage
  };
};

export default useApp;
