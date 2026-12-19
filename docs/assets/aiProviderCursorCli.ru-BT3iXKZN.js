import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Functions/aiProviderCursorCli - Фабрика провайдера Cursor Agent CLI`}),`
`,c.jsx(n.h1,{id:`aiprovidercursorcli`,children:c.jsx(n.code,{children:`aiProviderCursorCli`})}),`
`,c.jsxs(n.p,{children:[`Ленивая функция-обёртка провайдера `,c.jsxs(n.strong,{children:[`Cursor Agent CLI (`,c.jsx(n.code,{children:`agent`}),`)`]}),`. Инициализирует `,c.jsx(n.code,{children:`AiCursorCLI`}),` с параметрами `,c.jsx(n.code,{children:`options?.options?.providerOptions`}),` и возвращает его фабрику провайдера `,c.jsx(n.strong,{children:`Vercel AI SDK v4`}),` (`,c.jsx(n.code,{children:`AiProviderFactory`}),`).`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Создаёт экземпляр `,c.jsx(n.code,{children:`new AiCursorCLI(options?.options?.providerOptions)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Вызывает `,c.jsx(n.code,{children:`.createFactory()`}),`, лениво проверяя доступность `,c.jsx(n.code,{children:`node:child_process`}),` (`,c.jsx(n.code,{children:`spawn`}),`) и возвращая вызываемую фабрику `,c.jsx(n.code,{children:`AiProviderFactory`}),`, работающую поверх локального процесса `,c.jsx(n.code,{children:`agent`}),` CLI (`,c.jsx(n.code,{children:`--output-format json`}),` для непотоковых вызовов и `,c.jsx(n.code,{children:`--output-format stream-json --stream-partial-output`}),` для потокового NDJSON-вывода).`]}),`
`,c.jsxs(n.li,{children:[`Регистрируется в `,c.jsx(n.code,{children:`AiProviders`}),` (например, `,c.jsx(n.code,{children:`AiProviders.add('cursor-cli', aiProviderCursorCli)`}),`) для работы с `,c.jsx(n.code,{children:`AiSingle`}),` / `,c.jsx(n.code,{children:`AiChat`}),` или вызывается напрямую с `,c.jsx(n.code,{children:`generateText()`}),` / `,c.jsx(n.code,{children:`streamText()`}),` без установки дополнительных SDK-пакетов и без API-ключа.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions`}),` — Опциональные параметры конфигурации клиента:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiCallOptions`}),` — Дополнительные параметры генерации:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — Опции конкретного провайдера, содержащие секцию конфигурации `,c.jsx(n.code,{children:`cursorCli`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`command?: string`}),` — Имя или путь к исполняемому файлу CLI (по умолчанию `,c.jsx(n.code,{children:`'agent'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cwd?: string`}),` — Рабочая директория для запуска процесса CLI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`args?: string[]`}),` — Дополнительные аргументы CLI, передаваемые в `,c.jsx(n.code,{children:`agent`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`env?: Record<string, string>`}),` — Пользовательские переменные окружения, объединяемые с `,c.jsx(n.code,{children:`process.env`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeoutMs?: number`}),` — Таймаут выполнения в миллисекундах (положительное конечное число).`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — Промис с инициализированной фабрикой провайдера Cursor Agent CLI.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderCursorCli } from '@dxtmisha/ai'

// Прямая инициализация фабрики провайдера
const factory = await aiProviderCursorCli({
  options: {
    providerOptions: {
      cursorCli: {
        cwd: '/path/to/workspace',
        args: ['--mode', 'ask'],
        timeoutMs: 60_000
      }
    }
  }
})

const model = factory('gpt-5')

// Регистрация в AiProviders и использование с клиентом Ai
AiProviders.add('cursor-cli', aiProviderCursorCli)

const ai = new AiSingle({
  provider: 'cursor-cli',
  model: 'gpt-5',
  options: {
    providerOptions: {
      cursorCli: {
        cwd: process.cwd(),
        timeoutMs: 60_000
      }
    }
  }
})

const reply = await ai.generate('Опиши архитектуру репозитория.', false)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};