import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, ChevronRight, Menu, X, BookOpen, Code, Terminal, Zap, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SECTIONS } from './content';
import { MarkdownRenderer } from './components/MarkdownRenderer';
import { chatbotService } from './services/geminiService';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type Message = { role: 'user' | 'bot'; text: string };

export default function App() {
  const [activeSection, setActiveSection] = useState(SECTIONS[0].id);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', text: "Hello! I'm the Chatbot Architect AI. I've been trained on the entire guide you see here. Ask me anything about NLP, Transformers, or how to build your own bot!" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsLoading(true);

    try {
      // Prepare history for Gemini
      const history = messages.slice(1).map(m => ({
        role: m.role === 'user' ? 'user' as const : 'model' as const,
        parts: [{ text: m.text }]
      }));

      const response = await chatbotService.sendMessage(userMsg, history);
      setMessages(prev => [...prev, { role: 'bot', text: response || "I'm sorry, I couldn't generate a response." }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: 'bot', text: "I encountered an error while connecting to the AI. Please check your API key configuration." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const currentSection = SECTIONS.find(s => s.id === activeSection) || SECTIONS[0];

  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-emerald-500/30">
      {/* Sidebar */}
      <AnimatePresence mode="wait">
        {isSidebarOpen && (
          <motion.aside
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            className="w-72 border-r border-zinc-800 bg-zinc-900/50 flex flex-col z-50"
          >
            <div className="p-6 border-b border-zinc-800 flex items-center gap-3">
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-black">
                <Bot size={20} />
              </div>
              <h1 className="font-bold text-lg tracking-tight">Architect</h1>
            </div>
            
            <nav className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
              {SECTIONS.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={cn(
                    "w-full text-left px-4 py-3 rounded-xl text-sm transition-all flex items-center justify-between group",
                    activeSection === section.id 
                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" 
                      : "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200"
                  )}
                >
                  <span className="truncate">{section.title}</span>
                  <ChevronRight size={14} className={cn(
                    "transition-transform",
                    activeSection === section.id ? "rotate-90 opacity-100" : "opacity-0 group-hover:opacity-100"
                  )} />
                </button>
              ))}
            </nav>

            <div className="p-4 border-t border-zinc-800">
              <div className="bg-zinc-800/50 rounded-xl p-4 text-xs text-zinc-500 leading-relaxed">
                <p>Masterclass v1.0</p>
                <p>© 2026 AI/ML Engineer Guide</p>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Header */}
        <header className="h-16 border-b border-zinc-800 flex items-center justify-between px-6 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-zinc-800 rounded-lg transition-colors text-zinc-400"
            >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className="flex items-center gap-2 text-sm font-medium text-zinc-400">
              <BookOpen size={16} />
              <span>Tutorial</span>
              <ChevronRight size={14} />
              <span className="text-zinc-100">{currentSection.title}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-full text-xs font-mono text-zinc-400">
              <Terminal size={12} />
              <span>Python 3.10</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 p-[1px]">
              <div className="w-full h-full rounded-full bg-zinc-950 flex items-center justify-center overflow-hidden">
                <img src="https://picsum.photos/seed/user/32/32" alt="User" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="max-w-4xl mx-auto px-8 py-12">
            <motion.div
              key={activeSection}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              <MarkdownRenderer content={currentSection.content} />

              {/* Interactive Demo Section */}
              {activeSection === 'demo' && (
                <div className="mt-12 border border-zinc-800 rounded-2xl overflow-hidden bg-zinc-900/30 flex flex-col h-[500px] shadow-2xl">
                  <div className="p-4 border-b border-zinc-800 bg-zinc-900/50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Live Simulation</span>
                    </div>
                    <div className="flex gap-1">
                      <div className="w-3 h-3 rounded-full bg-zinc-700" />
                      <div className="w-3 h-3 rounded-full bg-zinc-700" />
                      <div className="w-3 h-3 rounded-full bg-zinc-700" />
                    </div>
                  </div>
                  
                  <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
                    {messages.map((msg, i) => (
                      <motion.div
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        key={i}
                        className={cn(
                          "flex gap-3 max-w-[85%]",
                          msg.role === 'user' ? "ml-auto flex-row-reverse" : ""
                        )}
                      >
                        <div className={cn(
                          "w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center",
                          msg.role === 'bot' ? "bg-emerald-500 text-black" : "bg-zinc-800 text-zinc-400"
                        )}>
                          {msg.role === 'bot' ? <Bot size={16} /> : <User size={16} />}
                        </div>
                        <div className={cn(
                          "p-4 rounded-2xl text-sm leading-relaxed",
                          msg.role === 'bot' 
                            ? "bg-zinc-800 text-zinc-100 rounded-tl-none" 
                            : "bg-emerald-500 text-black font-medium rounded-tr-none"
                        )}>
                          {msg.role === 'bot' ? (
                            <div className="prose prose-invert prose-sm max-w-none">
                              <MarkdownRenderer content={msg.text} />
                            </div>
                          ) : msg.text}
                        </div>
                      </motion.div>
                    ))}
                    {isLoading && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex gap-3"
                      >
                        <div className="w-8 h-8 rounded-lg bg-emerald-500 text-black flex items-center justify-center">
                          <Loader2 size={16} className="animate-spin" />
                        </div>
                        <div className="p-4 rounded-2xl bg-zinc-800 text-zinc-400 text-sm italic rounded-tl-none">
                          Thinking...
                        </div>
                      </motion.div>
                    )}
                  </div>

                  <div className="p-4 bg-zinc-900/50 border-t border-zinc-800">
                    <div className="relative">
                      <input
                        type="text"
                        value={input}
                        disabled={isLoading}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder={isLoading ? "AI is thinking..." : "Type a message to test the bot..."}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 pl-4 pr-12 text-sm focus:outline-none focus:border-emerald-500/50 transition-colors disabled:opacity-50"
                      />
                      <button
                        onClick={handleSend}
                        disabled={isLoading}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-emerald-500 text-black rounded-lg hover:bg-emerald-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isLoading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>

        {/* Floating Action / Quick Navigation */}
        <div className="absolute bottom-8 right-8 flex flex-col gap-3">
          <button className="w-12 h-12 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-700 transition-all shadow-xl group">
            <Zap size={20} className="group-hover:text-emerald-400" />
          </button>
          <button className="w-12 h-12 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-700 transition-all shadow-xl group">
            <Code size={20} className="group-hover:text-emerald-400" />
          </button>
        </div>
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #27272a;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #3f3f46;
        }
        
        /* Typography overrides for markdown */
        .prose h1, .prose h2, .prose h3 {
          color: #f4f4f5;
          letter-spacing: -0.02em;
        }
        .prose code {
          font-family: 'JetBrains Mono', monospace;
        }
      `}</style>
    </div>
  );
}
