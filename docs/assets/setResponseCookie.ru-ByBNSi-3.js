import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/nitro-basic/Functions/setResponseCookie - Запись cookie в заголовки ответа`}),`
`,c.jsx(r.h1,{id:`setresponsecookie`,children:c.jsx(r.code,{children:`setResponseCookie`})}),`
`,c.jsxs(r.p,{children:[`Записывает cookie в заголовки `,c.jsx(r.code,{children:`Set-Cookie`}),` ответа. Если cookie с тем же ключом уже есть, она заменяется, а не дублируется (при поддержке `,c.jsx(r.code,{children:`Headers.getSetCookie`}),` в окружении).`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`headers: Headers`}),` — заголовки ответа.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`key: string`}),` — имя cookie для поиска существующего значения.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`cookie: string`}),` — полная строка `,c.jsx(r.code,{children:`Set-Cookie`}),`.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { setResponseCookie } from '@dxtmisha/nitro-basic'

const headers = new Headers()

setResponseCookie(headers, 'theme', 'theme=dark; Path=/')
setResponseCookie(headers, 'theme', 'theme=light; Path=/') // заменяет первую
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};