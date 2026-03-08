import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

const PORTFOLIO_INFO = {
  name: 'Harshdeep Pawar',
  role: 'Full Stack Developer',
  location: 'Indore, Madhya Pradesh',
  about: 'I am a Full Stack Developer passionate about building modern web applications and learning new technologies.',
  skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Python', 'MongoDB', 'Git', 'C', 'C++'],
  projects: [
    { title: 'Cloth Store Website', type: 'Freelance Project', url: 'https://the-vibe-vault.vercel.app/' },
    { title: 'PromptPortal', type: 'Prompt Engineering Learning Platform', url: 'https://harshdeep-pawar.github.io/promptportal/' },
    { title: 'To-Do List App', type: 'Personal Project', url: 'https://harshdeep-pawar.github.io/to-do-web-page-/' },
    { title: 'Food Order Website', type: 'Personal Project', url: 'https://harshdeep-pawar.github.io/hp-foods/' },
  ],
  contact: {
    github: 'https://github.com/harshdeep-pawar',
    linkedin: 'https://www.linkedin.com/in/harshdeep-pawar-harshdeep16/',
    email: 'harshdeeppawar2006@gmail.com',
  },
};

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
}

const quickActions = [
  { label: '👤 Who is Harshdeep?', query: 'Who is Harshdeep Pawar?' },
  { label: '🚀 View Projects', query: 'What projects has he built?' },
  { label: '💡 View Skills', query: 'What technologies does he know?' },
  { label: '📧 Contact', query: 'How can I contact him?' },
];

function getBotResponse(input: string): string {
  const q = input.toLowerCase();

  if (q.includes('who') && (q.includes('harshdeep') || q.includes('you') || q.includes('he'))) {
    return `**${PORTFOLIO_INFO.name}** is a ${PORTFOLIO_INFO.role} based in ${PORTFOLIO_INFO.location}. ${PORTFOLIO_INFO.about}`;
  }

  if (q.includes('project') || q.includes('built') || q.includes('work') || q.includes('portfolio')) {
    const list = PORTFOLIO_INFO.projects
      .map((p) => `• **${p.title}** (${p.type}) — [View Live](${p.url})`)
      .join('\n');
    return `Here are Harshdeep's projects:\n\n${list}\n\nYou can also check the [Projects section](#projects) on this page!`;
  }

  if (q.includes('skill') || q.includes('tech') || q.includes('know') || q.includes('stack') || q.includes('language')) {
    return `Harshdeep is skilled in:\n\n${PORTFOLIO_INFO.skills.map((s) => `• ${s}`).join('\n')}\n\nCheck out the [Skills section](#skills) for more details!`;
  }

  if (q.includes('contact') || q.includes('reach') || q.includes('email') || q.includes('hire') || q.includes('connect')) {
    return `You can reach Harshdeep through:\n\n• **Email:** ${PORTFOLIO_INFO.contact.email}\n• **GitHub:** [github.com/harshdeep-pawar](${PORTFOLIO_INFO.contact.github})\n• **LinkedIn:** [LinkedIn Profile](${PORTFOLIO_INFO.contact.linkedin})\n\nOr use the [Contact section](#contact) on this page!`;
  }

  if (q.includes('hello') || q.includes('hi') || q.includes('hey') || q.includes('namaste')) {
    return `Hey there! 👋 I'm Harshdeep's portfolio assistant. How can I help you?\n\nYou can ask me about his **projects**, **skills**, or how to **contact** him!`;
  }

  if (q.includes('location') || q.includes('where') || q.includes('based') || q.includes('live')) {
    return `Harshdeep is based in **${PORTFOLIO_INFO.location}**.`;
  }

  if (q.includes('resume') || q.includes('cv')) {
    return `You can download Harshdeep's resume from the [Resume section](#resume) on this page!`;
  }

  return `I can help you learn about Harshdeep! Try asking about:\n\n• **Who he is**\n• **His projects**\n• **His skills & technologies**\n• **How to contact him**`;
}

