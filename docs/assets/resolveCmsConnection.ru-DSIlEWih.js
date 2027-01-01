import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-nitro/Functions/resolveCmsConnection - Нормализация строки подключения`}),`
`,c.jsx(n.h1,{id:`resolvecmsconnection`,children:c.jsx(n.code,{children:`resolveCmsConnection`})}),`
`,c.jsxs(n.p,{children:[`Нормализует строку подключения PostgreSQL в объект для передачи через spread в `,c.jsx(n.code,{children:`CmsApiInitOptions`}),`.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обрезка пробелов`}),`: Удаляет начальные и конечные пробелы у непустой строки и возвращает `,c.jsx(n.code,{children:`{ connectionString }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасный возврат`}),`: Возвращает `,c.jsx(n.code,{children:`{}`}),`, если `,c.jsx(n.code,{children:`connectionString`}),` не задан, равен `,c.jsx(n.code,{children:`null`}),`, пуст или состоит только из пробелов, чтобы не затирать настройки БД по умолчанию.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`connectionString?: string | null`}),` — исходная строка подключения PostgreSQL.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Pick<CmsApiInitOptions, 'connectionString'>`}),` — объект `,c.jsx(n.code,{children:`{ connectionString }`}),` или `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { resolveCmsConnection } from '@dxtmisha/cms-nitro'

resolveCmsConnection('  postgres://localhost:5432/cms  ') // { connectionString: 'postgres://localhost:5432/cms' }
resolveCmsConnection('   ') // {}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};