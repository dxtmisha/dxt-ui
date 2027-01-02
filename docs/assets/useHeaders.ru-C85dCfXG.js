import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/nitro-basic/Composables/useHeaders - Получение заголовков`}),`
`,c.jsx(t.h1,{id:`useheaders`,children:c.jsx(t.code,{children:`useHeaders`})}),`
`,c.jsxs(t.p,{children:[`Композитная функция (composable), которая позволяет получить доступ к заголовкам API текущего запроса. Она может возвращать как весь объект `,c.jsx(t.code,{children:`Headers`}),`, так и значение конкретного заголовка по его имени.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: T`}),` (`,c.jsx(t.code,{children:`T extends string | undefined = undefined`}),`) — Опциональное имя заголовка.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Возвращает:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Headers | undefined`}),` — Если имя не передано (или `,c.jsx(t.code,{children:`undefined`}),`), возвращает весь объект заголовков.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string | undefined`}),` — Если передано имя (непустая строка), возвращает значение этого заголовка (или `,c.jsx(t.code,{children:`undefined`}),`, если заголовок отсутствует или передана пустая строка).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример использования:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useHeaders } from '@dxtmisha/nitro-basic'

// Получение конкретного заголовка
const contentType = useHeaders('Content-Type')

// Получение всех заголовков
const headers = useHeaders()
if (headers) {
  console.log(headers.get('Authorization'))
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};