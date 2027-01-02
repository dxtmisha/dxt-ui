import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-nitro/Functions/createCmsHandler - Ленивый catch-all обработчик CMS для Nitro`}),`
`,c.jsx(t.h1,{id:`createcmshandler`,children:c.jsx(t.code,{children:`createCmsHandler`})}),`
`,c.jsxs(t.p,{children:[`Создаёт ленивый catch-all обработчик событий Nitro, который при первом входящем запросе инициализирует `,c.jsx(t.code,{children:`CmsNitroRouter`}),` на основе `,c.jsx(t.code,{children:`useRuntimeConfig().cms`}),` и кэширует обработчик роутера внутри своего замыкания.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ленивая инициализация`}),`: откладывает чтение `,c.jsx(t.code,{children:`useRuntimeConfig()`}),` и создание `,c.jsx(t.code,{children:`CmsNitroRouter`}),` до первого HTTP-запроса, гарантируя готовность runtime-конфигурации Nitro.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кэширование в замыкании`}),`: хранит `,c.jsx(t.code,{children:`cachedBasePath`}),` и `,c.jsx(t.code,{children:`cachedHandler`}),` локально внутри экземпляра обработчика (без глобального состояния модуля) и автоматически пересобирает роутер при изменении `,c.jsx(t.code,{children:`runtimeConfig.cms?.basePath`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Делегирование запросов`}),`: передаёт каждое входящее `,c.jsx(t.code,{children:`H3Event`}),` в `,c.jsx(t.code,{children:`router.handler(event)`}),`, возвращая ответ API CMS (`,c.jsx(t.code,{children:`CmsApiResponse`}),`) или `,c.jsx(t.code,{children:`404`}),` для неизвестных маршрутов/методов.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`EventHandlerWithFetch<EventHandlerRequest, unknown>`}),` — обработчик событий Nitro / H3, готовый к экспорту из catch-all маршрута или точки входа (`,c.jsx(t.code,{children:`src/handler.ts`}),`).`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { createCmsHandler } from '@dxtmisha/cms-nitro'

// Экспорт в качестве catch-all обработчика маршрутов Nitro
export default /* #__PURE__ */ createCmsHandler()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};