import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/domElementsFromPoint - Получение элементов по координатам`}),`
`,c.jsx(n.h1,{id:`domelementsfrompoint`,children:c.jsx(n.code,{children:`domElementsFromPoint`})}),`
`,c.jsx(n.p,{children:`Возвращает массив всех DOM-элементов, расположенных по указанным координатам относительно области просмотра (viewport).`}),`
`,c.jsxs(n.p,{children:[`В среде без DOM (например, при серверном рендеринге SSR) или если метод `,c.jsx(n.code,{children:`document.elementsFromPoint`}),` не поддерживается браузером, функция безопасно возвращает пустой массив `,c.jsx(n.code,{children:`[]`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`coordinator?: ImageCoordinator | null`}),` — Объект с координатами `,c.jsx(n.code,{children:`{ x: number, y: number }`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`Element[]`}),` — Массив найденных элементов, упорядоченных от самого верхнего к нижнему по оси Z.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { domElementsFromPoint } from '@dxtmisha/functional-basic'

// Определение элементов под курсором
const elements = domElementsFromPoint({ x: 150, y: 300 })
console.log('Элементы под точкой:', elements)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};