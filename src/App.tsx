import { Sidebar } from './components/Sidebar';
import { ChatWindow } from './components/ChatWindow';
import { useChat } from './hooks/useChat';
import { useEffect, useState } from 'react';

type PendingMessage = {
  text: string;
  imageUrl?: string;
};

function App() {
  const {
    sessions,
    currentSessionId,
    isLoading,
    createNewSession,
    selectSession,
    sendChatMessage,
    getCurrentSession,
    deleteSession,
  } = useChat();

  const [pendingMessage, setPendingMessage] = useState<PendingMessage | null>(
    null
  );

  const currentSession = getCurrentSession();

  useEffect(() => {
    if (pendingMessage && currentSessionId) {
      sendChatMessage(pendingMessage.text, pendingMessage.imageUrl);
      setPendingMessage(null);
    }
  }, [currentSessionId, pendingMessage, sendChatMessage]);

  const handleNewChat = () => {
    createNewSession();
  };

  const handleSendMessage = (message: string, imageUrl?: string) => {
    if (!currentSessionId) {
      setPendingMessage({ text: message, imageUrl });
      createNewSession();
    } else {
      sendChatMessage(message, imageUrl);
    }
  };

  return (
    <div className="h-screen bg-gray-50 flex">
      <Sidebar
        sessions={sessions}
        currentSessionId={currentSessionId}
        onNewChat={handleNewChat}
        onSelectSession={selectSession}
        onDeleteChat={deleteSession}
      />
      
      <ChatWindow
        messages={currentSession?.messages || []}
        onSendMessage={handleSendMessage}
        isLoading={isLoading}
        hasActiveSession={!!currentSessionId}
      />
    </div>
  );
}

export default App;


