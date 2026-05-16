
import React, { useState, useRef, useEffect } from 'react';
import { Product, Category } from '../types';

interface AIAssistantProps {
  products: Product[];
  onNavigate: (page: string, category?: Category, productId?: string) => void;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ products, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Welcome to the Vintage Styles Salon. I am your personal shopping curator. How can I assist you today?' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsTyping(true);

    try {
      // System prompt to guide the AI
      const systemPrompt = `
        You are the Vintage Styles Concierge, a premium lifestyle and luxury shopping assistant. 
        You are sophisticated, helpful, and highly knowledgeable about our curated collections.
        
        Our current collection categories are: Electronics, Fashion, Home Decor, Sports & Gym, Beauty, Books.
        
        Available products context: ${JSON.stringify(products.slice(0, 10).map(p => ({ id: p.id, name: p.name, price: p.price, category: p.category })))}
        
        Rules:
        1. Be elegant but concise.
        2. If a user asks for recommendations, suggest products from our list.
        3. If a user wants to "see" or "go to" a category or product, include a special command tag in your response like [NAVIGATE:CATEGORY:Fashion] or [NAVIGATE:PRODUCT:product_id].
        4. Maintain the "Vintage Styles" brand voice: refined, modern, and high-end.
      `;

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error('API Key not found');
      }

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: systemPrompt + "\n\nUser: " + userMessage }]
          }]
        })
      });

      const data = await response.json();
      let aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || "I apologize, I'm having trouble connecting to my curator insights right now.";
      
      // Process navigation commands if any
      const navigateMatch = aiResponse.match(/\[NAVIGATE:(CATEGORY|PRODUCT):([^\]]+)\]/);
      if (navigateMatch) {
        const type = navigateMatch[1];
        const value = navigateMatch[2];
        aiResponse = aiResponse.replace(/\[NAVIGATE:[^\]]+\]/g, '').trim();
        
        setTimeout(() => {
          if (type === 'CATEGORY') {
            onNavigate('shop', value as Category);
          } else if (type === 'PRODUCT') {
            onNavigate('product-detail', undefined, value);
          }
        }, 1500);
      }

      setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
    } catch (error) {
      console.error('AI Error:', error);
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm currently undergoing some maintenance. Please feel free to browse our ateliers in the meantime." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-[60] w-14 h-14 bg-gray-900 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-indigo-600 transition-all duration-300 group"
      >
        {isOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <div className="relative">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
            </span>
          </div>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-28 right-8 z-[60] w-80 md:w-96 bg-white rounded-3xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden animate-fade-in touch-none">
          {/* Header */}
          <div className="bg-gray-900 p-4 text-white flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl border border-gray-700 bg-white flex items-center justify-center overflow-hidden p-0.5 shadow-inner">
              <img src="https://i.pinimg.com/736x/86/6a/ea/866aea27dee7cb02470771f4697f5390.jpg" alt="Logo" className="w-full h-full object-cover rounded-lg" />
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest">Vintage Curator</h3>
              <p className="text-[9px] text-gray-400">AI-Powered Concierge</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-grow h-96 overflow-y-auto p-4 space-y-4 no-scrollbar bg-gray-50/50">
            {messages.map((ms, idx) => (
              <div key={idx} className={`flex ${ms.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-[1.5rem] px-4 py-3 text-[11px] leading-relaxed shadow-sm ${
                  ms.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-800 border border-gray-100'
                }`}>
                  {ms.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-100 rounded-full px-4 py-2 flex space-x-1">
                  <div className="w-1 h-1 bg-gray-300 rounded-full animate-bounce"></div>
                  <div className="w-1 h-1 bg-gray-300 rounded-full animate-bounce delay-75"></div>
                  <div className="w-1 h-1 bg-gray-300 rounded-full animate-bounce delay-150"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 bg-white border-t border-gray-100">
            <div className="flex items-center space-x-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask our curator..." 
                className="flex-grow bg-gray-50 border-none rounded-full px-4 py-2 text-xs focus:ring-1 focus:ring-indigo-600/20"
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="p-2 bg-indigo-600 text-white rounded-full disabled:opacity-50 hover:bg-indigo-700 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIAssistant;
 