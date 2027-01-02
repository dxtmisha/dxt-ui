import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Functions/aiProviderOpenCodeCli - Фабрика провайдера OpenCode CLI`}),`
`,c.jsx(t.h1,{id:`aiprovideropencodecli`,children:c.jsx(t.code,{children:`aiProviderOpenCodeCli`})}),`
`,c.jsxs(t.p,{children:[`Ленивая функция-обёртка провайдера `,c.jsxs(t.strong,{children:[`OpenCode CLI (`,c.jsx(t.code,{children:`opencode`}),`)`]}),`. Инициализирует `,c.jsx(t.code,{children:`AiOpenCodeCLI`}),` с параметрами `,c.jsx(t.code,{children:`options?.options?.providerOptions`}),` и возвращает его фабрику провайдера `,c.jsx(t.strong,{children:`Vercel AI SDK v4`}),` (`,c.jsx(t.code,{children:`AiProviderFactory`}),`).`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Создаёт экземпляр `,c.jsx(t.code,{children:`new AiOpenCodeCLI(options?.options?.providerOptions)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Вызывает `,c.jsx(t.code,{children:`.createFactory()`}),`, который лениво проверяет доступность `,c.jsx(t.code,{children:`node:child_process`}),` и возвращает вызываемую фабрику `,c.jsx(t.code,{children:`AiProviderFactory`}),`, работающую поверх локального процесса `,c.jsx(t.code,{children:`opencode run --format json`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Совместима с `,c.jsx(t.code,{children:`AiProviders.add('opencode-cli', aiProviderOpenCodeCli)`}),` и клиентами `,c.jsx(t.code,{children:`AiSingle`}),` / `,c.jsx(t.code,{children:`AiChat`}),`, а также напрямую с функциями Vercel AI SDK (`,c.jsx(t.code,{children:`generateText`}),`, `,c.jsx(t.code,{children:`streamText`}),`) и не требует установки дополнительных SDK-пакетов или API-ключа.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Опциональные параметры конфигурации клиента:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiCallOptions`}),` — Дополнительные параметры генерации и провайдера:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — Опции конкретного провайдера, передаваемые в `,c.jsx(t.code,{children:`AiOpenCodeCLI`}),` под ключом `,c.jsx(t.code,{children:`openCodeCli`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`command?: string`}),` — Имя или путь к исполняемому файлу CLI (по умолчанию `,c.jsx(t.code,{children:`'opencode'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cwd?: string`}),` — Рабочая директория для запуска процесса CLI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`args?: string[]`}),` — Дополнительные аргументы CLI, добавляемые перед `,c.jsx(t.code,{children:`-- <prompt>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`env?: Record<string, string>`}),` — Дополнительные переменные окружения, объединяемые с `,c.jsx(t.code,{children:`process.env`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeoutMs?: number`}),` — Опциональный таймаут выполнения процесса в миллисекундах (положительное конечное число).`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Промис с инициализированной фабрикой провайдера OpenCode CLI.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderOpenCodeCli } from '@dxtmisha/ai'

// Прямое использование с Vercel AI SDK
const factory = await aiProviderOpenCodeCli({
  options: {
    providerOptions: {
      openCodeCli: {
        cwd: '/path/to/workspace',
        args: ['--agent', 'plan'],
        timeoutMs: 60_000
      }
    }
  }
})

const model = factory('anthropic/claude-sonnet-4-5')

// Регистрация в AiProviders и использование с клиентом Ai
AiProviders.add('opencode-cli', aiProviderOpenCodeCli)

const ai = new AiSingle({
  provider: 'opencode-cli',
  model: 'anthropic/claude-sonnet-4-5',
  options: {
    providerOptions: {
      openCodeCli: { cwd: process.cwd() }
    }
  }
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};