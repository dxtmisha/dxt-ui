import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/4. Server-Side & Browser Proxy`}),`
`,c.jsx(n.h1,{id:`server-side-usage--browser-proxy`,children:`Server-Side Usage & Browser Proxy`}),`
`,c.jsxs(n.p,{children:[`Never expose LLM API keys (`,c.jsx(n.code,{children:`OPENAI_API_KEY`}),`, `,c.jsx(n.code,{children:`ANTHROPIC_API_KEY`}),`, etc.) or private system prompts in browser bundles. Keep real provider credentials strictly on the server, and connect browser clients (`,c.jsx(n.code,{children:`AiSingle`}),` / `,c.jsx(n.code,{children:`AiChat`}),`) through `,c.jsx(n.code,{children:`aiProviderEndpoint`}),` (`,c.jsx(n.code,{children:`AiEndpoint`}),`).`]}),`
`,c.jsx(n.h2,{id:`1-per-request-isolation-on-the-server`,children:`1. Per-Request Isolation on the Server`}),`
`,c.jsxs(n.p,{children:[`Register stateless provider wrappers `,c.jsx(n.strong,{children:`once`}),` during server startup, then create a fresh `,c.jsx(n.code,{children:`AiSingle`}),` or `,c.jsx(n.code,{children:`AiChat`}),` instance `,c.jsx(n.strong,{children:`per HTTP request`}),` so concurrent users never share history, prompts, or attachments:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// server/plugins/ai.ts (runs once at startup)
import { AiProviders, aiProviderOpenAi, aiProviderClaude } from '@dxtmisha/ai'

