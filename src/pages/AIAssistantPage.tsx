import React, { useState, useEffect, useRef } from 'react';
import { Bot, Send, User, Sparkles, Paperclip, Eraser, Info, Database } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}
export function AIAssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'assistant', content: 'Hello! I am Nexus AI. I have access to your 42 datasets. How can I help you analyze them today?', timestamp: Date.now() }
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: Date.now()
    };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    // Simulate AI response
    setTimeout(() => {
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `I've analyzed the request. Based on the "Global_Sales_Q2.csv" dataset, I noticed a 15% upward trend in European regions during late May. Would you like me to generate a detailed report?`,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, aiMsg]);
    }, 1500);
  };
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-12rem)] min-h-[600px]">
      {/* Left Sidebar: Context & History */}
      <div className="lg:col-span-1 hidden lg:flex flex-col gap-4">
        <Card className="border-border/40 bg-card/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Database className="w-4 h-4 text-indigo-500" /> Active Context
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Loaded Files</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="text-[10px] px-2 py-0">Global_Sales_Q2.csv</Badge>
                <Badge variant="secondary" className="text-[10px] px-2 py-0">Inventory_v1.json</Badge>
              </div>
            </div>
            <div className="space-y-2 pt-2 border-t border-border/40">
              <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">AI Capabilities</p>
              <ul className="text-xs space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2"><Sparkles className="w-3 h-3 text-indigo-500" /> Multi-file synthesis</li>
                <li className="flex items-center gap-2"><Sparkles className="w-3 h-3 text-indigo-500" /> SQL-like querying</li>
                <li className="flex items-center gap-2"><Sparkles className="w-3 h-3 text-indigo-500" /> Trend identification</li>
              </ul>
            </div>
          </CardContent>
        </Card>
        <Button variant="outline" className="w-full justify-start text-xs border-dashed">
          <Eraser className="w-3 h-3 mr-2" /> Clear Thread History
        </Button>
      </div>
      {/* Main Chat Area */}
      <div className="lg:col-span-3 flex flex-col gap-4 bg-card border border-border/40 rounded-3xl overflow-hidden relative shadow-lg">
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500" />
        <header className="px-6 py-4 border-b border-border/40 flex items-center justify-between bg-secondary/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold">Nexus AI Assistant</p>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">Active • Gemini 2.5 Flash</span>
              </div>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
            <Info className="w-4 h-4" />
          </Button>
        </header>
        <ScrollArea className="flex-1 p-6" ref={scrollRef}>
          <div className="space-y-8 max-w-3xl mx-auto">
            <AnimatePresence initial={false}>
              {messages.map((m) => (
                <motion.div 
                  key={m.id}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} gap-4`}
                >
                  {m.role === 'assistant' && (
                    <div className="w-8 h-8 rounded-full bg-indigo-600 flex-shrink-0 flex items-center justify-center text-white">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}
                  <div className={`max-w-[85%] rounded-2xl px-5 py-3.5 ${
                    m.role === 'user' 
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' 
                      : 'bg-secondary/50 text-foreground border border-border/50'
                  }`}>
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{m.content}</p>
                  </div>
                  {m.role === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-slate-200 flex-shrink-0 flex items-center justify-center text-slate-600">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </ScrollArea>
        <footer className="p-6 pt-0">
          <div className="max-w-3xl mx-auto">
            <div className="relative group bg-secondary/50 focus-within:bg-background transition-all duration-300 rounded-2xl border border-border/50 focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-500/50 p-2">
              <Input 
                className="border-none bg-transparent focus-visible:ring-0 text-base py-6 pr-24 placeholder:text-muted-foreground/60"
                placeholder="Ask Nexus anything about your data..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-foreground">
                  <Paperclip className="w-4 h-4" />
                </Button>
                <Button 
                  size="icon" 
                  className={`h-9 w-9 rounded-xl transition-all duration-300 ${input.trim() ? 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/40' : 'bg-muted text-muted-foreground'}`}
                  disabled={!input.trim()}
                  onClick={handleSend}
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <p className="text-[10px] text-center text-muted-foreground mt-3 uppercase tracking-tighter">
              AI model limits apply. Verify all results with Data Explorer.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}