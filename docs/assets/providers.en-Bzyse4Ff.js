import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/1. Providers & Setup`}),`
`,c.jsx(n.h1,{id:`providers--setup`,children:`Providers & Setup`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/ai`}),` does not bundle or register provider SDKs automatically. Before creating `,c.jsx(n.code,{children:`AiSingle`}),` or `,c.jsx(n.code,{children:`AiChat`}),` instances, register only the providers your application uses in `,c.jsx(n.code,{children:`AiProviders`}),`.`]}),`
`,c.jsx(n.h2,{id:`registering-providers`,children:`Registering Providers`}),`
`,c.jsxs(n.p,{children:[`Call `,c.jsx(n.code,{children:`AiProviders.add(name, wrapper)`}),` once at application startup (or per module):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
  AiProviders,
  aiProviderOpenAi,
  aiProviderClaude,
  aiProviderGoogle,
  aiProviderDeepSeek
} from '@dxtmisha/ai'

AiProviders.add('openai', aiProviderOpenAi)
AiProviders.add('claude', aiProviderClaude)
AiProviders.add('gemini', aiProviderGoogle)
AiProviders.add('deepseek', aiProviderDeepSeek)
`})}),`
`,c.jsxs(n.p,{children:[`You can register multiple providers simultaneously with `,c.jsx(n.code,{children:`AiProviders.addList()`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderOpenAi, aiProviderClaude } from '@dxtmisha/ai'

AiProviders.addList({
  openai: aiProviderOpenAi,
  claude: aiProviderClaude
})
`})}),`
`,c.jsx(n.h2,{id:`available-cloud-api-providers`,children:`Available Cloud API Providers`}),`
`,c.jsxs(n.p,{children:[`| Function | Peer Dependency | Default Base URL | Fallback Env Variable |
| :--- | :--- | :--- | :--- |
| `,c.jsx(n.code,{children:`aiProviderOpenAi`}),` | `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` | OpenAI default | `,c.jsx(n.code,{children:`OPENAI_API_KEY`}),` |
| `,c.jsx(n.code,{children:`aiProviderClaude`}),` | `,c.jsx(n.code,{children:`@ai-sdk/anthropic`}),` | Anthropic default | `,c.jsx(n.code,{children:`ANTHROPIC_API_KEY`}),` |
| `,c.jsx(n.code,{children:`aiProviderGoogle`}),` | `,c.jsx(n.code,{children:`@ai-sdk/google`}),` | Google default | `,c.jsx(n.code,{children:`GOOGLE_GENERATIVE_AI_API_KEY`}),` |
| `,c.jsx(n.code,{children:`aiProviderXai`}),` | `,c.jsx(n.code,{children:`@ai-sdk/xai`}),` | xAI default | `,c.jsx(n.code,{children:`XAI_API_KEY`}),` |
| `,c.jsx(n.code,{children:`aiProviderDeepSeek`}),` | `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(n.code,{children:`https://api.deepseek.com`}),` | `,c.jsx(n.code,{children:`DEEPSEEK_API_KEY`}),` |
| `,c.jsx(n.code,{children:`aiProviderGroq`}),` | `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(n.code,{children:`https://api.groq.com/openai/v1`}),` | `,c.jsx(n.code,{children:`GROQ_API_KEY`}),` |
| `,c.jsx(n.code,{children:`aiProviderOpenRouter`}),` | `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(n.code,{children:`https://openrouter.ai/api/v1`}),` | `,c.jsx(n.code,{children:`OPENROUTER_API_KEY`}),` |
| `,c.jsx(n.code,{children:`aiProviderQwen`}),` | `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(n.code,{children:`https://dashscope-intl.aliyuncs.com/compatible-mode/v1`}),` | `,c.jsx(n.code,{children:`DASHSCOPE_API_KEY`}),` / `,c.jsx(n.code,{children:`QWEN_API_KEY`}),` |
| `,c.jsx(n.code,{children:`aiProviderZai`}),` | `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(n.code,{children:`https://api.z.ai/api/paas/v4`}),` | `,c.jsx(n.code,{children:`ZAI_API_KEY`}),` / `,c.jsx(n.code,{children:`ZHIPU_API_KEY`}),` |`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[`OpenAI-compatible wrappers (`,c.jsx(n.code,{children:`DeepSeek`}),`, `,c.jsx(n.code,{children:`Groq`}),`, `,c.jsx(n.code,{children:`OpenRouter`}),`, `,c.jsx(n.code,{children:`Qwen`}),`, `,c.jsx(n.code,{children:`Z.ai`}),`) strictly isolate their API key lookup and `,c.jsx(n.strong,{children:`never`}),` fall back to `,c.jsx(n.code,{children:`OPENAI_API_KEY`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`available-local-cli--agent-providers-nodejs`,children:`Available Local CLI & Agent Providers (Node.js)`}),`
`,c.jsxs(n.p,{children:[`These providers spawn local CLI tools or wrap `,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),` as Vercel AI SDK v4 `,c.jsx(n.code,{children:`LanguageModel`}),` instances:`]}),`
`,c.jsxs(n.p,{children:[`| Function | Executable / SDK | `,c.jsx(n.code,{children:`providerOptions`}),` Key |
| :--- | :--- | :--- |
| `,c.jsx(n.code,{children:`aiProviderAntigravity`}),` | `,c.jsx(n.code,{children:`agy`}),` | `,c.jsx(n.code,{children:`antigravity`}),` |
| `,c.jsx(n.code,{children:`aiProviderClaudeCli`}),` | `,c.jsx(n.code,{children:`claude`}),` | `,c.jsx(n.code,{children:`claudeCli`}),` |
| `,c.jsx(n.code,{children:`aiProviderClaudeAgent`}),` | `,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),` | `,c.jsx(n.code,{children:`claudeAgent`}),` |
| `,c.jsx(n.code,{children:`aiProviderCodexCli`}),` | `,c.jsx(n.code,{children:`codex`}),` | `,c.jsx(n.code,{children:`codexCli`}),` |
| `,c.jsx(n.code,{children:`aiProviderCopilotCli`}),` | `,c.jsx(n.code,{children:`copilot`}),` | `,c.jsx(n.code,{children:`copilotCli`}),` |
| `,c.jsx(n.code,{children:`aiProviderCursorCli`}),` | `,c.jsx(n.code,{children:`agent`}),` | `,c.jsx(n.code,{children:`cursorCli`}),` |
| `,c.jsx(n.code,{children:`aiProviderGeminiCli`}),` | `,c.jsx(n.code,{children:`gemini`}),` | `,c.jsx(n.code,{children:`geminiCli`}),` |
| `,c.jsx(n.code,{children:`aiProviderOpenCodeCli`}),` | `,c.jsx(n.code,{children:`opencode`}),` | `,c.jsx(n.code,{children:`openCodeCli`}),` |
| `,c.jsx(n.code,{children:`aiProviderQwenCli`}),` | `,c.jsx(n.code,{children:`qwen`}),` | `,c.jsx(n.code,{children:`qwenCli`}),` |`]}),`
`,c.jsx(n.p,{children:`Example with a CLI provider:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderClaudeCli } from '@dxtmisha/ai'

AiProviders.add('claude-cli', aiProviderClaudeCli)

const ai = new AiSingle({
  provider: 'claude-cli',
  model: 'claude-sonnet-4-5',
  options: {
    providerOptions: {
      claudeCli: {
        cwd: process.cwd(),
        timeoutMs: 60000
      }
    }
  }
})
`})}),`
`,c.jsx(n.h2,{id:`browser-safe-endpoint-proxy`,children:`Browser-Safe Endpoint Proxy`}),`
`,c.jsxs(n.p,{children:[`For browser applications, use `,c.jsx(n.code,{children:`aiProviderEndpoint`}),` so requests go to your own server route (`,c.jsx(n.code,{children:`/api/chat`}),`) instead of calling LLM vendors directly:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderEndpoint } from '@dxtmisha/ai'

AiProviders.add('endpoint', aiProviderEndpoint)
`})}),`
`,c.jsxs(n.h2,{id:`initializing-from-designconfigjson-nodejs`,children:[`Initializing from `,c.jsx(n.code,{children:`design.config.json`}),` (Node.js)`]}),`
`,c.jsxs(n.p,{children:[`In Node.js scripts and build tools that use `,c.jsx(n.code,{children:`@dxtmisha/config`}),`, import `,c.jsx(n.code,{children:`createAiByConfig`}),` from the dedicated `,c.jsx(n.code,{children:`@dxtmisha/ai/config`}),` entry point:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderClaudeCli } from '@dxtmisha/ai'
import { createAiByConfig } from '@dxtmisha/ai/config'

AiProviders.add('claude-cli', aiProviderClaudeCli)

const ai = createAiByConfig()
const reply = await ai.generate('Summarize this file.', false)
`})}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`createAiByConfig()`}),` is intentionally excluded from the main `,c.jsx(n.code,{children:`@dxtmisha/ai`}),` entry so `,c.jsx(n.code,{children:`@dxtmisha/config`}),` (`,c.jsx(n.code,{children:`node:fs`}),`) is never pulled into browser builds, and it does not register providers in `,c.jsx(n.code,{children:`AiProviders`}),` automatically.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};