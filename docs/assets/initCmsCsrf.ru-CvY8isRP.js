import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-nitro/Functions/initCmsCsrf - Условный хук CSRF-защиты Nitro`}),`
`,c.jsx(n.h1,{id:`initcmscsrf`,children:c.jsx(n.code,{children:`initCmsCsrf`})}),`
`,c.jsxs(n.p,{children:[`Условно регистрирует хук жизненного цикла `,c.jsx(n.code,{children:`request`}),` в Nitro для проверки CSRF через `,c.jsx(n.code,{children:`CmsNitroCsrf.verify()`}),` на входящих изменяющих HTTP-запросах и возвращает оставшиеся `,c.jsx(n.code,{children:`CmsInitOptions`}),` без поля `,c.jsx(n.code,{children:`csrf`}),`.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Условное включение`}),`: Регистрирует хук только если `,c.jsx(n.code,{children:`options.csrf`}),` равен `,c.jsx(n.code,{children:`true`}),` (правила по умолчанию) или является объектом `,c.jsx(n.code,{children:`CmsNitroCsrfOptions`}),`; при отсутствии или `,c.jsx(n.code,{children:`false`}),` ничего не делает.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Подписка на жизненный цикл`}),`: Безопасно подписывается на `,c.jsx(n.code,{children:`nitro.hooks?.hook('request', ...)`}),` с помощью optional chaining.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Проверка запросов`}),`: Вызывает `,c.jsx(n.code,{children:`CmsNitroCsrf.verify(event, csrfOptions)`}),` до выполнения обработчиков маршрутов (по умолчанию проверяет пути `,c.jsx(n.code,{children:`/api`}),` через `,c.jsx(n.code,{children:`includePaths: ['/api']`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nitro: N`}),` (`,c.jsx(n.code,{children:`Pick<NitroApp, 'hooks'>`}),`) — экземпляр приложения Nitro.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsNitroOptions`}),` — необязательная конфигурация плагина с полем `,c.jsx(n.code,{children:`csrf`}),` (`,c.jsx(n.code,{children:`true`}),` для настроек по умолчанию или объект `,c.jsx(n.code,{children:`CmsNitroCsrfOptions`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsInitOptions`}),` — оставшиеся параметры инициализации CMS без поля `,c.jsx(n.code,{children:`csrf`}),`.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { definePlugin } from 'nitro'
import { initCmsCsrf } from '@dxtmisha/cms-nitro'

export default definePlugin((nitroApp) => {
  initCmsCsrf(nitroApp, {
    csrf: {
      allowedOrigins: ['https://admin.example.com'],
      excludePaths: ['/api/webhooks']
    }
  })
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};