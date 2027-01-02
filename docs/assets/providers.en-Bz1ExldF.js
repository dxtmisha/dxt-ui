import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/1. Providers & Setup`}),`
`,c.jsx(t.h1,{id:`providers--setup`,children:`Providers & Setup`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/ai`}),` does not bundle or register provider SDKs automatically. Before creating `,c.jsx(t.code,{children:`AiSingle`}),` or `,c.jsx(t.code,{children:`AiChat`}),` instances, register only the providers your application uses in `,c.jsx(t.code,{children:`AiProviders`}),`.`]}),`
`,c.jsx(t.h2,{id:`registering-providers`,children:`Registering Providers`}),`
`,c.jsxs(t.p,{children:[`Call `,c.jsx(t.code,{children:`AiProviders.add(name, wrapper)`}),` once at application startup (or per module):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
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
`,c.jsxs(t.p,{children:[`You can register multiple providers simultaneously with `,c.jsx(t.code,{children:`AiProviders.addList()`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderOpenAi, aiProviderClaude } from '@dxtmisha/ai'

AiProviders.addList({
  openai: aiProviderOpenAi,
  claude: aiProviderClaude
})
`})}),`
`,c.jsx(t.h2,{id:`available-cloud-api-providers`,children:`Available Cloud API Providers`}),`
`,c.jsxs(t.p,{children:[`| Function | Peer Dependency | Default Base URL | Fallback Env Variable |
| :--- | :--- | :--- | :--- |
| `,c.jsx(t.code,{children:`aiProviderOpenAi`}),` | `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` | OpenAI default | `,c.jsx(t.code,{children:`OPENAI_API_KEY`}),` |
| `,c.jsx(t.code,{children:`aiProviderClaude`}),` | `,c.jsx(t.code,{children:`@ai-sdk/anthropic`}),` | Anthropic default | `,c.jsx(t.code,{children:`ANTHROPIC_API_KEY`}),` |
| `,c.jsx(t.code,{children:`aiProviderGoogle`}),` | `,c.jsx(t.code,{children:`@ai-sdk/google`}),` | Google default | `,c.jsx(t.code,{children:`GOOGLE_GENERATIVE_AI_API_KEY`}),` |
| `,c.jsx(t.code,{children:`aiProviderXai`}),` | `,c.jsx(t.code,{children:`@ai-sdk/xai`}),` | xAI default | `,c.jsx(t.code,{children:`XAI_API_KEY`}),` |
| `,c.jsx(t.code,{children:`aiProviderDeepSeek`}),` | `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(t.code,{children:`https://api.deepseek.com`}),` | `,c.jsx(t.code,{children:`DEEPSEEK_API_KEY`}),` |
| `,c.jsx(t.code,{children:`aiProviderGroq`}),` | `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(t.code,{children:`https://api.groq.com/openai/v1`}),` | `,c.jsx(t.code,{children:`GROQ_API_KEY`}),` |
| `,c.jsx(t.code,{children:`aiProviderOpenRouter`}),` | `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(t.code,{children:`https://openrouter.ai/api/v1`}),` | `,c.jsx(t.code,{children:`OPENROUTER_API_KEY`}),` |
| `,c.jsx(t.code,{children:`aiProviderQwen`}),` | `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(t.code,{children:`https://dashscope-intl.aliyuncs.com/compatible-mode/v1`}),` | `,c.jsx(t.code,{children:`DASHSCOPE_API_KEY`}),` / `,c.jsx(t.code,{children:`QWEN_API_KEY`}),` |
| `,c.jsx(t.code,{children:`aiProviderZai`}),` | `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(t.code,{children:`https://api.z.ai/api/paas/v4`}),` | `,c.jsx(t.code,{children:`ZAI_API_KEY`}),` / `,c.jsx(t.code,{children:`ZHIPU_API_KEY`}),` |`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`OpenAI-compatible wrappers (`,c.jsx(t.code,{children:`DeepSeek`}),`, `,c.jsx(t.code,{children:`Groq`}),`, `,c.jsx(t.code,{children:`OpenRouter`}),`, `,c.jsx(t.code,{children:`Qwen`}),`, `,c.jsx(t.code,{children:`Z.ai`}),`) strictly isolate their API key lookup and `,c.jsx(t.strong,{children:`never`}),` fall back to `,c.jsx(t.code,{children:`OPENAI_API_KEY`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`available-local-cli--agent-providers-nodejs`,children:`Available Local CLI & Agent Providers (Node.js)`}),`
`,c.jsxs(t.p,{children:[`These providers spawn local CLI tools or wrap `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),` as Vercel AI SDK v4 `,c.jsx(t.code,{children:`LanguageModel`}),` instances:`]}),`
`,c.jsxs(t.p,{children:[`| Function | Executable / SDK | `,c.jsx(t.code,{children:`providerOptions`}),` Key |
| :--- | :--- | :--- |
| `,c.jsx(t.code,{children:`aiProviderAntigravity`}),` | `,c.jsx(t.code,{children:`agy`}),` | `,c.jsx(t.code,{children:`antigravity`}),` |
| `,c.jsx(t.code,{children:`aiProviderClaudeCli`}),` | `,c.jsx(t.code,{children:`claude`}),` | `,c.jsx(t.code,{children:`claudeCli`}),` |
| `,c.jsx(t.code,{children:`aiProviderClaudeAgent`}),` | `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),` | `,c.jsx(t.code,{children:`claudeAgent`}),` |
| `,c.jsx(t.code,{children:`aiProviderCodexCli`}),` | `,c.jsx(t.code,{children:`codex`}),` | `,c.jsx(t.code,{children:`codexCli`}),` |
| `,c.jsx(t.code,{children:`aiProviderCopilotCli`}),` | `,c.jsx(t.code,{children:`copilot`}),` | `,c.jsx(t.code,{children:`copilotCli`}),` |
| `,c.jsx(t.code,{children:`aiProviderCursorCli`}),` | `,c.jsx(t.code,{children:`agent`}),` | `,c.jsx(t.code,{children:`cursorCli`}),` |
| `,c.jsx(t.code,{children:`aiProviderGeminiCli`}),` | `,c.jsx(t.code,{children:`gemini`}),` | `,c.jsx(t.code,{children:`geminiCli`}),` |
| `,c.jsx(t.code,{children:`aiProviderOpenCodeCli`}),` | `,c.jsx(t.code,{children:`opencode`}),` | `,c.jsx(t.code,{children:`openCodeCli`}),` |
| `,c.jsx(t.code,{children:`aiProviderQwenCli`}),` | `,c.jsx(t.code,{children:`qwen`}),` | `,c.jsx(t.code,{children:`qwenCli`}),` |`]}),`
`,c.jsx(t.p,{children:`Example with a CLI provider:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderClaudeCli } from '@dxtmisha/ai'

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
`,c.jsx(t.h2,{id:`browser-safe-endpoint-proxy`,children:`Browser-Safe Endpoint Proxy`}),`
`,c.jsxs(t.p,{children:[`For browser applications, use `,c.jsx(t.code,{children:`aiProviderEndpoint`}),` so requests go to your own server route (`,c.jsx(t.code,{children:`/api/chat`}),`) instead of calling LLM vendors directly:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderEndpoint } from '@dxtmisha/ai'

AiProviders.add('endpoint', aiProviderEndpoint)
`})}),`
`,c.jsxs(t.h2,{id:`initializing-from-designconfigjson-nodejs`,children:[`Initializing from `,c.jsx(t.code,{children:`design.config.json`}),` (Node.js)`]}),`
`,c.jsxs(t.p,{children:[`In Node.js scripts and build tools that use `,c.jsx(t.code,{children:`@dxtmisha/config`}),`, import `,c.jsx(t.code,{children:`createAiByConfig`}),` from the dedicated `,c.jsx(t.code,{children:`@dxtmisha/ai/config`}),` entry point:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderClaudeCli } from '@dxtmisha/ai'
import { createAiByConfig } from '@dxtmisha/ai/config'

AiProviders.add('claude-cli', aiProviderClaudeCli)

const ai = createAiByConfig()
const reply = await ai.generate('Summarize this file.', false)
`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`createAiByConfig()`}),` is intentionally excluded from the main `,c.jsx(t.code,{children:`@dxtmisha/ai`}),` entry so `,c.jsx(t.code,{children:`@dxtmisha/config`}),` (`,c.jsx(t.code,{children:`node:fs`}),`) is never pulled into browser builds, and it does not register providers in `,c.jsx(t.code,{children:`AiProviders`}),` automatically.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};