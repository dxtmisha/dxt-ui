import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/nitro-basic/Functions/setResponseCookie - Запись cookie в заголовки ответа`}),`
`,c.jsx(t.h1,{id:`setresponsecookie`,children:c.jsx(t.code,{children:`setResponseCookie`})}),`
`,c.jsxs(t.p,{children:[`Записывает cookie в заголовки `,c.jsx(t.code,{children:`Set-Cookie`}),` ответа. Если cookie с тем же ключом уже есть, она заменяется, а не дублируется (при поддержке `,c.jsx(t.code,{children:`Headers.getSetCookie`}),` в окружении).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers: Headers`}),` — заголовки ответа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — имя cookie для поиска существующего значения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cookie: string`}),` — полная строка `,c.jsx(t.code,{children:`Set-Cookie`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setResponseCookie } from '@dxtmisha/nitro-basic'

const headers = new Headers()

setResponseCookie(headers, 'theme', 'theme=dark; Path=/')
setResponseCookie(headers, 'theme', 'theme=light; Path=/') // заменяет первую
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};