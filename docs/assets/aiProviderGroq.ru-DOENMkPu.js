import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Functions/aiProviderGroq - Фабрика провайдера Groq`}),`
`,c.jsx(n.h1,{id:`aiprovidergroq`,children:c.jsx(n.code,{children:`aiProviderGroq`})}),`
`,c.jsxs(n.p,{children:[`Ленивая функция-обёртка провайдера `,c.jsx(n.strong,{children:`Groq`}),` через Chat Completions API из `,c.jsx(n.code,{children:`@ai-sdk/openai`}),`. Динамически импортирует `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` во время выполнения, инициализирует `,c.jsx(n.code,{children:`createOpenAI`}),` с настройками из `,c.jsx(n.code,{children:`toAiProviderSettings`}),` (по умолчанию `,c.jsx(n.code,{children:`baseURL`}),` равен `,c.jsx(n.code,{children:`https://api.groq.com/openai/v1`}),`, а `,c.jsx(n.code,{children:`name`}),` — `,c.jsx(n.code,{children:`'groq'`}),`) и возвращает фабрику `,c.jsx(n.code,{children:`LanguageModel`}),`, делегирующую вызовы в `,c.jsx(n.code,{children:`.chat(modelId)`}),`.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Лениво загружает `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` с помощью динамического `,c.jsx(n.code,{children:`import()`}),`, оставляя пакет опциональной peer-зависимостью до момента фактического вызова.`]}),`
`,c.jsxs(n.li,{children:[`Извлекает `,c.jsx(n.code,{children:`apiKey`}),`, `,c.jsx(n.code,{children:`baseURL`}),` и `,c.jsx(n.code,{children:`headers`}),` из `,c.jsx(n.code,{children:`options`}),` с помощью `,c.jsx(n.code,{children:`toAiProviderSettings(options)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Задаёт имя провайдера `,c.jsx(n.code,{children:`name: 'groq'`}),` и подставляет `,c.jsx(n.code,{children:`baseURL`}),` по умолчанию `,c.jsx(n.code,{children:`https://api.groq.com/openai/v1`}),`, если параметр не передан или пуст.`]}),`
`,c.jsxs(n.li,{children:[`Использует явно переданный `,c.jsx(n.code,{children:`options.key`}),`; при его отсутствии лениво и SSR-безопасно читает `,c.jsx(n.code,{children:`process.env.GROQ_API_KEY`}),` (с очисткой пробелов) и выбрасывает явную ошибку при отсутствии ключа — никогда не откатываясь к `,c.jsx(n.code,{children:`OPENAI_API_KEY`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Возвращает фабрику `,c.jsx(n.code,{children:`AiProviderFactory`}),`, создающую модели через `,c.jsx(n.code,{children:`provider.chat(modelId)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Если `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` не удаётся загрузить, регистрирует сбой через `,c.jsx(n.code,{children:`ErrorCenter`}),` и выбрасывает `,c.jsx(n.code,{children:`ErrorCenterError`}),` (`,c.jsx(n.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(n.code,{children:`code: 'sdkUnavailable'`}),`) с подсказкой по установке, сохраняя исходную ошибку в `,c.jsx(n.code,{children:`cause`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions`}),` — Опциональные параметры конфигурации клиента:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string`}),` — API-ключ Groq (если не указан, лениво извлекается из `,c.jsx(n.code,{children:`GROQ_API_KEY`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — Опциональный пользовательский базовый URL Groq-совместимого API (по умолчанию `,c.jsx(n.code,{children:`https://api.groq.com/openai/v1`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Опциональные пользовательские HTTP-заголовки.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — Промис с инициализированной фабрикой провайдера Groq.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { aiProviderGroq } from '@dxtmisha/ai'

const factory = await aiProviderGroq({
  key: process.env.GROQ_API_KEY
})

const model = factory('llama-3.3-70b-versatile')
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};