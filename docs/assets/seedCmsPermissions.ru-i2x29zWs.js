import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/seedCmsPermissions - Инициализация прав доступа`}),`
`,c.jsx(t.h1,{id:`seedcmspermissions`,children:c.jsx(t.code,{children:`seedCmsPermissions`})}),`
`,c.jsxs(t.p,{children:[`Идемпотентно добавляет стандартные права доступа CMS (`,c.jsx(t.code,{children:`CMS_DEFAULT_PERMISSIONS`}),`) в таблицу `,c.jsx(t.code,{children:`permissions`}),` через `,c.jsx(t.code,{children:`seedCmsByCode`}),` и возвращает сохранённые записи.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`database: CmsDbExecutor`}),` — типизированный экземпляр базы данных Drizzle или активная транзакция.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`customPermissions?: readonly CmsNewPermission[]`}),` — Свои записи, дополняющие или переопределяющие значения по умолчанию.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsPermission[]>`}),` — список сохранённых записей прав доступа.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { seedCmsPermissions } from '@dxtmisha/cms-api'

const permissionRows = await seedCmsPermissions(db)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};