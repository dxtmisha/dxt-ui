import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Functions/aiProviderXai - Фабрика провайдера xAI (Grok)`}),`
`,c.jsx(n.h1,{id:`aiproviderxai`,children:c.jsx(n.code,{children:`aiProviderXai`})}),`
`,c.jsxs(n.p,{children:[`Ленивая функция-обёртка провайдера `,c.jsx(n.strong,{children:`xAI (Grok)`}),` через `,c.jsx(n.code,{children:`@ai-sdk/xai`}),`. Динамически импортирует `,c.jsx(n.code,{children:`@ai-sdk/xai`}),` во время выполнения и инициализирует `,c.jsx(n.code,{children:`createXai`}),` с настройками, извлечёнными через `,c.jsx(n.code,{children:`toAiProviderSettings`}),`.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Лениво загружает `,c.jsx(n.code,{children:`@ai-sdk/xai`}),` с помощью динамического `,c.jsx(n.code,{children:`import()`}),`, оставляя пакет опциональной peer-зависимостью до момента фактического вызова.`]}),`
`,c.jsxs(n.li,{children:[`Извлекает `,c.jsx(n.code,{children:`apiKey`}),`, `,c.jsx(n.code,{children:`baseURL`}),` и поверхностно клонированные `,c.jsx(n.code,{children:`headers`}),` из `,c.jsx(n.code,{children:`options`}),` с помощью `,c.jsx(n.code,{children:`toAiProviderSettings(options)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Инициализирует и возвращает фабрику `,c.jsx(n.code,{children:`AiProviderFactory`}),`, созданную вызовом `,c.jsx(n.code,{children:`createXai(...)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Если `,c.jsx(n.code,{children:`@ai-sdk/xai`}),` не удаётся загрузить, регистрирует сбой через `,c.jsx(n.code,{children:`ErrorCenter`}),` и выбрасывает `,c.jsx(n.code,{children:`ErrorCenterError`}),` (`,c.jsx(n.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(n.code,{children:`code: 'sdkUnavailable'`}),`) с подсказкой по установке, сохраняя исходную ошибку в `,c.jsx(n.code,{children:`cause`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions`}),` — Опциональные параметры конфигурации клиента:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string`}),` — API-ключ xAI (если не указан, используется `,c.jsx(n.code,{children:`XAI_API_KEY`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — Опциональный пользовательский базовый URL API xAI (по умолчанию `,c.jsx(n.code,{children:`'https://api.x.ai/v1'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Опциональные пользовательские HTTP-заголовки.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — Промис с инициализированной фабрикой провайдера xAI.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { aiProviderXai } from '@dxtmisha/ai'

const factory = await aiProviderXai({
  key: process.env.XAI_API_KEY,
  baseURL: 'https://api.x.ai/v1'
})

const model = factory('grok-3')
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};