function renderMarkdown(text: string) {
  const lines = text.split('\n');
  return lines.map((line, i) => {
    // Process inline markdown
    const processInline = (str: string) => {
      const parts: (string | JSX.Element)[] = [];
      let remaining = str;
      let key = 0;

      while (remaining.length > 0) {
        // Links: [text](url)
        const linkMatch = remaining.match(/\[([^\]]+)\]\(([^)]+)\)/);
        // Bold: **text**
        const boldMatch = remaining.match(/\*\*([^*]+)\*\*/);

        const linkIndex = linkMatch ? remaining.indexOf(linkMatch[0]) : Infinity;
        const boldIndex = boldMatch ? remaining.indexOf(boldMatch[0]) : Infinity;

        if (linkIndex === Infinity && boldIndex === Infinity) {
          parts.push(remaining);
          break;
        }

        if (linkIndex < boldIndex && linkMatch) {
          parts.push(remaining.substring(0, linkIndex));
          const isAnchor = linkMatch[2].startsWith('#');
          parts.push(
            <a
              key={key++}
              href={linkMatch[2]}
              target={isAnchor ? undefined : '_blank'}
              rel={isAnchor ? undefined : 'noopener noreferrer'}
              className="text-primary underline hover:text-primary/80 transition-colors"
              onClick={isAnchor ? (e) => {
                e.preventDefault();
                document.querySelector(linkMatch[2])?.scrollIntoView({ behavior: 'smooth' });
              } : undefined}
            >
              {linkMatch[1]}
            </a>
          );
          remaining = remaining.substring(linkIndex + linkMatch[0].length);
        } else if (boldMatch) {
          parts.push(remaining.substring(0, boldIndex));
          parts.push(<strong key={key++} className="font-semibold text-foreground">{boldMatch[1]}</strong>);
          remaining = remaining.substring(boldIndex + boldMatch[0].length);
        }
      }
      return parts;
    };

    if (line.startsWith('• ')) {
      return <div key={i} className="ml-2 flex gap-1.5"><span>•</span><span>{processInline(line.slice(2))}</span></div>;
    }
    if (line === '') return <div key={i} className="h-1.5" />;
    return <div key={i}>{processInline(line)}</div>;
  });
}

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, text: "Hey! 👋 I'm Harshdeep's portfolio assistant. Ask me anything about his projects, skills, or how to get in touch!", sender: 'bot' },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now(), text: text.trim(), sender: 'user' };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getBotResponse(text);
      setMessages((prev) => [...prev, { id: Date.now() + 1, text: response, sender: 'bot' }]);
      setIsTyping(false);
    }, 600 + Math.random() * 800);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
        whileTap={{ scale: 0.9 }}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
              <X size={24} />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ duration: 0.2 }}>
              <MessageCircle size={24} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[400px] max-h-[70vh] rounded-2xl border border-border bg-card shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-primary/10 border-b border-border px-5 py-4 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center">
                <Bot size={20} className="text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-sm text-foreground">Portfolio Assistant</h3>
                <p className="text-xs text-muted-foreground">Ask me about Harshdeep</p>
              </div>
              <div className="ml-auto flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs text-muted-foreground">Online</span>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[250px] max-h-[400px]">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.sender === 'bot' && (
                    <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-1">
                      <Bot size={14} className="text-primary" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-primary text-primary-foreground rounded-br-md'
                        : 'bg-muted text-foreground rounded-bl-md'
                    }`}
                  >
                    {msg.sender === 'bot' ? renderMarkdown(msg.text) : msg.text}
                  </div>
                  {msg.sender === 'user' && (
                    <div className="w-7 h-7 rounded-full bg-secondary/20 flex items-center justify-center shrink-0 mt-1">
                      <User size={14} className="text-secondary" />
                    </div>
                  )}
                </motion.div>
              ))}

              {isTyping && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2 items-center">
                  <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <Bot size={14} className="text-primary" />
                  </div>
                  <div className="bg-muted px-4 py-3 rounded-2xl rounded-bl-md flex gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            {messages.length <= 1 && (
              <div className="px-4 pb-2 flex flex-wrap gap-1.5">
                {quickActions.map((action) => (
                  <button
                    key={action.label}
                    onClick={() => sendMessage(action.query)}
                    className="text-xs px-3 py-1.5 rounded-full border border-border bg-muted/50 text-muted-foreground hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-colors"
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="border-t border-border p-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage(input);
                }}
                className="flex gap-2"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Harshdeep..."
                  className="flex-1 bg-muted rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="w-10 h-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center disabled:opacity-40 hover:bg-primary/90 transition-colors"
                >
                  <Send size={16} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
