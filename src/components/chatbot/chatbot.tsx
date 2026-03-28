"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, User, Bot, Loader2, Paperclip, FileText, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  fileName?: string;
}

interface PendingFile {
  name: string;
  base64: string;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Namaste! I am HealthStack AI. How can I assist you with your healthcare needs today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [pendingFile, setPendingFile] = useState<PendingFile | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
       alert('Please upload a PDF file.');
       return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('File size should be less than 5MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      setPendingFile({
        name: file.name,
        base64: base64
      });
    };
    reader.readAsDataURL(file);
    // Reset input
    e.target.value = '';
  };

  const handleSend = async () => {
    if ((!input.trim() && !pendingFile) || isLoading) return;

    const currentInput = input;
    const currentFile = pendingFile;

    const userMessage: Message = { 
      role: 'user', 
      content: currentInput || (currentFile ? `Sent file: ${currentFile.name}` : ''),
      fileName: currentFile?.name
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setPendingFile(null);
    setIsLoading(true);

    try {
      // Prepare messages for API
      // We only send the multimodal content for the CURRENT message
      // Previous messages index as strings for context
      const apiMessages = messages.map(m => ({
        role: m.role,
        content: m.content
      }));

      const currentMessageContent: any[] = [];
      if (currentInput) {
        currentMessageContent.push({ type: "text", text: currentInput });
      }
      if (currentFile) {
        currentMessageContent.push({
          type: "file",
          file_url: {
            url: currentFile.base64
          }
        });
      }

      apiMessages.push({
        role: "user",
        content: currentMessageContent.length === 1 && currentMessageContent[0].type === "text" 
          ? currentMessageContent[0].text 
          : currentMessageContent
      });

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
      });

      const data = await response.json();

      if (data.choices && data.choices[0] && data.choices[0].message) {
        setMessages(prev => [...prev, { 
          role: 'assistant', 
          content: data.choices[0].message.content 
        }]);
      } else {
        throw new Error(data.error || 'Failed to get response');
      }
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: "I'm sorry, I'm having trouble connecting right now. Please try again later." 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-4 w-[380px] h-[550px] bg-background border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-primary text-primary-foreground flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                  <Bot size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">HealthStack AI</h3>
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-[10px] opacity-80">Online</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="hover:bg-primary-foreground/20 p-1 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/30">
              {messages.map((message, index) => (
                <div 
                  key={index} 
                  className={cn(
                    "flex flex-col w-full max-w-[85%]",
                    message.role === 'user' ? "ml-auto items-end" : "mr-auto items-start"
                  )}
                >
                  <div className={cn(
                    "p-3 rounded-2xl text-sm",
                    message.role === 'user' 
                      ? "bg-primary text-primary-foreground rounded-tr-none shadow-sm" 
                      : "bg-card border border-border rounded-tl-none shadow-sm"
                  )}>
                    {message.fileName && (
                      <div className="flex items-center gap-2 mb-2 p-2 rounded bg-white/10 border border-white/20">
                        <FileText size={16} />
                        <span className="text-[10px] truncate max-w-[150px] font-medium">{message.fileName}</span>
                      </div>
                    )}
                    {message.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start max-w-[85%]">
                  <div className="bg-card border border-border p-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2">
                    <Loader2 size={16} className="animate-spin text-primary" />
                    <span className="text-xs text-muted-foreground italic">Thinking...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Overlay for Pending File */}
            {pendingFile && (
              <div className="px-4 py-2 bg-muted/50 border-t border-border flex items-center justify-between">
                <div className="flex items-center gap-2 overflow-hidden">
                  <div className="p-1.5 bg-primary/10 rounded">
                    <FileText size={16} className="text-primary" />
                  </div>
                  <span className="text-xs truncate max-w-[200px] font-medium">{pendingFile.name}</span>
                </div>
                <button 
                  onClick={() => setPendingFile(null)}
                  className="p-1 hover:bg-muted rounded-full transition-colors"
                >
                  <Trash2 size={14} className="text-destructive" />
                </button>
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t border-border bg-background">
              <div className="relative flex items-center gap-2">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept=".pdf"
                  className="hidden"
                />
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => fileInputRef.current?.click()}
                  className="rounded-full shrink-0"
                >
                  <Paperclip size={18} />
                </Button>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={pendingFile ? "Add a message..." : "Ask anything..."}
                  className="flex-1 bg-muted border-none rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-primary outline-none transition-all"
                />
                <Button 
                  size="icon" 
                  onClick={handleSend}
                  disabled={(!input.trim() && !pendingFile) || isLoading}
                  className="rounded-full shadow-md shrink-0"
                >
                  <Send size={18} />
                </Button>
              </div>
              <p className="text-[10px] text-center text-muted-foreground mt-2">
                AI can make mistakes. Check important info.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-all duration-300",
          isOpen ? "bg-card border border-border text-foreground rotate-90" : "bg-primary text-primary-foreground"
        )}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={28} />}
      </motion.button>
    </div>
  );
}
