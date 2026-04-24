import React, { useEffect, useState, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { useSelector } from 'react-redux';
import { useChat } from '../hooks/useChat';
import remarkGfm from 'remark-gfm';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, Bot, Sparkles, User, Sidebar } from 'lucide-react';

const Dashboard = () => {
  const chat = useChat();
  const [ chatInput, setChatInput ] = useState('');
  const [ isSidebarOpen, setIsSidebarOpen ] = useState(true);
  const chats = useSelector((state) => state.chat.chats);
  const currentChatId = useSelector((state) => state.chat.currentChatId);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    chat.initializeSocketConnection();
    chat.handleGetChats();
  }, [chat]);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chats, currentChatId]);

  const handleSubmitMessage = (event) => {
    event.preventDefault();
    const trimmedMessage = chatInput.trim();
    if (!trimmedMessage) return;
    
    chat.handleSendMessage({ message: trimmedMessage, chatId: currentChatId });
    setChatInput('');
  };

  const openChat = (chatId) => {
    chat.handleOpenChat(chatId, chats);
    // On mobile, close sidebar automatically after selecting chat
    if (window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }
  };

  return (
    <main className='relative flex min-h-screen w-full overflow-hidden bg-[#050505] text-white font-sans'>
      {/* Background Ambience */}
      <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }} 
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -left-[10%] -top-[20%] h-[600px] w-[600px] rounded-full bg-[#31b8c6] object-cover mix-blend-screen opacity-20 blur-[130px]"
      />
      <motion.div 
          animate={{ scale: [1, 1.5, 1], opacity: [0.15, 0.3, 0.15] }} 
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="pointer-events-none absolute -bottom-[20%] -right-[10%] h-[600px] w-[600px] rounded-full bg-[#8b5cf6] object-cover mix-blend-screen opacity-20 blur-[130px]"
      />

      <div className='relative z-10 flex h-screen w-full gap-4 p-2 md:p-4'>
        
        {/* Sidebar */}
        <AnimatePresence mode="wait">
          {isSidebarOpen && (
            <motion.aside 
                initial={{ width: 0, opacity: 0, x: -50 }}
                animate={{ width: 280, opacity: 1, x: 0 }}
                exit={{ width: 0, opacity: 0, x: -50 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className='glass-panel absolute bottom-2 left-2 top-2 z-20 flex h-[calc(100%-1rem)] shrink-0 flex-col overflow-hidden rounded-3xl p-4 md:relative md:inset-0 md:h-full md:w-72'
            >
              <div className='mb-6 flex items-center justify-between'>
                  <div className='flex items-center gap-2'>
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#31b8c6] to-[#8b5cf6]">
                          <Sparkles className="h-5 w-5 text-white" />
                      </div>
                      <h1 className='text-gradient text-xl font-bold tracking-tight'>Perplexity</h1>
                  </div>
              </div>

              <div className='messages flex-1 space-y-2 overflow-y-auto pr-1'>
                {Object.values(chats).map((chatObj, index) => (
                  <motion.button
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => openChat(chatObj.id)}
                    key={index}
                    type='button'
                    className={`group flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition-all ${
                        currentChatId === chatObj.id 
                        ? 'bg-white/10 text-white shadow-sm ring-1 ring-white/20' 
                        : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <MessageSquare className={`h-4 w-4 shrink-0 transition-colors ${currentChatId === chatObj.id ? 'text-[#31b8c6]' : 'text-zinc-500 group-hover:text-zinc-300'}`} />
                    <span className="truncate">{chatObj.title}</span>
                  </motion.button>
                ))}
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Main Chat Area */}
        <section className='relative mx-auto flex h-full w-full min-w-0 flex-1 flex-col'>
          
          {/* Topbar for mobile sidebar toggle */}
          <header className='mb-2 flex items-center p-2'>
              <button 
                  onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                  className='glass-input absolute z-30 block rounded-xl bg-transparent p-2 text-zinc-400 transition hover:bg-white/10 hover:text-white md:hidden'
              >
                  <Sidebar className="h-5 w-5" />
              </button>
              <div className='hidden md:block'>
                  <button 
                      onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                      className='rounded-xl p-2 text-zinc-400 transition hover:bg-white/10 hover:text-white'
                  >
                      <Sidebar className="h-5 w-5" />
                  </button>
              </div>
          </header>

          <div className='messages flex-1 space-y-6 overflow-y-auto px-4 pb-36 pt-4 md:px-10 lg:px-32'>
            <AnimatePresence>
                {chats[ currentChatId ]?.messages.map((message, index) => (
                    <motion.div
                        key={message.id || index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: "spring", stiffness: 200, damping: 20 }}
                        className={`flex w-full ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div className={`flex max-w-[85%] gap-4 ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                            
                            {/* Avatar */}
                            <div className="mt-1 shrink-0">
                                {message.role === 'user' ? (
                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-800 ring-1 ring-zinc-700">
                                        <User className="h-4 w-4 text-zinc-300" />
                                    </div>
                                ) : (
                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#31b8c6] to-[#8b5cf6] shadow-[0_0_10px_rgba(49,184,198,0.3)]">
                                        <Bot className="h-4 w-4 text-white" />
                                    </div>
                                )}
                            </div>

                            {/* Message Bubble */}
                            <div className={`rounded-2xl px-5 py-3.5 text-sm leading-relaxed tracking-wide md:text-base ${message.role === 'user'
                                ? 'rounded-tr-sm bg-zinc-800/90 text-white shadow-md'
                                : 'glass-panel rounded-tl-sm text-zinc-200'
                            }`}>
                                {message.role === 'user' ? (
                                    <p>{message.content}</p>
                                ) : (
                                    <ReactMarkdown
                                        components={{
                                            p: ({ children }) => <p className='mb-3 text-zinc-300 last:mb-0'>{children}</p>,
                                            ul: ({ children }) => <ul className='mb-3 space-y-1 pl-6 list-disc'>{children}</ul>,
                                            ol: ({ children }) => <ol className='mb-3 space-y-1 pl-6 list-decimal'>{children}</ol>,
                                            li: ({ children }) => <li className='text-zinc-300'>{children}</li>,
                                            code: ({ children }) => <code className='rounded-md border border-white/5 bg-black/40 px-1.5 py-0.5 font-mono text-sm text-[#31b8c6]'>{children}</code>,
                                            pre: ({ children }) => <pre className='messages mb-3 overflow-x-auto rounded-xl border border-white/5 bg-black/50 p-4 shadow-inner'>{children}</pre>,
                                            h1: ({ children }) => <h1 className='mb-2 mt-4 text-xl font-bold text-white'>{children}</h1>,
                                            h2: ({ children }) => <h2 className='mb-2 mt-4 text-lg font-semibold text-white'>{children}</h2>,
                                            h3: ({ children }) => <h3 className='mb-2 mt-3 text-md font-medium text-white'>{children}</h3>,
                                            a: ({ children, href }) => <a href={href} className='text-[#31b8c6] hover:underline'>{children}</a>,
                                        }}
                                        remarkPlugins={[remarkGfm]}
                                    >
                                        {message.content}
                                    </ReactMarkdown>
                                )}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>

          <div className='pointer-events-none absolute bottom-0 z-20 flex w-full justify-center bg-gradient-to-t from-[#050505] via-[#050505]/90 to-transparent px-4 pb-6 pt-10 md:px-10 lg:px-32'>
            <footer className='glass-input pointer-events-auto w-full max-w-4xl rounded-2xl p-2 shadow-2xl md:p-3'>
                <form onSubmit={handleSubmitMessage} className='flex items-center gap-2'>
                    <input
                        type='text'
                        value={chatInput}
                        onChange={(event) => setChatInput(event.target.value)}
                        placeholder='Message Perplexity...'
                        className='flex-1 bg-transparent px-4 py-2 text-base text-white placeholder:text-zinc-500 outline-none md:text-lg'
                    />
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        type='submit'
                        disabled={!chatInput.trim()}
                        className='group flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-[#31b8c6] to-[#8b5cf6] text-white shadow-lg transition-all hover:shadow-[0_0_15px_rgba(49,184,198,0.4)] disabled:cursor-not-allowed disabled:opacity-50'
                    >
                        <Send className='h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5' />
                    </motion.button>
                </form>
            </footer>
          </div>

        </section>
      </div>
    </main>
  );
};

export default Dashboard;