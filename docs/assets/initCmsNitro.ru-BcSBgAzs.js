import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-nitro/Functions/initCmsNitro - Инициализация ядра CMS для Nitro`}),`
`,c.jsx(t.h1,{id:`initcmsnitro`,children:c.jsx(t.code,{children:`initCmsNitro`})}),`
`,c.jsxs(t.p,{children:[`Нормализует параметры плагина CMS для Nitro и передаёт инициализацию инфраструктуры и сидинг базы данных в `,c.jsx(t.code,{children:`initCmsApi`}),` из `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализация опций`}),`: Передаёт нормализацию `,c.jsx(t.code,{children:`connectionString`}),` в `,c.jsx(t.code,{children:`resolveCmsConnection(connectionString)`}),`, отбрасывая пустые/пробельные строки, чтобы не перезаписывать настройки подключения по умолчанию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инициализация ядра`}),`: Вызывает `,c.jsx(t.code,{children:`await initCmsApi(...)`}),` для регистрации описаний ошибок CMS, настройки провайдеров (`,c.jsx(t.code,{children:`password`}),`, `,c.jsx(t.code,{children:`file`}),`, `,c.jsx(t.code,{children:`storage`}),`, `,c.jsx(t.code,{children:`auth`}),`, `,c.jsx(t.code,{children:`database`}),`) и идемпотентного заполнения стандартных записей БД.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsApiInitOptions`}),` — необязательная конфигурация инициализации CMS.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsNitroInitResult>`}),` — списки созданных или существующих источников создания, прав доступа, ролей и запись администратора.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { initCmsNitro } from '@dxtmisha/cms-nitro'

const result = await initCmsNitro({
  connectionString: process.env.DATABASE_URL,
  auth: {
    cookieOptions: { secure: false }
  }
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};