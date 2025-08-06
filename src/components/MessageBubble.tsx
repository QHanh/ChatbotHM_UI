import { Message } from '../types';
import { SelectableMarkdown } from './SelectableMarkdown';
import { User, MessageSquare } from 'lucide-react';

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === 'user';
  const bubbleBg = isUser ? 'bg-blue-50' : 'bg-gray-50';
  const bubbleAlign = isUser ? 'justify-end' : 'justify-start';
  const bubbleBorder = isUser ? 'rounded-br-none' : 'rounded-bl-none';

  return (
    <div className={`flex gap-4 p-4 ${bubbleAlign}`}>
      <div
        className={`flex-shrink-0 w-8 h-8 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center ${
          isUser ? 'order-2' : ''
        }`}
      >
        {isUser ? <User size={18} /> : <MessageSquare size={18} />}
      </div>
      <div className={`flex-1 ${isUser ? 'order-1' : ''}`}>
        <div className="flex items-center gap-2 mb-1">
          <span className="font-medium text-sm text-gray-900">
            {message.role === 'user' ? 'You' : 'Hoàng Mai Mobile'}
          </span>
        </div>
        <div
          className={`text-gray-800 bg-white p-3 rounded-lg shadow-sm max-w-full break-words prose prose-sm ${bubbleBg} ${bubbleBorder}`}
        >
          <SelectableMarkdown content={message.text} />
          {message.imageUrl && (
            <img
              src={message.imageUrl}
              alt="Uploaded content"
              className="mt-2 rounded-lg max-w-xs max-h-64"
            />
          )}
        </div>
      </div>
    </div>
  );
};
