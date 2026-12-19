import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Functions/seedCmsCreatedOrigins - Инициализация источников создания`}),`
`,c.jsx(n.h1,{id:`seedcmscreatedorigins`,children:c.jsx(n.code,{children:`seedCmsCreatedOrigins`})}),`
`,c.jsxs(n.p,{children:[`Идемпотентно добавляет стандартные источники создания записей CMS (`,c.jsx(n.code,{children:`CMS_DEFAULT_CREATED_ORIGINS`}),`: `,c.jsx(n.code,{children:`system`}),`, `,c.jsx(n.code,{children:`admin`}),`, `,c.jsx(n.code,{children:`user`}),`, `,c.jsx(n.code,{children:`web`}),`, `,c.jsx(n.code,{children:`api`}),`) в таблицу `,c.jsx(n.code,{children:`created_origins`}),` через `,c.jsx(n.code,{children:`seedCmsByCode`}),` и возвращает сохранённые строки.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`database: CmsDbExecutor`}),` — типизированный экземпляр базы данных Drizzle или активная транзакция.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsCreatedOrigin[]>`}),` — список сохранённых записей источников создания.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { seedCmsCreatedOrigins } from '@dxtmisha/cms-api'

const origins = await seedCmsCreatedOrigins(db)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};