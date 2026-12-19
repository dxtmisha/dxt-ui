import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Functions/aiProviderOpenCodeCli - Фабрика провайдера OpenCode CLI`}),`
`,c.jsx(n.h1,{id:`aiprovideropencodecli`,children:c.jsx(n.code,{children:`aiProviderOpenCodeCli`})}),`
`,c.jsxs(n.p,{children:[`Ленивая функция-обёртка провайдера `,c.jsxs(n.strong,{children:[`OpenCode CLI (`,c.jsx(n.code,{children:`opencode`}),`)`]}),`. Инициализирует `,c.jsx(n.code,{children:`AiOpenCodeCLI`}),` с параметрами `,c.jsx(n.code,{children:`options?.options?.providerOptions`}),` и возвращает его фабрику провайдера `,c.jsx(n.strong,{children:`Vercel AI SDK v4`}),` (`,c.jsx(n.code,{children:`AiProviderFactory`}),`).`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Создаёт экземпляр `,c.jsx(n.code,{children:`new AiOpenCodeCLI(options?.options?.providerOptions)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Вызывает `,c.jsx(n.code,{children:`.createFactory()`}),`, который лениво проверяет доступность `,c.jsx(n.code,{children:`node:child_process`}),` и возвращает вызываемую фабрику `,c.jsx(n.code,{children:`AiProviderFactory`}),`, работающую поверх локального процесса `,c.jsx(n.code,{children:`opencode run --format json`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Совместима с `,c.jsx(n.code,{children:`AiProviders.add('opencode-cli', aiProviderOpenCodeCli)`}),` и клиентами `,c.jsx(n.code,{children:`AiSingle`}),` / `,c.jsx(n.code,{children:`AiChat`}),`, а также напрямую с функциями Vercel AI SDK (`,c.jsx(n.code,{children:`generateText`}),`, `,c.jsx(n.code,{children:`streamText`}),`) и не требует установки дополнительных SDK-пакетов или API-ключа.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions`}),` — Опциональные параметры конфигурации клиента:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiCallOptions`}),` — Дополнительные параметры генерации и провайдера:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — Опции конкретного провайдера, передаваемые в `,c.jsx(n.code,{children:`AiOpenCodeCLI`}),` под ключом `,c.jsx(n.code,{children:`openCodeCli`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`command?: string`}),` — Имя или путь к исполняемому файлу CLI (по умолчанию `,c.jsx(n.code,{children:`'opencode'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cwd?: string`}),` — Рабочая директория для запуска процесса CLI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`args?: string[]`}),` — Дополнительные аргументы CLI, добавляемые перед `,c.jsx(n.code,{children:`-- <prompt>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`env?: Record<string, string>`}),` — Дополнительные переменные окружения, объединяемые с `,c.jsx(n.code,{children:`process.env`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeoutMs?: number`}),` — Опциональный таймаут выполнения процесса в миллисекундах (положительное конечное число).`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — Промис с инициализированной фабрикой провайдера OpenCode CLI.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderOpenCodeCli } from '@dxtmisha/ai'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};