"use client";

import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Paperclip, 
  Send, 
  FileText, 
  Sparkles, 
  Stethoscope, 
  Activity, 
  CloudRain,
  Mic,
  Plus,
  Trash2,
  BrainCircuit,
  FileSearch,
  CheckCircle2,
  Terminal,
  Eraser
} from 'lucide-react';
import { useSession } from 'next-auth/react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function AIAnalysisPage() {
  const { data: session } = useSession();
  const [input, setInput] = useState('');
  const [pendingFile, setPendingFile] = useState<{ name: string; base64: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const userName = session?.user?.name?.split(' ')[0].toLowerCase() || "user";

  const suggestions = [
    { label: "Analyze Report", icon: FileSearch, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Check Symptoms", icon: Stethoscope, color: "text-green-500", bg: "bg-green-500/10" },
    { label: "Medication Info", icon: CheckCircle2, color: "text-purple-500", bg: "bg-purple-500/10" },
    { label: "Diet Guidance", icon: Activity, color: "text-orange-500", bg: "bg-orange-500/10" },
    { label: "Summarize DNA", icon: Terminal, color: "text-indigo-500", bg: "bg-indigo-500/10" },
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
       alert('Please upload a PDF file.');
       return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      setPendingFile({
        name: file.name,
        base64: event.target?.result as string
      });
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSend = async () => {
    if ((!input.trim() && !pendingFile) || isLoading) return;
    setIsLoading(true);
    // Logic for sending (similar to chatbot but maybe redirect to a chat view or show results here)
    // For now, let's just simulate or prepare for integration
    setTimeout(() => {
      setIsLoading(false);
      setInput('');
      setPendingFile(null);
      alert('Analysis started! (Implementation in progress)');
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-160px)] flex flex-col items-center justify-center -mt-10">
      {/* Centered Greeting */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4 mb-12"
      >
        <div className="flex justify-center mb-6">
           <div className="p-4 rounded-3xl bg-primary/10 text-primary">
              <Sparkles size={48} className="animate-pulse" />
           </div>
        </div>
        <h1 className="text-5xl font-display font-medium tracking-tight text-foreground uppercase">
          HII {session?.user?.name || "USER"}
        </h1>
        <p className="text-muted-foreground text-lg">
          What medical records or symptoms can I help you analyze today?
        </p>
      </motion.div>

      {/* Claude-style Input Box */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="w-full relative group"
      >
        <div className="w-full bg-card/50 backdrop-blur-xl border-2 border-border/50 group-focus-within:border-primary/30 rounded-3xl p-2 shadow-2xl transition-all duration-300">
           
           {/* Pending File Display */}
           {pendingFile && (
             <div className="px-4 py-2 flex items-center gap-2">
                <div className="p-2 bg-primary/10 rounded-xl flex items-center gap-2 border border-primary/20">
                   <FileText size={18} className="text-primary" />
                   <span className="text-sm font-medium truncate max-w-[300px]">{pendingFile.name}</span>
                   <button onClick={() => setPendingFile(null)} className="ml-2 hover:bg-destructive/10 p-1 rounded-md transition-colors">
                      <Trash2 size={14} className="text-destructive" />
                   </button>
                </div>
             </div>
           )}

           <div className="flex items-end gap-2 px-4 py-3">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".pdf"
                className="hidden"
              />
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="p-3 mb-1 text-muted-foreground hover:bg-primary/10 hover:text-primary rounded-2xl transition-all"
              >
                <Plus size={24} />
              </button>
              
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="How can I help you today?"
                className="flex-1 bg-transparent border-none focus:ring-0 text-lg py-3 min-h-[50px] max-h-[300px] resize-none outline-none scrollbar-hide"
                rows={1}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
              />

              <div className="flex items-center gap-3 mb-1 pr-1">
                 <button className="p-3 text-muted-foreground hover:bg-muted rounded-2xl transition-all">
                    <Mic size={22} />
                 </button>
                 <Button 
                    size="icon" 
                    onClick={handleSend}
                    disabled={(!input.trim() && !pendingFile) || isLoading}
                    className="w-12 h-12 rounded-2xl shadow-lg shadow-primary/20 scale-100 active:scale-95 transition-all"
                 >
                    {isLoading ? <CloudRain size={20} className="animate-spin" /> : <Send size={20} />}
                 </Button>
              </div>
           </div>
        </div>

        {/* Suggestion Chips */}
        <div className="flex flex-wrap justify-center gap-4 mt-8 opacity-0 group-focus-within:opacity-100 transition-opacity duration-500">
           {suggestions.map((item, idx) => (
             <motion.button
               key={idx}
               whileHover={{ y: -2, scale: 1.02 }}
               className={cn(
                 "flex items-center gap-2 px-5 py-2.5 rounded-2xl border border-border bg-card/50 hover:bg-card hover:border-border/80 transition-all text-sm font-medium",
                 item.bg
               )}
               onClick={() => setInput(item.label + ": ")}
             >
                <item.icon className={cn("w-4 h-4", item.color)} />
                <span className="text-muted-foreground group-hover:text-foreground">{item.label}</span>
             </motion.button>
           ))}
        </div>
      </motion.div>

      {/* Subtext info */}
      <div className="absolute bottom-8 text-center space-y-2 opacity-50">
         <p className="text-xs text-muted-foreground flex items-center justify-center gap-2">
            <BrainCircuit size={14} />
            Powered by HealthStack Intelligence • Gemini 2.0 Flash
         </p>
      </div>

      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
