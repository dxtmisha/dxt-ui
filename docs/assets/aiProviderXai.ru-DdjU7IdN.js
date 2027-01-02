import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Functions/aiProviderXai - Фабрика провайдера xAI (Grok)`}),`
`,c.jsx(t.h1,{id:`aiproviderxai`,children:c.jsx(t.code,{children:`aiProviderXai`})}),`
`,c.jsxs(t.p,{children:[`Ленивая функция-обёртка провайдера `,c.jsx(t.strong,{children:`xAI (Grok)`}),` через `,c.jsx(t.code,{children:`@ai-sdk/xai`}),`. Динамически импортирует `,c.jsx(t.code,{children:`@ai-sdk/xai`}),` во время выполнения и инициализирует `,c.jsx(t.code,{children:`createXai`}),` с настройками, извлечёнными через `,c.jsx(t.code,{children:`toAiProviderSettings`}),`.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Лениво загружает `,c.jsx(t.code,{children:`@ai-sdk/xai`}),` с помощью динамического `,c.jsx(t.code,{children:`import()`}),`, оставляя пакет опциональной peer-зависимостью до момента фактического вызова.`]}),`
`,c.jsxs(t.li,{children:[`Извлекает `,c.jsx(t.code,{children:`apiKey`}),`, `,c.jsx(t.code,{children:`baseURL`}),` и поверхностно клонированные `,c.jsx(t.code,{children:`headers`}),` из `,c.jsx(t.code,{children:`options`}),` с помощью `,c.jsx(t.code,{children:`toAiProviderSettings(options)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Инициализирует и возвращает фабрику `,c.jsx(t.code,{children:`AiProviderFactory`}),`, созданную вызовом `,c.jsx(t.code,{children:`createXai(...)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Если `,c.jsx(t.code,{children:`@ai-sdk/xai`}),` не удаётся загрузить, регистрирует сбой через `,c.jsx(t.code,{children:`ErrorCenter`}),` и выбрасывает `,c.jsx(t.code,{children:`ErrorCenterError`}),` (`,c.jsx(t.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(t.code,{children:`code: 'sdkUnavailable'`}),`) с подсказкой по установке, сохраняя исходную ошибку в `,c.jsx(t.code,{children:`cause`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Опциональные параметры конфигурации клиента:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string`}),` — API-ключ xAI (если не указан, используется `,c.jsx(t.code,{children:`XAI_API_KEY`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseURL?: string`}),` — Опциональный пользовательский базовый URL API xAI (по умолчанию `,c.jsx(t.code,{children:`'https://api.x.ai/v1'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Опциональные пользовательские HTTP-заголовки.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Промис с инициализированной фабрикой провайдера xAI.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { aiProviderXai } from '@dxtmisha/ai'

const factory = await aiProviderXai({
  key: process.env.XAI_API_KEY,
  baseURL: 'https://api.x.ai/v1'
})

const model = factory('grok-3')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};