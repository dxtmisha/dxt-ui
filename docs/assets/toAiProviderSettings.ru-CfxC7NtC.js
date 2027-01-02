import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Functions/toAiProviderSettings - Извлечение настроек SDK провайдера`}),`
`,c.jsx(t.h1,{id:`toaiprovidersettings`,children:c.jsx(t.code,{children:`toAiProviderSettings`})}),`
`,c.jsxs(t.p,{children:[`Извлекает стандартные настройки инициализации SDK провайдера `,c.jsx(t.strong,{children:`Vercel AI SDK`}),` (`,c.jsx(t.code,{children:`apiKey`}),`, `,c.jsx(t.code,{children:`baseURL`}),`, `,c.jsx(t.code,{children:`headers`}),`) из объекта `,c.jsx(t.code,{children:`AiConfigOptions`}),`.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Преобразует `,c.jsx(t.code,{children:`options.key`}),` в `,c.jsx(t.code,{children:`apiKey`}),` и `,c.jsx(t.code,{children:`options.baseURL`}),` в `,c.jsx(t.code,{children:`baseURL`}),` только для непустых строк (пустые и `,c.jsx(t.code,{children:`undefined`}),` значения опускаются, чтобы SDK провайдеров могли использовать переменные окружения по умолчанию).`]}),`
`,c.jsxs(t.li,{children:[`Выполняет поверхностное копирование `,c.jsx(t.code,{children:`options.headers`}),` (`,c.jsx(t.code,{children:`{ ...options.headers }`}),`), защищая исходный объект заголовков от случайных мутаций.`]}),`
`,c.jsxs(t.li,{children:[`Возвращает пустой объект `,c.jsx(t.code,{children:`{}`}),`, если `,c.jsx(t.code,{children:`options`}),` не передан или не содержит соответствующих полей.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Опциональные параметры конфигурации клиента:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string`}),` — API-ключ провайдера (преобразуется в `,c.jsx(t.code,{children:`apiKey`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseURL?: string`}),` — Пользовательский базовый URL API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Пользовательские HTTP-заголовки запросов.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`AiProviderSettings`}),` — Нормализованный объект настроек SDK провайдера:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiKey?: string`}),` — Извлечённый API-ключ (присутствует только если `,c.jsx(t.code,{children:`options.key`}),` не пустой).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseURL?: string`}),` — Извлечённый базовый URL (присутствует только если `,c.jsx(t.code,{children:`options.baseURL`}),` не пустой).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Поверхностная копия HTTP-заголовков (присутствует только если `,c.jsx(t.code,{children:`options.headers`}),` задан).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toAiProviderSettings } from '@dxtmisha/ai'

const settings = toAiProviderSettings({
  key: 'sk-example',
  baseURL: 'https://api.example.com/v1',
  headers: { 'X-App': 'dxt-ui' }
})

// {
//   apiKey: 'sk-example',
//   baseURL: 'https://api.example.com/v1',
//   headers: { 'X-App': 'dxt-ui' }
// }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};