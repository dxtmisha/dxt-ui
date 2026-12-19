import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-nitro/Functions/createCmsHandler - Ленивый catch-all обработчик CMS для Nitro`}),`
`,c.jsx(n.h1,{id:`createcmshandler`,children:c.jsx(n.code,{children:`createCmsHandler`})}),`
`,c.jsxs(n.p,{children:[`Создаёт ленивый catch-all обработчик событий Nitro, который при первом входящем запросе инициализирует `,c.jsx(n.code,{children:`CmsNitroRouter`}),` на основе `,c.jsx(n.code,{children:`useRuntimeConfig().cms`}),` и кэширует обработчик роутера внутри своего замыкания.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ленивая инициализация`}),`: откладывает чтение `,c.jsx(n.code,{children:`useRuntimeConfig()`}),` и создание `,c.jsx(n.code,{children:`CmsNitroRouter`}),` до первого HTTP-запроса, гарантируя готовность runtime-конфигурации Nitro.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэширование в замыкании`}),`: хранит `,c.jsx(n.code,{children:`cachedBasePath`}),` и `,c.jsx(n.code,{children:`cachedHandler`}),` локально внутри экземпляра обработчика (без глобального состояния модуля) и автоматически пересобирает роутер при изменении `,c.jsx(n.code,{children:`runtimeConfig.cms?.basePath`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Делегирование запросов`}),`: передаёт каждое входящее `,c.jsx(n.code,{children:`H3Event`}),` в `,c.jsx(n.code,{children:`router.handler(event)`}),`, возвращая ответ API CMS (`,c.jsx(n.code,{children:`CmsApiResponse`}),`) или `,c.jsx(n.code,{children:`404`}),` для неизвестных маршрутов/методов.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`EventHandlerWithFetch<EventHandlerRequest, unknown>`}),` — обработчик событий Nitro / H3, готовый к экспорту из catch-all маршрута или точки входа (`,c.jsx(n.code,{children:`src/handler.ts`}),`).`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { createCmsHandler } from '@dxtmisha/cms-nitro'

// Экспорт в качестве catch-all обработчика маршрутов Nitro
export default /* #__PURE__ */ createCmsHandler()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};