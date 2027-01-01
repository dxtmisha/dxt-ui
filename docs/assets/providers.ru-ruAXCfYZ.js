import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/1. Провайдеры и настройка`}),`
`,c.jsx(t.h1,{id:`провайдеры-и-настройка`,children:`Провайдеры и настройка`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/ai`}),` не подключает и не регистрирует SDK провайдеров автоматически. Перед созданием экземпляров `,c.jsx(t.code,{children:`AiSingle`}),` или `,c.jsx(t.code,{children:`AiChat`}),` зарегистрируйте только нужные провайдеры в реестре `,c.jsx(t.code,{children:`AiProviders`}),`.`]}),`
`,c.jsx(t.h2,{id:`регистрация-провайдеров`,children:`Регистрация провайдеров`}),`
`,c.jsxs(t.p,{children:[`Вызовите `,c.jsx(t.code,{children:`AiProviders.add(name, wrapper)`}),` один раз при старте приложения или модуля:`]}),`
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
`,c.jsxs(t.p,{children:[`Несколько провайдеров можно зарегистрировать за один вызов через `,c.jsx(t.code,{children:`AiProviders.addList()`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderOpenAi, aiProviderClaude } from '@dxtmisha/ai'

AiProviders.addList({
  openai: aiProviderOpenAi,
  claude: aiProviderClaude
})
`})}),`
`,c.jsx(t.h2,{id:`облачные-api-провайдеры`,children:`Облачные API-провайдеры`}),`
`,c.jsxs(t.p,{children:[`| Функция | Peer-зависимость | Базовый URL по умолчанию | Env-переменная ключа |
| :--- | :--- | :--- | :--- |
| `,c.jsx(t.code,{children:`aiProviderOpenAi`}),` | `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` | OpenAI по умолчанию | `,c.jsx(t.code,{children:`OPENAI_API_KEY`}),` |
| `,c.jsx(t.code,{children:`aiProviderClaude`}),` | `,c.jsx(t.code,{children:`@ai-sdk/anthropic`}),` | Anthropic по умолчанию | `,c.jsx(t.code,{children:`ANTHROPIC_API_KEY`}),` |
| `,c.jsx(t.code,{children:`aiProviderGoogle`}),` | `,c.jsx(t.code,{children:`@ai-sdk/google`}),` | Google по умолчанию | `,c.jsx(t.code,{children:`GOOGLE_GENERATIVE_AI_API_KEY`}),` |
| `,c.jsx(t.code,{children:`aiProviderXai`}),` | `,c.jsx(t.code,{children:`@ai-sdk/xai`}),` | xAI по умолчанию | `,c.jsx(t.code,{children:`XAI_API_KEY`}),` |
| `,c.jsx(t.code,{children:`aiProviderDeepSeek`}),` | `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(t.code,{children:`https://api.deepseek.com`}),` | `,c.jsx(t.code,{children:`DEEPSEEK_API_KEY`}),` |
| `,c.jsx(t.code,{children:`aiProviderGroq`}),` | `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(t.code,{children:`https://api.groq.com/openai/v1`}),` | `,c.jsx(t.code,{children:`GROQ_API_KEY`}),` |
| `,c.jsx(t.code,{children:`aiProviderOpenRouter`}),` | `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(t.code,{children:`https://openrouter.ai/api/v1`}),` | `,c.jsx(t.code,{children:`OPENROUTER_API_KEY`}),` |
| `,c.jsx(t.code,{children:`aiProviderQwen`}),` | `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(t.code,{children:`https://dashscope-intl.aliyuncs.com/compatible-mode/v1`}),` | `,c.jsx(t.code,{children:`DASHSCOPE_API_KEY`}),` / `,c.jsx(t.code,{children:`QWEN_API_KEY`}),` |
| `,c.jsx(t.code,{children:`aiProviderZai`}),` | `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(t.code,{children:`https://api.z.ai/api/paas/v4`}),` | `,c.jsx(t.code,{children:`ZAI_API_KEY`}),` / `,c.jsx(t.code,{children:`ZHIPU_API_KEY`}),` |`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`OpenAI-совместимые обёртки (`,c.jsx(t.code,{children:`DeepSeek`}),`, `,c.jsx(t.code,{children:`Groq`}),`, `,c.jsx(t.code,{children:`OpenRouter`}),`, `,c.jsx(t.code,{children:`Qwen`}),`, `,c.jsx(t.code,{children:`Z.ai`}),`) строго изолируют чтение своего ключа и `,c.jsx(t.strong,{children:`никогда`}),` не подставляют `,c.jsx(t.code,{children:`OPENAI_API_KEY`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`локальные-cli--и-agent-провайдеры-nodejs`,children:`Локальные CLI- и Agent-провайдеры (Node.js)`}),`
`,c.jsxs(t.p,{children:[`Эти провайдеры запускают локальные CLI-утилиты или оборачивают `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),` в стандартный контракт `,c.jsx(t.code,{children:`LanguageModel`}),` Vercel AI SDK v4:`]}),`
`,c.jsxs(t.p,{children:[`| Функция | Команда / SDK | Ключ в `,c.jsx(t.code,{children:`providerOptions`}),` |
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
`,c.jsx(t.p,{children:`Пример с CLI-провайдером:`}),`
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
`,c.jsx(t.h2,{id:`безопасный-прокси-для-браузера`,children:`Безопасный прокси для браузера`}),`
`,c.jsxs(t.p,{children:[`В браузерных приложениях подключайте `,c.jsx(t.code,{children:`aiProviderEndpoint`}),`, чтобы отправлять запросы на собственный бэкенд-маршрут (`,c.jsx(t.code,{children:`/api/chat`}),`) вместо прямых обращений к API провайдеров:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderEndpoint } from '@dxtmisha/ai'

AiProviders.add('endpoint', aiProviderEndpoint)
`})}),`
`,c.jsxs(t.h2,{id:`инициализация-из-designconfigjson-nodejs`,children:[`Инициализация из `,c.jsx(t.code,{children:`design.config.json`}),` (Node.js)`]}),`
`,c.jsxs(t.p,{children:[`Для Node.js-скриптов и инструментов сборки, использующих `,c.jsx(t.code,{children:`@dxtmisha/config`}),`, импортируйте `,c.jsx(t.code,{children:`createAiByConfig`}),` из отдельной точки входа `,c.jsx(t.code,{children:`@dxtmisha/ai/config`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderClaudeCli } from '@dxtmisha/ai'
import { createAiByConfig } from '@dxtmisha/ai/config'

AiProviders.add('claude-cli', aiProviderClaudeCli)

const ai = createAiByConfig()
const reply = await ai.generate('Опиши этот файл.', false)
`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`createAiByConfig()`}),` намеренно вынесена из основного входа `,c.jsx(t.code,{children:`@dxtmisha/ai`}),`, чтобы `,c.jsx(t.code,{children:`@dxtmisha/config`}),` (`,c.jsx(t.code,{children:`node:fs`}),`) не попадал в браузерные сборки, и не регистрирует провайдеры в `,c.jsx(t.code,{children:`AiProviders`}),` автоматически.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};