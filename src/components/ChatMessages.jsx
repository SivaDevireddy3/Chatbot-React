import { useRef, useEffect } from 'react';
import { ChatMessage } from './ChatMessage.jsx';
import './ChatMessages.jsx';

function ChatMessages({ chatMessages }) {

  if(chatMessages.length === 0) {
    return (
      <p>Welcome to the chatbot project! Send a message using the textbox below.</p>
    );
  }

  const chatMessagesRef = useRef(null);

  useEffect(() => {
    const containerElem = chatMessagesRef.current;
    if(containerElem) {
      containerElem.scrollTop = containerElem.scrollHeight;
    }
  }, [chatMessages]);

  return (
    <div className="chat-messages-container" ref={chatMessagesRef}>
    {chatMessages.map((chatMessage) => {
        return (
          <ChatMessage
            message = {chatMessage.message}
            sender = {chatMessage.sender}
            key = {chatMessage.id}
          />
        );
      })}
    </div>
  );
}

export default ChatMessages;