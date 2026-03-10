import type { Message, ChatState, ToolCall, WeatherResult, MCPResult, ErrorResult, SessionInfo } from '../../worker/types';
export interface ChatResponse { success: boolean; data?: ChatState; error?: string; }
class ChatService {
  private sessionId: string;
  private baseUrl: string;
  constructor() {
    const savedSession = sessionStorage.getItem('nexus_session_id');
    this.sessionId = savedSession || crypto.randomUUID();
    if (!savedSession) sessionStorage.setItem('nexus_session_id', this.sessionId);
    this.baseUrl = `/api/chat/${this.sessionId}`;
  }
  async sendMessage(message: string, model?: string, onChunk?: (chunk: string) => void): Promise<ChatResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, model, stream: !!onChunk }),
      });
      if (onChunk && response.body) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value, { stream: true });
          if (chunk) onChunk(chunk);
        }
        return { success: true };
      }
      return await response.json();
    } catch (error) {
      return { success: false, error: 'Failed' };
    }
  }
  async getMessages(): Promise<ChatResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/messages`);
      return await response.json();
    } catch (error) {
      return { success: false };
    }
  }
  async clearMessages(): Promise<ChatResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/clear`, { method: 'DELETE' });
      return await response.json();
    } catch (error) {
      return { success: false };
    }
  }
  getSessionId(): string { return this.sessionId; }
  async newSession(title?: string): Promise<void> {
    const id = crypto.randomUUID();
    this.sessionId = id;
    sessionStorage.setItem('nexus_session_id', id);
    this.baseUrl = `/api/chat/${id}`;
    await fetch('/api/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId: id, title: title || `Nexus Chat ${new Date().toLocaleTimeString()}` })
    });
  }
  switchSession(id: string): void {
    this.sessionId = id;
    sessionStorage.setItem('nexus_session_id', id);
    this.baseUrl = `/api/chat/${id}`;
  }
  async listSessions(): Promise<{ success: boolean; data?: SessionInfo[] }> {
    try {
      const response = await fetch('/api/sessions');
      return await response.json();
    } catch (error) {
      return { success: false };
    }
  }
  async deleteSession(id: string): Promise<{ success: boolean }> {
    try {
      const response = await fetch(`/api/sessions/${id}`, { method: 'DELETE' });
      return await response.json();
    } catch (error) {
      return { success: false };
    }
  }
}
export const chatService = new ChatService();