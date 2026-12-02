"use client";

import { useState } from "react";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

const suggestions = [
  "Find Ausbildung opportunities for me",
  "Help me write an application email",
  "Review my German CV",
  "Prepare me for an interview",
];

export default function AIAssistantPage() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      content:
        "Hello! I'm your MyAusbildung AI assistant. I can help you organize your Ausbildung journey, prepare applications and improve your chances of finding the right opportunity in Germany. What would you like to work on today?",
    },
  ]);

  const [activeChat, setActiveChat] = useState("New conversation");

  const handleSend = (text = message) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content: text,
    };

    setMessages((prev) => [...prev, userMessage]);
    setMessage("");

    // Temporary mock response
    setTimeout(() => {
      const response: Message = {
        id: Date.now() + 1,
        role: "assistant",
        content:
          "Thanks for your question! This is a demo response. Once we connect the AI backend, I will be able to analyze your profile and provide personalized guidance for your Ausbildung journey.",
      };

      setMessages((prev) => [...prev, response]);
    }, 700);
  };

  const startNewChat = () => {
    setMessages([
      {
        id: Date.now(),
        role: "assistant",
        content: "Hello! What would you like help with today?",
      },
    ]);
    setActiveChat("New conversation");
  };

  return (
    <div className='flex flex-col gap-5 h-[calc(100vh-150px)] min-h-[550px]'>
      {/* Header */}
      <div className='shrink-0'>
        <h1 className='text-2xl font-bold text-gray-900'>AI Assistant</h1>
        <p className='text-sm text-gray-500 mt-1'>
          Your personal assistant for the Ausbildung journey.
        </p>
      </div>

      {/* Main Chat Area */}
      <div className='flex flex-1 min-h-0 bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden'>
        {/* Chat Sidebar */}
        <aside className='hidden md:flex w-64 shrink-0 border-r border-gray-100 flex-col p-4'>
          <button
            onClick={startNewChat}
            className='w-full h-10 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition'
          >
            + New conversation
          </button>

          <p className='text-xs font-semibold text-gray-400 uppercase tracking-wider mt-8 mb-3'>
            Recent conversations
          </p>

          <button className='text-left px-3 py-3 rounded-lg bg-indigo-50 text-indigo-700 text-sm font-medium'>
            {activeChat}
          </button>

          <button className='text-left px-3 py-3 rounded-lg text-sm text-gray-500 hover:bg-gray-50 mt-1'>
            Application guidance
          </button>

          <button className='text-left px-3 py-3 rounded-lg text-sm text-gray-500 hover:bg-gray-50'>
            German interview practice
          </button>

          <div className='mt-auto bg-gray-50 rounded-lg p-3'>
            <p className='text-xs font-semibold text-gray-700'>AI Assistant</p>
            <p className='text-xs text-gray-400 mt-1'>
              Demo mode · AI not connected
            </p>
          </div>
        </aside>

        {/* Chat Content */}
        <div className='flex-1 flex flex-col min-w-0'>
          {/* Chat Title */}
          <div className='h-14 shrink-0 border-b border-gray-100 flex items-center px-5'>
            <div className='w-8 h-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold mr-3'>
              AI
            </div>

            <div>
              <p className='text-sm font-semibold text-gray-800'>
                MyAusbildung Assistant
              </p>
              <p className='text-xs text-gray-400'>Your personal AI guide</p>
            </div>
          </div>

          {/* Messages */}
          <div className='flex-1 overflow-y-auto p-4 sm:p-6 space-y-6'>
            {messages.map((item) => (
              <div
                key={item.id}
                className={`flex gap-3 ${
                  item.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {item.role === "assistant" && (
                  <div className='w-8 h-8 shrink-0 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold'>
                    AI
                  </div>
                )}

                <div
                  className={`max-w-[85%] sm:max-w-[75%] rounded-xl px-4 py-3 text-sm leading-6 ${
                    item.role === "user"
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-50 text-gray-700 border border-gray-100"
                  }`}
                >
                  {item.content}
                </div>

                {item.role === "user" && (
                  <div className='w-8 h-8 shrink-0 rounded-lg bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-bold'>
                    You
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Suggestions */}
          {messages.length === 1 && (
            <div className='px-4 sm:px-6 pb-4'>
              <p className='text-xs text-gray-400 mb-3'>Try asking me about:</p>

              <div className='flex flex-wrap gap-2'>
                {suggestions.map((item) => (
                  <button
                    key={item}
                    onClick={() => handleSend(item)}
                    className='text-xs px-3 py-2 rounded-lg border border-gray-200 text-gray-600 hover:border-indigo-300 hover:text-indigo-600 transition'
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className='p-4 sm:p-5 border-t border-gray-100'
          >
            <div className='flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 focus-within:border-indigo-400 transition'>
              <input
                type='text'
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder='Ask anything about your Ausbildung journey...'
                className='flex-1 min-w-0 bg-transparent outline-none text-sm text-gray-700 placeholder:text-gray-400'
              />

              <button
                type='submit'
                disabled={!message.trim()}
                className='w-9 h-9 shrink-0 rounded-lg bg-indigo-600 text-white disabled:opacity-40 hover:bg-indigo-700 transition'
              >
                ↑
              </button>
            </div>

            <p className='text-center text-xs text-gray-400 mt-3'>
              AI responses will be available after backend integration.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
