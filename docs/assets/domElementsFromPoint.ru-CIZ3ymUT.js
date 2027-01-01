import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/domElementsFromPoint - Получение элементов по координатам`}),`
`,c.jsx(r.h1,{id:`domelementsfrompoint`,children:c.jsx(r.code,{children:`domElementsFromPoint`})}),`
`,c.jsx(r.p,{children:`Возвращает массив всех DOM-элементов, расположенных по указанным координатам относительно области просмотра (viewport).`}),`
`,c.jsxs(r.p,{children:[`В среде без DOM (например, при серверном рендеринге SSR) или если метод `,c.jsx(r.code,{children:`document.elementsFromPoint`}),` не поддерживается браузером, функция безопасно возвращает пустой массив `,c.jsx(r.code,{children:`[]`}),`.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`coordinator?: ImageCoordinator | null`}),` — Объект с координатами `,c.jsx(r.code,{children:`{ x: number, y: number }`}),`.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),`
`,c.jsx(r.code,{children:`Element[]`}),` — Массив найденных элементов, упорядоченных от самого верхнего к нижнему по оси Z.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { domElementsFromPoint } from '@dxtmisha/functional-basic'

// Определение элементов под курсором
const elements = domElementsFromPoint({ x: 150, y: 300 })
console.log('Элементы под точкой:', elements)
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};