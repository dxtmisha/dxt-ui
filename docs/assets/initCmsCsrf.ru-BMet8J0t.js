import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-nitro/Functions/initCmsCsrf - Условный хук CSRF-защиты Nitro`}),`
`,c.jsx(t.h1,{id:`initcmscsrf`,children:c.jsx(t.code,{children:`initCmsCsrf`})}),`
`,c.jsxs(t.p,{children:[`Условно регистрирует хук жизненного цикла `,c.jsx(t.code,{children:`request`}),` в Nitro для проверки CSRF через `,c.jsx(t.code,{children:`CmsNitroCsrf.verify()`}),` на входящих изменяющих HTTP-запросах и возвращает оставшиеся `,c.jsx(t.code,{children:`CmsApiInitOptions`}),` без поля `,c.jsx(t.code,{children:`csrf`}),`.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Условное включение`}),`: Регистрирует хук только если `,c.jsx(t.code,{children:`options.csrf`}),` равен `,c.jsx(t.code,{children:`true`}),` (правила по умолчанию) или является объектом `,c.jsx(t.code,{children:`CmsNitroCsrfOptions`}),`; при отсутствии или `,c.jsx(t.code,{children:`false`}),` ничего не делает.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Подписка на жизненный цикл`}),`: Безопасно подписывается на `,c.jsx(t.code,{children:`nitro.hooks?.hook('request', ...)`}),` с помощью optional chaining.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Проверка запросов`}),`: Вызывает `,c.jsx(t.code,{children:`CmsNitroCsrf.verify(event, csrfOptions)`}),` до выполнения обработчиков маршрутов (по умолчанию проверяет пути `,c.jsx(t.code,{children:`/api`}),` через `,c.jsx(t.code,{children:`includePaths: ['/api']`}),`).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nitro: N`}),` (`,c.jsx(t.code,{children:`Pick<NitroApp, 'hooks'>`}),`) — экземпляр приложения Nitro.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsNitroOptions`}),` — необязательная конфигурация плагина с полем `,c.jsx(t.code,{children:`csrf`}),` (`,c.jsx(t.code,{children:`true`}),` для настроек по умолчанию или объект `,c.jsx(t.code,{children:`CmsNitroCsrfOptions`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsApiInitOptions`}),` — оставшиеся параметры инициализации CMS без поля `,c.jsx(t.code,{children:`csrf`}),`.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { definePlugin } from 'nitro'
import { initCmsCsrf } from '@dxtmisha/cms-nitro'

export default definePlugin((nitroApp) => {
  initCmsCsrf(nitroApp, {
    csrf: {
      allowedOrigins: ['https://admin.example.com'],
      excludePaths: ['/api/webhooks']
    }
  })
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};