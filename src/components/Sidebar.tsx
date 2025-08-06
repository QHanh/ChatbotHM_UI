import React, { useState } from 'react';
import { Plus, MessageSquare, Trash2 } from 'lucide-react';
import { ChatSession } from '../types'; // Giả định đường dẫn này là đúng

interface SidebarProps {
  sessions: ChatSession[];
  currentSessionId: string | null;
  onNewChat: () => void;
  onSelectSession: (sessionId: string) => void;
  onDeleteChat: (chatId: string) => void;
}

// Component cho một mục trong lịch sử chat
const ChatHistoryItem: React.FC<{
  session: ChatSession;
  isActive: boolean;
  onSelect: () => void;
  onDelete: (e: React.MouseEvent) => void;
}> = ({ session, isActive, onSelect, onDelete }) => {
  const [isHovered, setIsHovered] = useState(false);

  // Lớp CSS động dựa trên trạng thái active và hover (căn lề trái)
  const itemClasses = `
    flex items-center justify-start w-full text-left p-3 rounded-lg transition-all duration-200
    ${isActive
      ? 'bg-blue-100 text-blue-800 font-semibold'
      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
    }
  `;

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <button onClick={onSelect} className={itemClasses}>
        <div className="flex items-center gap-3 min-w-0">
          <MessageSquare size={18} className={isActive ? 'text-blue-600' : 'text-gray-500'} />
          <span className="truncate text-sm">{session.title || 'Cuộc trò chuyện mới'}</span>
        </div>
      </button>
      {isHovered && (
        <button
          onClick={onDelete}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-gray-500 hover:bg-red-100 hover:text-red-600 transition-colors"
          aria-label="Xóa cuộc trò chuyện"
        >
          <Trash2 size={16} />
        </button>
      )}
    </div>
  );
};

export const Sidebar: React.FC<SidebarProps> = ({
  sessions,
  currentSessionId,
  onNewChat,
  onSelectSession,
  onDeleteChat,
}) => {
  return (
    <div className="w-72 bg-gray-50 border-r border-gray-200 flex flex-col h-full">
      {/* Header và nút Hội thoại mới */}
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Lịch sử trò chuyện</h2>
        <button
          onClick={onNewChat}
          className="w-full relative flex items-center justify-center px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 text-sm font-medium shadow-sm"
        >
          <span className="absolute left-4 top-1/2 -translate-y-1/2">
            <Plus size={18} />
          </span>
          <span>Hội thoại mới</span>
        </button>
      </div>

      {/* Lịch sử Chat */}
      <div className="flex-1 overflow-y-auto p-2">
        {sessions.length > 0 ? (
          <div className="space-y-1">
            {sessions.map((session) => (
              <ChatHistoryItem
                key={session.id}
                session={session}
                isActive={currentSessionId === session.id}
                onSelect={() => onSelectSession(session.id)}
                onDelete={(e) => {
                  e.stopPropagation(); // Ngăn không cho sự kiện click lan ra button cha
                  onDeleteChat(session.id);
                }}
              />
            ))}
          </div>
        ) : (
          // Trạng thái khi chưa có cuộc trò chuyện nào
          <div className="text-center py-10 px-4 text-gray-500 h-full flex flex-col items-center justify-center">
            <MessageSquare size={32} className="mx-auto mb-3 opacity-40" />
            <p className="text-sm font-medium">Chưa có hội thoại</p>
            <p className="text-xs mt-1">Bắt đầu trò chuyện để xem lịch sử tại đây.</p>
          </div>
        )}
      </div>
    </div>
  );
};
