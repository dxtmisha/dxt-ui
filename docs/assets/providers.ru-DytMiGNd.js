import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/1. Провайдеры и настройка`}),`
`,c.jsx(n.h1,{id:`провайдеры-и-настройка`,children:`Провайдеры и настройка`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/ai`}),` не подключает и не регистрирует SDK провайдеров автоматически. Перед созданием экземпляров `,c.jsx(n.code,{children:`AiSingle`}),` или `,c.jsx(n.code,{children:`AiChat`}),` зарегистрируйте только нужные провайдеры в реестре `,c.jsx(n.code,{children:`AiProviders`}),`.`]}),`
`,c.jsx(n.h2,{id:`регистрация-провайдеров`,children:`Регистрация провайдеров`}),`
`,c.jsxs(n.p,{children:[`Вызовите `,c.jsx(n.code,{children:`AiProviders.add(name, wrapper)`}),` один раз при старте приложения или модуля:`]}),`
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
`,c.jsxs(n.p,{children:[`Несколько провайдеров можно зарегистрировать за один вызов через `,c.jsx(n.code,{children:`AiProviders.addList()`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderOpenAi, aiProviderClaude } from '@dxtmisha/ai'

AiProviders.addList({
  openai: aiProviderOpenAi,
  claude: aiProviderClaude
})
`})}),`
`,c.jsx(n.h2,{id:`облачные-api-провайдеры`,children:`Облачные API-провайдеры`}),`
`,c.jsxs(n.p,{children:[`| Функция | Peer-зависимость | Базовый URL по умолчанию | Env-переменная ключа |
| :--- | :--- | :--- | :--- |
| `,c.jsx(n.code,{children:`aiProviderOpenAi`}),` | `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` | OpenAI по умолчанию | `,c.jsx(n.code,{children:`OPENAI_API_KEY`}),` |
| `,c.jsx(n.code,{children:`aiProviderClaude`}),` | `,c.jsx(n.code,{children:`@ai-sdk/anthropic`}),` | Anthropic по умолчанию | `,c.jsx(n.code,{children:`ANTHROPIC_API_KEY`}),` |
| `,c.jsx(n.code,{children:`aiProviderGoogle`}),` | `,c.jsx(n.code,{children:`@ai-sdk/google`}),` | Google по умолчанию | `,c.jsx(n.code,{children:`GOOGLE_GENERATIVE_AI_API_KEY`}),` |
| `,c.jsx(n.code,{children:`aiProviderXai`}),` | `,c.jsx(n.code,{children:`@ai-sdk/xai`}),` | xAI по умолчанию | `,c.jsx(n.code,{children:`XAI_API_KEY`}),` |
| `,c.jsx(n.code,{children:`aiProviderDeepSeek`}),` | `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(n.code,{children:`https://api.deepseek.com`}),` | `,c.jsx(n.code,{children:`DEEPSEEK_API_KEY`}),` |
| `,c.jsx(n.code,{children:`aiProviderGroq`}),` | `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(n.code,{children:`https://api.groq.com/openai/v1`}),` | `,c.jsx(n.code,{children:`GROQ_API_KEY`}),` |
| `,c.jsx(n.code,{children:`aiProviderOpenRouter`}),` | `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(n.code,{children:`https://openrouter.ai/api/v1`}),` | `,c.jsx(n.code,{children:`OPENROUTER_API_KEY`}),` |
| `,c.jsx(n.code,{children:`aiProviderQwen`}),` | `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(n.code,{children:`https://dashscope-intl.aliyuncs.com/compatible-mode/v1`}),` | `,c.jsx(n.code,{children:`DASHSCOPE_API_KEY`}),` / `,c.jsx(n.code,{children:`QWEN_API_KEY`}),` |
| `,c.jsx(n.code,{children:`aiProviderZai`}),` | `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(n.code,{children:`https://api.z.ai/api/paas/v4`}),` | `,c.jsx(n.code,{children:`ZAI_API_KEY`}),` / `,c.jsx(n.code,{children:`ZHIPU_API_KEY`}),` |`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[`OpenAI-совместимые обёртки (`,c.jsx(n.code,{children:`DeepSeek`}),`, `,c.jsx(n.code,{children:`Groq`}),`, `,c.jsx(n.code,{children:`OpenRouter`}),`, `,c.jsx(n.code,{children:`Qwen`}),`, `,c.jsx(n.code,{children:`Z.ai`}),`) строго изолируют чтение своего ключа и `,c.jsx(n.strong,{children:`никогда`}),` не подставляют `,c.jsx(n.code,{children:`OPENAI_API_KEY`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`локальные-cli--и-agent-провайдеры-nodejs`,children:`Локальные CLI- и Agent-провайдеры (Node.js)`}),`
`,c.jsxs(n.p,{children:[`Эти провайдеры запускают локальные CLI-утилиты или оборачивают `,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),` в стандартный контракт `,c.jsx(n.code,{children:`LanguageModel`}),` Vercel AI SDK v4:`]}),`
`,c.jsxs(n.p,{children:[`| Функция | Команда / SDK | Ключ в `,c.jsx(n.code,{children:`providerOptions`}),` |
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
`,c.jsx(n.p,{children:`Пример с CLI-провайдером:`}),`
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
`,c.jsx(n.h2,{id:`безопасный-прокси-для-браузера`,children:`Безопасный прокси для браузера`}),`
`,c.jsxs(n.p,{children:[`В браузерных приложениях подключайте `,c.jsx(n.code,{children:`aiProviderEndpoint`}),`, чтобы отправлять запросы на собственный бэкенд-маршрут (`,c.jsx(n.code,{children:`/api/chat`}),`) вместо прямых обращений к API провайдеров:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderEndpoint } from '@dxtmisha/ai'

AiProviders.add('endpoint', aiProviderEndpoint)
`})}),`
`,c.jsxs(n.h2,{id:`инициализация-из-designconfigjson-nodejs`,children:[`Инициализация из `,c.jsx(n.code,{children:`design.config.json`}),` (Node.js)`]}),`
`,c.jsxs(n.p,{children:[`Для Node.js-скриптов и инструментов сборки, использующих `,c.jsx(n.code,{children:`@dxtmisha/config`}),`, импортируйте `,c.jsx(n.code,{children:`createAiByConfig`}),` из отдельной точки входа `,c.jsx(n.code,{children:`@dxtmisha/ai/config`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderClaudeCli } from '@dxtmisha/ai'
import { createAiByConfig } from '@dxtmisha/ai/config'

AiProviders.add('claude-cli', aiProviderClaudeCli)

const ai = createAiByConfig()
const reply = await ai.generate('Опиши этот файл.', false)
`})}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`createAiByConfig()`}),` намеренно вынесена из основного входа `,c.jsx(n.code,{children:`@dxtmisha/ai`}),`, чтобы `,c.jsx(n.code,{children:`@dxtmisha/config`}),` (`,c.jsx(n.code,{children:`node:fs`}),`) не попадал в браузерные сборки, и не регистрирует провайдеры в `,c.jsx(n.code,{children:`AiProviders`}),` автоматически.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};