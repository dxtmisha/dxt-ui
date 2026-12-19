import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-nitro/Functions/initPluginCms - Инициализация плагина CMS Nitro`}),`
`,c.jsx(n.h1,{id:`initplugincms`,children:c.jsx(n.code,{children:`initPluginCms`})}),`
`,c.jsx(n.p,{children:`Инициализирует плагин CMS для Nitro: при необходимости регистрирует CSRF-защиту запросов и выполняет сидинг базы данных при запуске сервера.`}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Опциональная CSRF-защита`}),`: Передаёт `,c.jsx(n.code,{children:`options`}),` в `,c.jsx(n.code,{children:`const initOptions = initCmsCsrf(nitro, options)`}),`, регистрируя хук `,c.jsx(n.code,{children:`request`}),` с вызовом `,c.jsx(n.code,{children:`CmsNitroCsrf.verify(...)`}),`, если `,c.jsx(n.code,{children:`options.csrf`}),` равен `,c.jsx(n.code,{children:`true`}),` или объекту `,c.jsx(n.code,{children:`CmsNitroCsrfOptions`}),` (по умолчанию для путей `,c.jsx(n.code,{children:`/api`}),`), и возвращая `,c.jsx(n.code,{children:`CmsInitOptions`}),` без `,c.jsx(n.code,{children:`csrf`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инициализация и сидинг CMS`}),`: Вызывает `,c.jsx(n.code,{children:`await initCmsNitro(initOptions)`}),` для нормализации `,c.jsx(n.code,{children:`connectionString`}),` и запуска `,c.jsx(n.code,{children:`initCms`}),` из `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` (описания ошибок, провайдеры и сидинг БД).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обработка ошибок`}),`: Перехватывает сбои инициализации, фиксирует детали через `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'cms'`}),`, `,c.jsx(n.code,{children:`code: 'initPlugin'`}),`) и пробрасывает ошибку дальше, чтобы сбой старта был явным.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nitro: N`}),` (`,c.jsx(n.code,{children:`Pick<NitroApp, 'hooks'>`}),`) — экземпляр приложения Nitro.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsNitroOptions`}),` — необязательная конфигурация плагина (поля `,c.jsx(n.code,{children:`CmsInitOptions`}),` и `,c.jsx(n.code,{children:`csrf`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsNitroInitResult>`}),` — списки добавленных или обновлённых прав доступа и ролей.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { definePlugin } from 'nitro'
import { initPluginCms } from '@dxtmisha/cms-nitro'

export default definePlugin(async (nitroApp) => {
  await initPluginCms(nitroApp, {
    connectionString: process.env.DATABASE_URL,
    csrf: {
      allowedOrigins: ['https://admin.example.com']
    }
  })
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};