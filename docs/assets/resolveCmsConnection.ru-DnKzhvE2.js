import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-nitro/Functions/resolveCmsConnection - Нормализация строки подключения`}),`
`,c.jsx(t.h1,{id:`resolvecmsconnection`,children:c.jsx(t.code,{children:`resolveCmsConnection`})}),`
`,c.jsxs(t.p,{children:[`Нормализует строку подключения PostgreSQL в объект для передачи через spread в `,c.jsx(t.code,{children:`CmsApiInitOptions`}),`.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обрезка пробелов`}),`: Удаляет начальные и конечные пробелы у непустой строки и возвращает `,c.jsx(t.code,{children:`{ connectionString }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасный возврат`}),`: Возвращает `,c.jsx(t.code,{children:`{}`}),`, если `,c.jsx(t.code,{children:`connectionString`}),` не задан, равен `,c.jsx(t.code,{children:`null`}),`, пуст или состоит только из пробелов, чтобы не затирать настройки БД по умолчанию.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`connectionString?: string | null`}),` — исходная строка подключения PostgreSQL.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Pick<CmsApiInitOptions, 'connectionString'>`}),` — объект `,c.jsx(t.code,{children:`{ connectionString }`}),` или `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { resolveCmsConnection } from '@dxtmisha/cms-nitro'

resolveCmsConnection('  postgres://localhost:5432/cms  ') // { connectionString: 'postgres://localhost:5432/cms' }
resolveCmsConnection('   ') // {}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};