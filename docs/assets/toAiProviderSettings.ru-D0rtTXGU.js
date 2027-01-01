import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Functions/toAiProviderSettings - Извлечение настроек SDK провайдера`}),`
`,c.jsx(n.h1,{id:`toaiprovidersettings`,children:c.jsx(n.code,{children:`toAiProviderSettings`})}),`
`,c.jsxs(n.p,{children:[`Извлекает стандартные настройки инициализации SDK провайдера `,c.jsx(n.strong,{children:`Vercel AI SDK`}),` (`,c.jsx(n.code,{children:`apiKey`}),`, `,c.jsx(n.code,{children:`baseURL`}),`, `,c.jsx(n.code,{children:`headers`}),`) из объекта `,c.jsx(n.code,{children:`AiConfigOptions`}),`.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Преобразует `,c.jsx(n.code,{children:`options.key`}),` в `,c.jsx(n.code,{children:`apiKey`}),` и `,c.jsx(n.code,{children:`options.baseURL`}),` в `,c.jsx(n.code,{children:`baseURL`}),` только для непустых строк (пустые и `,c.jsx(n.code,{children:`undefined`}),` значения опускаются, чтобы SDK провайдеров могли использовать переменные окружения по умолчанию).`]}),`
`,c.jsxs(n.li,{children:[`Выполняет поверхностное копирование `,c.jsx(n.code,{children:`options.headers`}),` (`,c.jsx(n.code,{children:`{ ...options.headers }`}),`), защищая исходный объект заголовков от случайных мутаций.`]}),`
`,c.jsxs(n.li,{children:[`Возвращает пустой объект `,c.jsx(n.code,{children:`{}`}),`, если `,c.jsx(n.code,{children:`options`}),` не передан или не содержит соответствующих полей.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions`}),` — Опциональные параметры конфигурации клиента:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string`}),` — API-ключ провайдера (преобразуется в `,c.jsx(n.code,{children:`apiKey`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — Пользовательский базовый URL API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Пользовательские HTTP-заголовки запросов.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`AiProviderSettings`}),` — Нормализованный объект настроек SDK провайдера:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiKey?: string`}),` — Извлечённый API-ключ (присутствует только если `,c.jsx(n.code,{children:`options.key`}),` не пустой).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — Извлечённый базовый URL (присутствует только если `,c.jsx(n.code,{children:`options.baseURL`}),` не пустой).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Поверхностная копия HTTP-заголовков (присутствует только если `,c.jsx(n.code,{children:`options.headers`}),` задан).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toAiProviderSettings } from '@dxtmisha/ai'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};