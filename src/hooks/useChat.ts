import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Message, Session } from '../types';
import { sendMessage } from '../utils/api';

const STORAGE_KEY = 'chat_sessions';
const CURRENT_SESSION_KEY = 'current_session_id';

export const useChat = () => {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedSessions = localStorage.getItem(STORAGE_KEY);
    const savedCurrentSessionId = localStorage.getItem(CURRENT_SESSION_KEY);
    
    if (savedSessions) {
      try {
        const parsedSessions = JSON.parse(savedSessions).map((session: any) => ({
          ...session,
          createdAt: new Date(session.createdAt),
          messages: session.messages.map((msg: any) => ({
            ...msg,
            timestamp: new Date(msg.timestamp)
          }))
        }));
        setSessions(parsedSessions);
      } catch (error) {
        console.error('Error parsing saved sessions:', error);
      }
    }
    
    if (savedCurrentSessionId) {
      setCurrentSessionId(savedCurrentSessionId);
    }
  }, []);

  // Save sessions to localStorage whenever sessions change
  useEffect(() => {
    if (sessions.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
    }
  }, [sessions]);

  // Save current session ID to localStorage whenever it changes
  useEffect(() => {
    if (currentSessionId) {
      localStorage.setItem(CURRENT_SESSION_KEY, currentSessionId);
    } else {
      localStorage.removeItem(CURRENT_SESSION_KEY);
    }
  }, [currentSessionId]);

  const createNewSession = () => {
    const newSessionId = uuidv4();
    const newSession: Session = {
      id: newSessionId,
      name: 'New Chat',
      messages: [],
    };
    setSessions((prevSessions) => [...prevSessions, newSession]);
    setCurrentSessionId(newSessionId);
  };

  const selectSession = (sessionId: string) => {
    setCurrentSessionId(sessionId);
  };

  const sendChatMessage = async (message: string, imageUrl?: string) => {
    if (!currentSessionId) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: message,
      role: 'user',
      imageUrl,
    };

    // Add user message to the current session
    setSessions((prevSessions) =>
      prevSessions.map((session) =>
        session.id === currentSessionId
          ? {
              ...session,
              messages: [...session.messages, userMessage],
              name:
                session.messages.length === 0
                  ? message.slice(0, 30) + '...'
                  : session.name,
            }
          : session
      )
    );

    setIsLoading(true);

    try {
      const response = await sendMessage({
        session_id: currentSessionId,
        message,
        model_choice: 'gemini',
        image_url: imageUrl,
      });

      const assistantMessage: Message = {
        id: Date.now().toString() + '-bot',
        text: response.reply,
        role: 'assistant',
        imageUrl: response.image_url,
      };

      // Add assistant message to the current session
      setSessions((prevSessions) =>
        prevSessions.map((session) =>
          session.id === currentSessionId
            ? { ...session, messages: [...session.messages, assistantMessage] }
            : session
        )
      );
    } catch (error) {
      console.error('Failed to send message:', error);
      // Optionally, add an error message to the chat
    } finally {
      setIsLoading(false);
    }
  };

  const getCurrentSession = () => {
    return sessions.find((session) => session.id === currentSessionId);
  };

  const deleteSession = (sessionId: string) => {
    setSessions(prev => {
      const newSessions = prev.filter(session => session.id !== sessionId);
      // Update localStorage immediately
      if (newSessions.length === 0) {
        localStorage.removeItem(STORAGE_KEY);
      }
      return newSessions;
    });
    
    if (currentSessionId === sessionId) {
      const remainingSessions = sessions.filter(session => session.id !== sessionId);
      const newCurrentSessionId = remainingSessions.length > 0 ? remainingSessions[0].id : null;
      setCurrentSessionId(newCurrentSessionId);
    }
  };

  return {
    sessions,
    currentSessionId,
    isLoading,
    createNewSession,
    selectSession,
    sendChatMessage,
    getCurrentSession,
    deleteSession,
  };
};