AiProviders.addList({
  openai: aiProviderOpenAi,
  claude: aiProviderClaude
})
`})}),`
`,c.jsx(n.h2,{id:`2-backend-api-route-json--sse-streaming`,children:`2. Backend API Route (JSON + SSE Streaming)`}),`
`,c.jsxs(n.p,{children:[`The example below works with Nitro, H3, or any Web Fetch `,c.jsx(n.code,{children:`Request`}),`/`,c.jsx(n.code,{children:`Response`}),` server handler and matches the default request/response protocol of `,c.jsx(n.code,{children:`AiEndpoint`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// server/api/chat.post.ts
import { AiSingle } from '@dxtmisha/ai'
import type { AiEndpointRequestPayload } from '@dxtmisha/ai'

export default async function handler(request: Request): Promise<Response> {
  const payload = await request.json() as AiEndpointRequestPayload

  const ai = new AiSingle({
    provider: 'openai',
    key: process.env.OPENAI_API_KEY,
    model: payload.model && payload.model !== 'default' ? payload.model : 'gpt-4o-mini',
    logger: false
  })

  ai.getPrompt().set('You are a helpful product assistant.')

  // Forward prompt text (or serialize payload.prompt as needed)
  const userText = JSON.stringify(payload.prompt)

  // Non-streaming JSON response
  if (!payload.stream) {
    const result = await ai.generateResult(userText, false, request.signal)

    if (result.status !== 'success') {
      return Response.json({ error: String(result.error ?? 'Generation failed') }, { status: 500 })
    }

    return Response.json({
      text: result.text,
      finishReason: result.finishReason,
      usage: result.usage
    })
  }

  // Streaming SSE response (\`text/event-stream\`)
  const encoder = new TextEncoder()
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const event of ai.generateFullStream(userText, request.signal)) {
          if (event.type === 'text') {
            controller.enqueue(encoder.encode(\`data: \${JSON.stringify({ type: 'text', text: event.text })}\\n\\n\`))
          } else if (event.type === 'reasoning') {
            controller.enqueue(encoder.encode(\`data: \${JSON.stringify({ type: 'reasoning', text: event.text })}\\n\\n\`))
          } else if (event.type === 'finish') {
            controller.enqueue(encoder.encode(\`data: \${JSON.stringify({
              type: 'finish',
              finishReason: event.result.finishReason,
              usage: event.result.usage
            })}\\n\\n\`))
          } else if (event.type === 'error') {
            controller.enqueue(encoder.encode(\`data: \${JSON.stringify({
              type: 'error',
              error: String(event.error)
            })}\\n\\n\`))
          }
        }
        controller.enqueue(encoder.encode('data: [DONE]\\n\\n'))
      } finally {
        controller.close()
      }
    }
  })

  return new Response(stream, {
    headers: {
      'content-type': 'text/event-stream; charset=utf-8',
      'cache-control': 'no-cache, no-transform'
    }
  })
}
`})}),`
`,c.jsxs(n.h2,{id:`3-connecting-the-browser-client-aiproviderendpoint`,children:[`3. Connecting the Browser Client (`,c.jsx(n.code,{children:`aiProviderEndpoint`}),`)`]}),`
`,c.jsxs(n.p,{children:[`On the frontend, register `,c.jsx(n.code,{children:`aiProviderEndpoint`}),` and point `,c.jsx(n.code,{children:`AiSingle`}),` or `,c.jsx(n.code,{children:`AiChat`}),` at `,c.jsx(n.code,{children:`/api/chat`}),`. No API keys are present in client code:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// client/chat.ts
import { AiChat, AiProviders, aiProviderEndpoint } from '@dxtmisha/ai'

AiProviders.add('endpoint', aiProviderEndpoint)

const chat = new AiChat({
  provider: 'endpoint',
  model: 'gpt-4o-mini',
  baseURL: '/api/chat',
  logger: false,
  options: {
    providerOptions: {
      endpoint: {
        credentials: 'include',
        headers: { 'x-client-version': '1.0.0' }
      }
    }
  }
})

for await (const chunk of chat.sendStream('Hello from the browser!')) {
  // Append chunk to reactive UI state
  console.log(chunk)
}
`})}),`
`,c.jsxs(n.h2,{id:`4-nodejs-cli-agent-sdk--designconfigjson`,children:[`4. Node.js CLI, Agent SDK & `,c.jsx(n.code,{children:`design.config.json`})]}),`
`,c.jsx(n.p,{children:`For build scripts, code generators, or backend workers running in Node.js:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Local CLI providers`}),` (`,c.jsx(n.code,{children:`aiProviderClaudeCli`}),`, `,c.jsx(n.code,{children:`aiProviderAntigravity`}),`, `,c.jsx(n.code,{children:`aiProviderCodexCli`}),`, `,c.jsx(n.code,{children:`aiProviderGeminiCli`}),`, etc.) spawn local executables via `,c.jsx(n.code,{children:`node:child_process`}),` with `,c.jsx(n.code,{children:`timeoutMs`}),` and `,c.jsx(n.code,{children:`AbortSignal`}),` cleanup.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Claude Agent SDK`}),` (`,c.jsx(n.code,{children:`aiProviderClaudeAgent`}),`) runs `,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),` with sandboxed `,c.jsx(n.code,{children:`cwd`}),`, `,c.jsx(n.code,{children:`permissionMode`}),`, and `,c.jsx(n.code,{children:`disallowedTools`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Project config initialization`}),` (`,c.jsx(n.code,{children:`createAiByConfig()`}),` from `,c.jsx(n.code,{children:`@dxtmisha/ai/config`}),`) reads `,c.jsx(n.code,{children:`aiType`}),`, `,c.jsx(n.code,{children:`aiKey`}),`, `,c.jsx(n.code,{children:`aiModel`}),`, and `,c.jsx(n.code,{children:`aiConfig`}),` from `,c.jsx(n.code,{children:`design.config.json`}),`:`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderAntigravity } from '@dxtmisha/ai'
import { createAiByConfig } from '@dxtmisha/ai/config'

AiProviders.add('antigravity-cli', aiProviderAntigravity)

const ai = createAiByConfig()
const result = await ai.generateResult('Generate release notes from git log.', false)
`})}),`
`,c.jsx(n.h2,{id:`server-security-checklist`,children:`Server Security Checklist`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Keep secrets server-side`}),` — pass API keys only on the server or via environment variables; use `,c.jsx(n.code,{children:`aiProviderEndpoint`}),` in browsers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Isolate per-request instances`}),` — never store a shared `,c.jsx(n.code,{children:`AiChat`}),` in a module-level variable on an SSR/API server.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Forward `,c.jsx(n.code,{children:`request.signal`})]}),` — pass `,c.jsx(n.code,{children:`request.signal`}),` into `,c.jsx(n.code,{children:`generateResult`}),` / `,c.jsx(n.code,{children:`generateFullStream`}),` so cancelled HTTP connections terminate upstream LLM calls and CLI processes immediately.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Pass `,c.jsx(n.code,{children:`exitOnError: false`})]}),` — prevent `,c.jsx(n.code,{children:`ai.generate()`}),` from terminating the server process on transient provider errors.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};