import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Functions/aiProviderGeminiCli - Фабрика провайдера Google Gemini CLI`}),`
`,c.jsx(t.h1,{id:`aiprovidergeminicli`,children:c.jsx(t.code,{children:`aiProviderGeminiCli`})}),`
`,c.jsxs(t.p,{children:[`Ленивая функция-обёртка провайдера `,c.jsxs(t.strong,{children:[`Google Gemini CLI (`,c.jsx(t.code,{children:`gemini`}),`)`]}),`. Инициализирует `,c.jsx(t.code,{children:`AiGeminiCLI`}),` с параметрами `,c.jsx(t.code,{children:`options?.options?.providerOptions`}),` и возвращает его фабрику провайдера `,c.jsx(t.strong,{children:`Vercel AI SDK v4`}),` (`,c.jsx(t.code,{children:`AiProviderFactory`}),`).`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Создаёт экземпляр `,c.jsx(t.code,{children:`new AiGeminiCLI(options?.options?.providerOptions)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Вызывает `,c.jsx(t.code,{children:`.createFactory()`}),`, лениво проверяя доступность `,c.jsx(t.code,{children:`node:child_process`}),` (`,c.jsx(t.code,{children:`spawn`}),`) и возвращая вызываемую фабрику `,c.jsx(t.code,{children:`AiProviderFactory`}),`, работающую поверх локального процесса `,c.jsx(t.code,{children:`gemini`}),` CLI (`,c.jsx(t.code,{children:`--output-format json`}),` для непотоковых вызовов и `,c.jsx(t.code,{children:`--output-format stream-json`}),` для потокового NDJSON-вывода).`]}),`
`,c.jsxs(t.li,{children:[`Регистрируется в `,c.jsx(t.code,{children:`AiProviders`}),` (например, `,c.jsx(t.code,{children:`AiProviders.add('gemini-cli', aiProviderGeminiCli)`}),`) для работы с `,c.jsx(t.code,{children:`AiSingle`}),` / `,c.jsx(t.code,{children:`AiChat`}),` или вызывается напрямую с `,c.jsx(t.code,{children:`generateText()`}),` / `,c.jsx(t.code,{children:`streamText()`}),` без установки дополнительных SDK-пакетов и без API-ключа.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Опциональные параметры конфигурации клиента:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiCallOptions`}),` — Дополнительные параметры генерации:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — Опции конкретного провайдера, содержащие секцию конфигурации `,c.jsx(t.code,{children:`geminiCli`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`command?: string`}),` — Имя или путь к исполняемому файлу CLI (по умолчанию `,c.jsx(t.code,{children:`'gemini'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cwd?: string`}),` — Рабочая директория для запуска процесса CLI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`args?: string[]`}),` — Дополнительные аргументы CLI, передаваемые в `,c.jsx(t.code,{children:`gemini`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`env?: Record<string, string>`}),` — Пользовательские переменные окружения, объединяемые с `,c.jsx(t.code,{children:`process.env`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeoutMs?: number`}),` — Таймаут выполнения в миллисекундах (положительное конечное число).`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Промис с инициализированной фабрикой провайдера Google Gemini CLI.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderGeminiCli } from '@dxtmisha/ai'

// Прямая инициализация фабрики провайдера
const factory = await aiProviderGeminiCli({
  options: {
    providerOptions: {
      geminiCli: {
        cwd: '/path/to/workspace',
        args: ['--sandbox'],
        timeoutMs: 60_000
      }
    }
  }
})

const model = factory('gemini-2.5-pro')

// Регистрация в AiProviders и использование с клиентом Ai
AiProviders.add('gemini-cli', aiProviderGeminiCli)

const ai = new AiSingle({
  provider: 'gemini-cli',
  model: 'gemini-2.5-flash',
  options: {
    providerOptions: {
      geminiCli: {
        cwd: process.cwd(),
        timeoutMs: 60_000
      }
    }
  }
})

const reply = await ai.generate('Опиши архитектуру репозитория.', false)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};