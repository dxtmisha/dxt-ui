import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-nitro/Functions/initCmsNitro - Инициализация ядра CMS для Nitro`}),`
`,c.jsx(n.h1,{id:`initcmsnitro`,children:c.jsx(n.code,{children:`initCmsNitro`})}),`
`,c.jsxs(n.p,{children:[`Нормализует параметры плагина CMS для Nitro и передаёт инициализацию инфраструктуры и сидинг базы данных в `,c.jsx(n.code,{children:`initCmsApi`}),` из `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация опций`}),`: Передаёт нормализацию `,c.jsx(n.code,{children:`connectionString`}),` в `,c.jsx(n.code,{children:`resolveCmsConnection(connectionString)`}),`, отбрасывая пустые/пробельные строки, чтобы не перезаписывать настройки подключения по умолчанию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инициализация ядра`}),`: Вызывает `,c.jsx(n.code,{children:`await initCmsApi(...)`}),` для регистрации описаний ошибок CMS, настройки провайдеров (`,c.jsx(n.code,{children:`password`}),`, `,c.jsx(n.code,{children:`file`}),`, `,c.jsx(n.code,{children:`storage`}),`, `,c.jsx(n.code,{children:`auth`}),`, `,c.jsx(n.code,{children:`database`}),`) и идемпотентного заполнения стандартных записей БД.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsApiInitOptions`}),` — необязательная конфигурация инициализации CMS.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsNitroInitResult>`}),` — списки созданных или существующих источников создания, прав доступа, ролей и запись администратора.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { initCmsNitro } from '@dxtmisha/cms-nitro'

const result = await initCmsNitro({
  connectionString: process.env.DATABASE_URL,
  auth: {
    cookieOptions: { secure: false }
  }
})
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};