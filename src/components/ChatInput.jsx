import { useState } from "react";
import { Chatbot } from "supersimpledev";
import './ChatInput.css';

export function ChatInput({ chatMessages, setChatMessages}) {

  const [inputText, setInputText] = useState('');

  function saveInputText(event) {
    setInputText(event.target.value);
  }

  function usingEnter(event) {
    if(event.key === 'Enter') {
      sendMessage();
    }
    if(event.key === 'Escape') {
      setInputText('');
    }
  }

  async function sendMessage() {
      const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: 'user',
        id: crypto.randomUUID()
      }
    ];

    setChatMessages(newChatMessages);
    setInputText('Loading..');

    const response = await Chatbot.getResponse(inputText);
    setChatMessages([
      ...newChatMessages,
      {
        message: response,
        sender: 'robot',
        id: crypto.randomUUID()
      }
    ])
    setInputText('');
  }

  return (
    <div className="chat-input-container">
      <input
        className = "chat-input"
        placeholder="Send a message to Chatbot" 
        size="30"
        onChange={saveInputText}
        onKeyDown={usingEnter}
        value={inputText}
      />
      <button className="send-button" onClick={sendMessage}>Send</button>
    </div>
  );
}