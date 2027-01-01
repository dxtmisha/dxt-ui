import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Functions/aiProviderClaudeAgent - Фабрика провайдера Claude Agent SDK`}),`
`,c.jsx(t.h1,{id:`aiproviderclaudeagent`,children:c.jsx(t.code,{children:`aiProviderClaudeAgent`})}),`
`,c.jsxs(t.p,{children:[`Ленивая функция-обёртка провайдера `,c.jsx(t.strong,{children:`Claude Agent SDK`}),` (`,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),`). Создаёт экземпляр `,c.jsx(t.code,{children:`AiClaudeAgent`}),` с переданными `,c.jsx(t.code,{children:`AiConfigOptions`}),` и возвращает фабрику провайдера `,c.jsx(t.strong,{children:`Vercel AI SDK v4`}),` (`,c.jsx(t.code,{children:`AiProviderFactory`}),`).`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Создаёт изолированный экземпляр `,c.jsx(t.code,{children:`AiClaudeAgent(options)`}),` на каждый вызов и делегирует инициализацию методу `,c.jsx(t.code,{children:`createFactory()`}),`, исключая общее изменяемое состояние между вызовами и SSR-запросами.`]}),`
`,c.jsxs(t.li,{children:[`Лениво загружает `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),` с помощью динамического `,c.jsx(t.code,{children:`import()`}),`, оставляя пакет опциональной peer-зависимостью до момента фактического вызова.`]}),`
`,c.jsxs(t.li,{children:[`Проверяет экспортируемую функцию `,c.jsx(t.code,{children:`query`}),` (маршрутизируя ошибки отсутствующего или некорректного экспорта через `,c.jsx(t.code,{children:`ErrorCenter`}),`) и возвращает вызываемую фабрику `,c.jsx(t.code,{children:`AiProviderFactory`}),` с поддержкой `,c.jsx(t.code,{children:`doGenerate()`}),` и `,c.jsx(t.code,{children:`doStream()`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Передаёт `,c.jsx(t.code,{children:`options.key`}),` (или `,c.jsx(t.code,{children:`options.providerOptions.claudeAgent.apiKey`}),`) в `,c.jsx(t.code,{children:`env.ANTHROPIC_API_KEY`}),`, недеструктивно объединяет `,c.jsx(t.code,{children:`providerOptions.claudeAgent`}),` с параметрами конкретного вызова и фильтрует опасные для прототипа ключи в пользовательском `,c.jsx(t.code,{children:`env`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Опциональные параметры конфигурации клиента:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string`}),` — Опциональный API-ключ Anthropic, передаваемый в `,c.jsx(t.code,{children:`env.ANTHROPIC_API_KEY`}),` (если не указан, используется `,c.jsx(t.code,{children:`process.env.ANTHROPIC_API_KEY`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiCallOptions`}),` — Опциональные параметры вызова, включая `,c.jsx(t.code,{children:`providerOptions.claudeAgent`}),` (`,c.jsx(t.code,{children:`cwd`}),`, `,c.jsx(t.code,{children:`env`}),`, `,c.jsx(t.code,{children:`permissionMode`}),`, `,c.jsx(t.code,{children:`allowDangerouslySkipPermissions`}),`, `,c.jsx(t.code,{children:`maxTurns`}),`, `,c.jsx(t.code,{children:`allowedTools`}),`, `,c.jsx(t.code,{children:`disallowedTools`}),` и др.).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Промис с инициализированной фабрикой провайдера Claude Agent SDK (`,c.jsx(t.code,{children:`(modelId: string) => LanguageModel`}),`).`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderClaudeAgent } from '@dxtmisha/ai'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};