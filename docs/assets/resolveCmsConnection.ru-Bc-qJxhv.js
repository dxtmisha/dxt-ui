import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-nitro/Functions/resolveCmsConnection - Нормализация строки подключения`}),`
`,c.jsx(n.h1,{id:`resolvecmsconnection`,children:c.jsx(n.code,{children:`resolveCmsConnection`})}),`
`,c.jsxs(n.p,{children:[`Нормализует строку подключения PostgreSQL в объект для передачи через spread в `,c.jsx(n.code,{children:`CmsInitOptions`}),`.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обрезка пробелов`}),`: Удаляет начальные и конечные пробелы у непустой строки и возвращает `,c.jsx(n.code,{children:`{ connectionString }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасный возврат`}),`: Возвращает `,c.jsx(n.code,{children:`{}`}),`, если `,c.jsx(n.code,{children:`connectionString`}),` не задан, равен `,c.jsx(n.code,{children:`null`}),`, пуст или состоит только из пробелов, чтобы не затирать настройки БД по умолчанию.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`connectionString?: string | null`}),` — исходная строка подключения PostgreSQL.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Pick<CmsInitOptions, 'connectionString'>`}),` — объект `,c.jsx(n.code,{children:`{ connectionString }`}),` или `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { resolveCmsConnection } from '@dxtmisha/cms-nitro'

resolveCmsConnection('  postgres://localhost:5432/cms  ') // { connectionString: 'postgres://localhost:5432/cms' }
resolveCmsConnection('   ') // {}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};