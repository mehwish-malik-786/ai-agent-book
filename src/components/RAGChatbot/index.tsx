import React, { useState, FormEvent } from 'react';
import { useDocContext } from '@docusaurus/useDocContext';

interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
}

const RAGChatbot: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: 'Hello! I\'m your AI assistant for this textbook. Ask me anything about Physical AI and Humanoid Robotics.',
      role: 'assistant',
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // In a real implementation, this would connect to your RAG API
  const getResponse = async (query: string): Promise<string> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // This is a placeholder response - in the real implementation,
    // this would connect to your RAG system to retrieve relevant content
    return `Based on the textbook content, ${query} relates to concepts in Physical AI. In a full implementation, this would provide specific information from the relevant chapters.`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      role: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Get response from RAG system
      const response = await getResponse(inputValue);
      
      // Add assistant message
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: response,
        role: 'assistant',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: 'Sorry, I encountered an error processing your request. Please try again.',
        role: 'assistant',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="rag-chatbot-container" style={{ marginTop: '2rem', padding: '1rem', border: '1px solid #ccc', borderRadius: '4px' }}>
      <h3>Textbook AI Assistant</h3>
      <div className="chat-messages" style={{ maxHeight: '300px', overflowY: 'auto', marginBottom: '1rem' }}>
        {messages.map((message) => (
          <div 
            key={message.id} 
            style={{ 
              textAlign: message.role === 'user' ? 'right' : 'left', 
              marginBottom: '0.5rem' 
            }}
          >
            <span 
              style={{ 
                display: 'inline-block', 
                padding: '0.5rem 1rem', 
                borderRadius: '1rem', 
                backgroundColor: message.role === 'user' ? '#007cba' : '#f0f0f0',
                color: message.role === 'user' ? 'white' : 'black'
              }}
            >
              {message.content}
            </span>
            <div style={{ fontSize: '0.75rem', color: '#888', marginTop: '0.25rem' }}>
              {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        ))}
      </div>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex' }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ask a question about the textbook..."
          disabled={isLoading}
          style={{ 
            flex: 1, 
            padding: '0.5rem', 
            border: '1px solid #ccc', 
            borderRadius: '4px 0 0 4px' 
          }}
        />
        <button 
          type="submit" 
          disabled={isLoading || !inputValue.trim()}
          style={{ 
            padding: '0.5rem 1rem', 
            backgroundColor: isLoading ? '#ccc' : '#007cba', 
            color: 'white', 
            border: 'none', 
            borderRadius: '0 4px 4px 0',
            cursor: isLoading || !inputValue.trim() ? 'not-allowed' : 'pointer'
          }}
        >
          {isLoading ? 'Sending...' : 'Send'}
        </button>
      </form>
      <p style={{ fontSize: '0.8rem', color: '#888', marginTop: '0.5rem' }}>
        This is a prototype. In the full implementation, this will connect to a RAG system with textbook content.
      </p>
    </div>
  );
};

export default RAGChatbot;