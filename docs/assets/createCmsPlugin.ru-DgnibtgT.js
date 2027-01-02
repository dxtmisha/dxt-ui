import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-nitro/Functions/createCmsPlugin - Автоматический runtime-плагин CMS для Nitro`}),`
`,c.jsx(t.h1,{id:`createcmsplugin`,children:c.jsx(t.code,{children:`createCmsPlugin`})}),`
`,c.jsxs(t.p,{children:[`Создаёт runtime-плагин Nitro через `,c.jsx(t.code,{children:`definePlugin(...)`}),`, который при старте сервера инициализирует базу данных CMS, выполняет сидинг базовых записей и опционально включает CSRF-защиту на основе `,c.jsx(t.code,{children:`useRuntimeConfig().cms`}),` и `,c.jsx(t.code,{children:`process.env.DATABASE_URL`}),`.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Чтение runtime-конфигурации`}),`: Безопасно проверяет `,c.jsx(t.code,{children:`useRuntimeConfig().cms`}),` через `,c.jsx(t.code,{children:`isObjectNotArray(...)`}),` внутри колбэка плагина, когда runtimeConfig Nitro уже загружен.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Резервная строка подключения`}),`: Использует `,c.jsx(t.code,{children:`runtimeConfig.cms.connectionString`}),`, если это непустая строка после `,c.jsx(t.code,{children:`trim()`}),`; иначе автоматически подставляет `,c.jsx(t.code,{children:`process.env.DATABASE_URL`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Делегирование инициализации`}),`: Вызывает `,c.jsx(t.code,{children:`await initPluginCmsNitro(nitroApp, { connectionString, csrf })`}),` для регистрации CSRF-хука (если включён) и сидинга БД при старте сервера.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`NitroAppPlugin`}),` — runtime-плагин Nitro, совместимый с `,c.jsx(t.code,{children:`server/plugins/*.ts`}),` и массивом `,c.jsx(t.code,{children:`nitro.plugins`}),` (`,c.jsx(t.code,{children:`@dxtmisha/cms-nitro/plugin`}),`).`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { createCmsPlugin } from '@dxtmisha/cms-nitro'

// Экспорт как серверного плагина Nitro
export default /* #__PURE__ */ createCmsPlugin()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};