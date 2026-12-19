import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-nitro/Functions/createCmsPlugin - Автоматический runtime-плагин CMS для Nitro`}),`
`,c.jsx(n.h1,{id:`createcmsplugin`,children:c.jsx(n.code,{children:`createCmsPlugin`})}),`
`,c.jsxs(n.p,{children:[`Создаёт runtime-плагин Nitro через `,c.jsx(n.code,{children:`definePlugin(...)`}),`, который при старте сервера инициализирует базу данных CMS, выполняет сидинг базовых записей и опционально включает CSRF-защиту на основе `,c.jsx(n.code,{children:`useRuntimeConfig().cms`}),` и `,c.jsx(n.code,{children:`process.env.DATABASE_URL`}),`.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Чтение runtime-конфигурации`}),`: Безопасно проверяет `,c.jsx(n.code,{children:`useRuntimeConfig().cms`}),` через `,c.jsx(n.code,{children:`isObjectNotArray(...)`}),` внутри колбэка плагина, когда runtimeConfig Nitro уже загружен.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Резервная строка подключения`}),`: Использует `,c.jsx(n.code,{children:`runtimeConfig.cms.connectionString`}),`, если это непустая строка после `,c.jsx(n.code,{children:`trim()`}),`; иначе автоматически подставляет `,c.jsx(n.code,{children:`process.env.DATABASE_URL`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Делегирование инициализации`}),`: Вызывает `,c.jsx(n.code,{children:`await initPluginCms(nitroApp, { connectionString, csrf })`}),` для регистрации CSRF-хука (если включён) и сидинга БД при старте сервера.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`NitroAppPlugin`}),` — runtime-плагин Nitro, совместимый с `,c.jsx(n.code,{children:`server/plugins/*.ts`}),` и массивом `,c.jsx(n.code,{children:`nitro.plugins`}),` (`,c.jsx(n.code,{children:`@dxtmisha/cms-nitro/plugin`}),`).`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { createCmsPlugin } from '@dxtmisha/cms-nitro'

// Экспорт как серверного плагина Nitro
export default /* #__PURE__ */ createCmsPlugin()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};