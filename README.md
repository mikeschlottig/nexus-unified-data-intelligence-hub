# Cloudflare Workers AI Chat App

[![Deploy to Cloudflare][![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/mikeschlottig/nexus-unified-data-intelligence-hub)]

A production-ready, full-stack AI chat application built on Cloudflare Workers. Features multi-session conversations, streaming responses, tool calling (web search, weather, MCP integration), and a modern React UI with shadcn/ui components.

## Features

- **Multi-Session Chat**: Persistent conversations stored in Durable Objects with session management.
- **AI Model Support**: Google Gemini models via Cloudflare AI Gateway (configurable).
- **Streaming Responses**: Real-time chat with SSE streaming.
- **Tool Calling**: Built-in tools for weather, web search (SerpAPI), and Model Context Protocol (MCP) integration.
- **Modern UI**: Responsive React app with Tailwind CSS, shadcn/ui, dark mode, and sidebar navigation.
- **Session Management**: Create, list, update, and delete chat sessions via API.
- **Type-Safe**: Full TypeScript with Workers types and Zod validation.
- **Production-Ready**: CORS, logging, error handling, health checks, and Cloudflare Agents SDK.

## Tech Stack

- **Backend**: Cloudflare Workers, Hono, Durable Objects, Cloudflare Agents SDK
- **AI/ML**: OpenAI SDK, Cloudflare AI Gateway (Gemini models), SerpAPI, MCP SDK
- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, TanStack Query
- **State**: Durable Objects for chat state and session management
- **Tools**: Bun (package manager), Wrangler (CLI)

## Prerequisites

- [Bun](https://bun.sh/) installed
- [Cloudflare Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install/)
- Cloudflare account with:
  - AI Gateway configured (for `@cf/meta/llama-3.1-70b-instruct` or Gemini)
  - SerpAPI key (optional, for web search)
  - OpenRouter API key (optional)

## Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd nexus-intel-nxqhaeulciruk8hj-qtaq
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

3. Configure environment variables in `wrangler.jsonc`:
   ```json
   "vars": {
     "CF_AI_BASE_URL": "https://gateway.ai.cloudflare.com/v1/YOUR_ACCOUNT_ID/YOUR_GATEWAY_ID/openai",
     "CF_AI_API_KEY": "your-cloudflare-api-key",
     "SERPAPI_KEY": "your-serpapi-key",
     "OPENROUTER_API_KEY": "your-openrouter-key"
   }
   ```

4. Generate Worker types:
   ```bash
   bun run cf-typegen
   ```

## Development

1. Start the development server:
   ```bash
   bun dev
   ```
   - Frontend: http://localhost:3000
   - Worker API: http://localhost:8787

2. Edit the UI in `src/pages/HomePage.tsx` (replace the demo placeholder).
3. Add custom routes in `worker/userRoutes.ts`.
4. Extend tools in `worker/tools.ts` or `worker/chat.ts`.

Hot reload works for both frontend and worker.

## Usage

### Chat API Endpoints

- `POST /api/chat/:sessionId/chat` - Send message (supports streaming)
- `GET /api/chat/:sessionId/messages` - Get chat state
- `DELETE /api/chat/:sessionId/clear` - Clear conversation
- `POST /api/chat/:sessionId/model` - Update model

### Session Management

- `GET /api/sessions` - List sessions
- `POST /api/sessions` - Create session `{ title?, sessionId?, firstMessage? }`
- `DELETE /api/sessions/:sessionId` - Delete session
- `PUT /api/sessions/:sessionId/title` - Update title
- `DELETE /api/sessions` - Clear all

Example (curl):
```bash
# Create session
curl -X POST https://your-worker.dev/api/sessions \
  -H "Content-Type: application/json" \
  -d '{"firstMessage": "Hello"}'

# Chat
curl -X POST https://your-worker.dev/api/chat/SESSION_ID/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What is the weather in NYC?", "stream": true}'
```

Frontend integrates via `src/lib/chat.ts` service.

## Deployment

1. Build the app:
   ```bash
   bun run build
   ```

2. Deploy to Cloudflare:
   ```bash
   bun run deploy
   ```
   Or use the button:

   [![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/mikeschlottig/nexus-unified-data-intelligence-hub)

3. Configure production vars in Cloudflare dashboard (Workers > Settings > Variables).

4. Custom domain: Workers > Triggers > Custom Domain.

## Architecture

```
Frontend (React/Vite) → Cloudflare Pages/Assets
↓
Worker (Hono) → Routes (/api/*)
↓
Durable Objects:
  - CHAT_AGENT: Per-session chat state
  - APP_CONTROLLER: Global session registry
↓
AI Gateway → Gemini/OpenAI
Tools → SerpAPI, MCP Servers
```

## Extending

- **New Tools**: Add to `worker/tools.ts` `customTools` array.
- **MCP Servers**: Configure in `worker/mcp-client.ts` `MCP_SERVERS`.
- **Models**: Update `src/lib/chat.ts` `MODELS` and use `/model` endpoint.
- **UI**: Use shadcn components (`npx shadcn-ui@latest add <component>`).

## Troubleshooting

- **AI Gateway 401**: Verify `CF_AI_BASE_URL` and token.
- **Durable Objects Migration**: Run `wrangler deploy --dry-run` to check.
- **CORS Issues**: All `/api/*` routes have CORS enabled.
- Logs: Cloudflare dashboard > Workers > Logs.

## License

MIT License. See [LICENSE](LICENSE) for details.