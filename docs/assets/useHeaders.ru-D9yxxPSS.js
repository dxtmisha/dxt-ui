import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/nitro-basic/Composables/useHeaders - Получение заголовков`}),`
`,c.jsx(n.h1,{id:`useheaders`,children:c.jsx(n.code,{children:`useHeaders`})}),`
`,c.jsxs(n.p,{children:[`Композитная функция (composable), которая позволяет получить доступ к заголовкам API текущего запроса. Она может возвращать как весь объект `,c.jsx(n.code,{children:`Headers`}),`, так и значение конкретного заголовка по его имени.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: T`}),` (`,c.jsx(n.code,{children:`T extends string | undefined = undefined`}),`) — Опциональное имя заголовка.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Возвращает:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Headers | undefined`}),` — Если имя не передано (или `,c.jsx(n.code,{children:`undefined`}),`), возвращает весь объект заголовков.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string | undefined`}),` — Если передано имя (непустая строка), возвращает значение этого заголовка (или `,c.jsx(n.code,{children:`undefined`}),`, если заголовок отсутствует или передана пустая строка).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример использования:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useHeaders } from '@dxtmisha/nitro-basic'

// Получение конкретного заголовка
const contentType = useHeaders('Content-Type')

// Получение всех заголовков
const headers = useHeaders()
if (headers) {
  console.log(headers.get('Authorization'))
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};