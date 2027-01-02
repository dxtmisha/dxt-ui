import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/4. Server-Side & Browser Proxy`}),`
`,c.jsx(t.h1,{id:`server-side-usage--browser-proxy`,children:`Server-Side Usage & Browser Proxy`}),`
`,c.jsxs(t.p,{children:[`Never expose LLM API keys (`,c.jsx(t.code,{children:`OPENAI_API_KEY`}),`, `,c.jsx(t.code,{children:`ANTHROPIC_API_KEY`}),`, etc.) or private system prompts in browser bundles. Keep real provider credentials strictly on the server, and connect browser clients (`,c.jsx(t.code,{children:`AiSingle`}),` / `,c.jsx(t.code,{children:`AiChat`}),`) through `,c.jsx(t.code,{children:`aiProviderEndpoint`}),` (`,c.jsx(t.code,{children:`AiEndpoint`}),`).`]}),`
`,c.jsx(t.h2,{id:`1-per-request-isolation-on-the-server`,children:`1. Per-Request Isolation on the Server`}),`
`,c.jsxs(t.p,{children:[`Register stateless provider wrappers `,c.jsx(t.strong,{children:`once`}),` during server startup, then create a fresh `,c.jsx(t.code,{children:`AiSingle`}),` or `,c.jsx(t.code,{children:`AiChat`}),` instance `,c.jsx(t.strong,{children:`per HTTP request`}),` so concurrent users never share history, prompts, or attachments:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// server/plugins/ai.ts (runs once at startup)
import { AiProviders, aiProviderOpenAi, aiProviderClaude } from '@dxtmisha/ai'

AiProviders.addList({
  openai: aiProviderOpenAi,
  claude: aiProviderClaude
})
`})}),`
`,c.jsx(t.h2,{id:`2-backend-api-route-json--sse-streaming`,children:`2. Backend API Route (JSON + SSE Streaming)`}),`
`,c.jsxs(t.p,{children:[`The example below works with Nitro, H3, or any Web Fetch `,c.jsx(t.code,{children:`Request`}),`/`,c.jsx(t.code,{children:`Response`}),` server handler and matches the default request/response protocol of `,c.jsx(t.code,{children:`AiEndpoint`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// server/api/chat.post.ts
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

  ai.getPrompt().add('You are a helpful product assistant.')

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
`,c.jsxs(t.h2,{id:`3-connecting-the-browser-client-aiproviderendpoint`,children:[`3. Connecting the Browser Client (`,c.jsx(t.code,{children:`aiProviderEndpoint`}),`)`]}),`
`,c.jsxs(t.p,{children:[`On the frontend, register `,c.jsx(t.code,{children:`aiProviderEndpoint`}),` and point `,c.jsx(t.code,{children:`AiSingle`}),` or `,c.jsx(t.code,{children:`AiChat`}),` at `,c.jsx(t.code,{children:`/api/chat`}),`. No API keys are present in client code:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// client/chat.ts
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
`,c.jsxs(t.h2,{id:`4-nodejs-cli-agent-sdk--designconfigjson`,children:[`4. Node.js CLI, Agent SDK & `,c.jsx(t.code,{children:`design.config.json`})]}),`
`,c.jsx(t.p,{children:`For build scripts, code generators, or backend workers running in Node.js:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Local CLI providers`}),` (`,c.jsx(t.code,{children:`aiProviderClaudeCli`}),`, `,c.jsx(t.code,{children:`aiProviderAntigravity`}),`, `,c.jsx(t.code,{children:`aiProviderCodexCli`}),`, `,c.jsx(t.code,{children:`aiProviderGeminiCli`}),`, etc.) spawn local executables via `,c.jsx(t.code,{children:`node:child_process`}),` with `,c.jsx(t.code,{children:`timeoutMs`}),` and `,c.jsx(t.code,{children:`AbortSignal`}),` cleanup.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Claude Agent SDK`}),` (`,c.jsx(t.code,{children:`aiProviderClaudeAgent`}),`) runs `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),` with sandboxed `,c.jsx(t.code,{children:`cwd`}),`, `,c.jsx(t.code,{children:`permissionMode`}),`, and `,c.jsx(t.code,{children:`disallowedTools`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Project config initialization`}),` (`,c.jsx(t.code,{children:`createAiByConfig()`}),` from `,c.jsx(t.code,{children:`@dxtmisha/ai/config`}),`) reads `,c.jsx(t.code,{children:`aiType`}),`, `,c.jsx(t.code,{children:`aiKey`}),`, `,c.jsx(t.code,{children:`aiModel`}),`, and `,c.jsx(t.code,{children:`aiConfig`}),` from `,c.jsx(t.code,{children:`design.config.json`}),`:`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderAntigravity } from '@dxtmisha/ai'
import { createAiByConfig } from '@dxtmisha/ai/config'

AiProviders.add('antigravity-cli', aiProviderAntigravity)

const ai = createAiByConfig()
const result = await ai.generateResult('Generate release notes from git log.', false)
`})}),`
`,c.jsx(t.h2,{id:`server-security-checklist`,children:`Server Security Checklist`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Keep secrets server-side`}),` — pass API keys only on the server or via environment variables; use `,c.jsx(t.code,{children:`aiProviderEndpoint`}),` in browsers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Isolate per-request instances`}),` — never store a shared `,c.jsx(t.code,{children:`AiChat`}),` in a module-level variable on an SSR/API server.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Forward `,c.jsx(t.code,{children:`request.signal`})]}),` — pass `,c.jsx(t.code,{children:`request.signal`}),` into `,c.jsx(t.code,{children:`generateResult`}),` / `,c.jsx(t.code,{children:`generateFullStream`}),` so cancelled HTTP connections terminate upstream LLM calls and CLI processes immediately.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Pass `,c.jsx(t.code,{children:`exitOnError: false`})]}),` — prevent `,c.jsx(t.code,{children:`ai.generate()`}),` from terminating the server process on transient provider errors.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};