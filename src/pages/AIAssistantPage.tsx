import React, { useState, useEffect, useRef } from 'react';
import { Bot, Send, User, Sparkles, Paperclip, Loader2, Plus, History, Trash2, MessageSquare } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { chatService } from '@/lib/chat';
import type { Message, SessionInfo } from '../../worker/types';
import { toast } from 'sonner';
export function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [sessions, setSessions] = useState<SessionInfo[]>([]);
  const [input, setInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [streamingMessage, setStreamingMessage] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const loadMessages = async () => {
    const res = await chatService.getMessages();
    if (res.success && res.data) setMessages(res.data.messages);
  };
  const loadSessions = async () => {
    const res = await chatService.listSessions();
    if (res.success && res.data) setSessions(res.data);
  };
  useEffect(() => {
    loadMessages();
    loadSessions();
  }, []);
  const handleSend = async () => {
    if (!input.trim() || isProcessing) return;
    const currentInput = input;
    setInput("");
    setIsProcessing(true);
    setStreamingMessage("");
    const tempUserMsg: Message = { id: crypto.randomUUID(), role: 'user', content: currentInput, timestamp: Date.now() };
    setMessages(prev => [...prev, tempUserMsg]);
    try {
      await chatService.sendMessage(currentInput, undefined, (chunk) => setStreamingMessage(prev => prev + chunk));
      await loadMessages();
      await loadSessions();
    } catch (error) {
      toast.error("Message failed to send");
    } finally {
      setIsProcessing(false);
      setStreamingMessage("");
    }
  };
  const handleSwitchSession = async (id: string) => {
    chatService.switchSession(id);
    await loadMessages();
    toast.info("Switched Session", { description: "Loading conversation history..." });
  };
  const handleDeleteSession = async (id: string) => {
    const res = await chatService.deleteSession(id);
    if (res.success) {
      setSessions(prev => prev.filter(s => s.id !== id));
      if (chatService.getSessionId() === id) chatService.newSession();
      toast.success("Session Deleted");
    }
  };
  const startNewChat = async () => {
    chatService.newSession();
    setMessages([]);
    await loadSessions();
  };
  useEffect(() => {
    if (scrollRef.current) {
      const viewport = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (viewport) viewport.scrollTop = viewport.scrollHeight;
    }
  }, [messages, streamingMessage]);
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-12rem)] min-h-[600px]">
      <div className="lg:col-span-1 hidden lg:flex flex-col gap-4">
        <Card className="border-border/40 bg-card/50 flex-1 flex flex-col overflow-hidden">
          <CardHeader className="pb-3 border-b border-border/40">
            <CardTitle className="text-sm font-semibold flex items-center justify-between">
              <span className="flex items-center gap-2"><History className="w-4 h-4 text-indigo-500" /> History</span>
              <Button size="icon" variant="ghost" className="h-6 w-6" onClick={startNewChat}><Plus className="w-4 h-4" /></Button>
            </CardTitle>
          </CardHeader>
          <ScrollArea className="flex-1">
            <div className="p-3 space-y-1">
              {sessions.map(s => (
                <div key={s.id} className={`group flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors ${chatService.getSessionId() === s.id ? 'bg-indigo-600/10 text-indigo-600' : 'hover:bg-secondary/50 text-muted-foreground'}`}>
                  <div className="flex-1 min-w-0" onClick={() => handleSwitchSession(s.id)}>
                    <p className="text-xs font-medium truncate">{s.title}</p>
                    <p className="text-[10px] opacity-60">{new Date(s.lastActive).toLocaleDateString()}</p>
                  </div>
                  <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100 text-rose-500" onClick={() => handleDeleteSession(s.id)}><Trash2 className="w-3 h-3" /></Button>
                </div>
              ))}
            </div>
          </ScrollArea>
        </Card>
      </div>
      <div className="lg:col-span-3 flex flex-col gap-4 bg-card border border-border/40 rounded-3xl overflow-hidden shadow-lg relative">
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500" />
        <ScrollArea className="flex-1 p-6" ref={scrollRef}>
          <div className="space-y-6 max-w-3xl mx-auto pb-8">
            <AnimatePresence mode="popLayout">
              {messages.map((m) => (
                <motion.div key={m.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} gap-4`}>
                  {m.role !== 'user' && <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white flex-shrink-0"><Bot className="w-4 h-4" /></div>}
                  <div className={`max-w-[85%] rounded-2xl px-5 py-3 ${m.role === 'user' ? 'bg-indigo-600 text-white shadow-md' : 'bg-secondary/50 border border-border/50'}`}>
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{m.content}</p>
                  </div>
                </motion.div>
              ))}
              {streamingMessage && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white flex-shrink-0"><Bot className="w-4 h-4" /></div>
                  <div className="max-w-[85%] rounded-2xl px-5 py-3 bg-secondary/50 border border-border/50">
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{streamingMessage}</p>
                    <span className="inline-block w-2 h-4 bg-indigo-500 animate-pulse ml-1 align-middle" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ScrollArea>
        <footer className="p-6 pt-0">
          <div className="max-w-3xl mx-auto flex items-center gap-2 bg-secondary/50 rounded-2xl border border-border/50 p-2 focus-within:bg-background transition-all">
            <Input className="border-none bg-transparent focus-visible:ring-0 text-sm py-5" placeholder="Query Nexus Intelligence..." value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()} disabled={isProcessing} />
            <Button size="icon" className="rounded-xl h-10 w-10 bg-indigo-600 shadow-lg shadow-indigo-500/30" disabled={!input.trim() || isProcessing} onClick={handleSend}>{isProcessing ? <Loader2 className="animate-spin" /> : <Send className="w-4 h-4" />}</Button>
          </div>
        </footer>
      </div>
    </div>
  );
}