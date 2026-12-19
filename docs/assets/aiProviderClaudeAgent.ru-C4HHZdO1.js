import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Functions/aiProviderClaudeAgent - Фабрика провайдера Claude Agent SDK`}),`
`,c.jsx(n.h1,{id:`aiproviderclaudeagent`,children:c.jsx(n.code,{children:`aiProviderClaudeAgent`})}),`
`,c.jsxs(n.p,{children:[`Ленивая функция-обёртка провайдера `,c.jsx(n.strong,{children:`Claude Agent SDK`}),` (`,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),`). Создаёт экземпляр `,c.jsx(n.code,{children:`AiClaudeAgent`}),` с переданными `,c.jsx(n.code,{children:`AiConfigOptions`}),` и возвращает фабрику провайдера `,c.jsx(n.strong,{children:`Vercel AI SDK v4`}),` (`,c.jsx(n.code,{children:`AiProviderFactory`}),`).`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Создаёт изолированный экземпляр `,c.jsx(n.code,{children:`AiClaudeAgent(options)`}),` на каждый вызов и делегирует инициализацию методу `,c.jsx(n.code,{children:`createFactory()`}),`, исключая общее изменяемое состояние между вызовами и SSR-запросами.`]}),`
`,c.jsxs(n.li,{children:[`Лениво загружает `,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),` с помощью динамического `,c.jsx(n.code,{children:`import()`}),`, оставляя пакет опциональной peer-зависимостью до момента фактического вызова.`]}),`
`,c.jsxs(n.li,{children:[`Проверяет экспортируемую функцию `,c.jsx(n.code,{children:`query`}),` (маршрутизируя ошибки отсутствующего или некорректного экспорта через `,c.jsx(n.code,{children:`ErrorCenter`}),`) и возвращает вызываемую фабрику `,c.jsx(n.code,{children:`AiProviderFactory`}),` с поддержкой `,c.jsx(n.code,{children:`doGenerate()`}),` и `,c.jsx(n.code,{children:`doStream()`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Передаёт `,c.jsx(n.code,{children:`options.key`}),` (или `,c.jsx(n.code,{children:`options.providerOptions.claudeAgent.apiKey`}),`) в `,c.jsx(n.code,{children:`env.ANTHROPIC_API_KEY`}),`, недеструктивно объединяет `,c.jsx(n.code,{children:`providerOptions.claudeAgent`}),` с параметрами конкретного вызова и фильтрует опасные для прототипа ключи в пользовательском `,c.jsx(n.code,{children:`env`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions`}),` — Опциональные параметры конфигурации клиента:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string`}),` — Опциональный API-ключ Anthropic, передаваемый в `,c.jsx(n.code,{children:`env.ANTHROPIC_API_KEY`}),` (если не указан, используется `,c.jsx(n.code,{children:`process.env.ANTHROPIC_API_KEY`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiCallOptions`}),` — Опциональные параметры вызова, включая `,c.jsx(n.code,{children:`providerOptions.claudeAgent`}),` (`,c.jsx(n.code,{children:`cwd`}),`, `,c.jsx(n.code,{children:`env`}),`, `,c.jsx(n.code,{children:`permissionMode`}),`, `,c.jsx(n.code,{children:`allowDangerouslySkipPermissions`}),`, `,c.jsx(n.code,{children:`maxTurns`}),`, `,c.jsx(n.code,{children:`allowedTools`}),`, `,c.jsx(n.code,{children:`disallowedTools`}),` и др.).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — Промис с инициализированной фабрикой провайдера Claude Agent SDK (`,c.jsx(n.code,{children:`(modelId: string) => LanguageModel`}),`).`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderClaudeAgent } from '@dxtmisha/ai'

// Прямое использование фабрики
const factory = await aiProviderClaudeAgent({
  key: process.env.ANTHROPIC_API_KEY,
  options: {
    providerOptions: {
      claudeAgent: {
        cwd: process.cwd(),
        permissionMode: 'acceptEdits',
        maxTurns: 5
      }
    }
  }
})

const model = factory('claude-sonnet-4-5')

// Регистрация в качестве ленивого провайдера в AiProviders
AiProviders.add('claude-agent', aiProviderClaudeAgent)

const ai = new AiSingle({
  provider: 'claude-agent',
  key: process.env.ANTHROPIC_API_KEY,
  model: 'claude-sonnet-4-5'
})

const reply = await ai.generate('Проверь структуру репозитория.')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};