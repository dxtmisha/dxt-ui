import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-nitro/Functions/initPluginCmsNitro - Инициализация плагина CMS Nitro`}),`
`,c.jsx(t.h1,{id:`initplugincmsnitro`,children:c.jsx(t.code,{children:`initPluginCmsNitro`})}),`
`,c.jsx(t.p,{children:`Инициализирует плагин CMS для Nitro: при необходимости регистрирует CSRF-защиту запросов и выполняет сидинг базы данных при запуске сервера.`}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Опциональная CSRF-защита`}),`: Передаёт `,c.jsx(t.code,{children:`options`}),` в `,c.jsx(t.code,{children:`const initOptions = initCmsCsrf(nitro, options)`}),`, регистрируя хук `,c.jsx(t.code,{children:`request`}),` с вызовом `,c.jsx(t.code,{children:`CmsNitroCsrf.verify(...)`}),`, если `,c.jsx(t.code,{children:`options.csrf`}),` равен `,c.jsx(t.code,{children:`true`}),` или объекту `,c.jsx(t.code,{children:`CmsNitroCsrfOptions`}),` (по умолчанию для путей `,c.jsx(t.code,{children:`/api`}),`), и возвращая `,c.jsx(t.code,{children:`CmsApiInitOptions`}),` без `,c.jsx(t.code,{children:`csrf`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инициализация и сидинг CMS`}),`: Вызывает `,c.jsx(t.code,{children:`await initCmsNitro(initOptions)`}),` для нормализации `,c.jsx(t.code,{children:`connectionString`}),` и запуска `,c.jsx(t.code,{children:`initCmsApi`}),` из `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` (описания ошибок, провайдеры и сидинг БД).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обработка ошибок`}),`: Перехватывает сбои инициализации, фиксирует детали через `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'cms'`}),`, `,c.jsx(t.code,{children:`code: 'initPlugin'`}),`) и пробрасывает ошибку дальше, чтобы сбой старта был явным.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nitro: N`}),` (`,c.jsx(t.code,{children:`Pick<NitroApp, 'hooks'>`}),`) — экземпляр приложения Nitro.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsNitroOptions`}),` — необязательная конфигурация плагина (поля `,c.jsx(t.code,{children:`CmsApiInitOptions`}),` и `,c.jsx(t.code,{children:`csrf`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsNitroInitResult>`}),` — списки добавленных или обновлённых прав доступа и ролей.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { definePlugin } from 'nitro'
import { initPluginCmsNitro } from '@dxtmisha/cms-nitro'

export default definePlugin(async (nitroApp) => {
  await initPluginCmsNitro(nitroApp, {
    connectionString: process.env.DATABASE_URL,
    csrf: {
      allowedOrigins: ['https://admin.example.com']
    }
  })
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};