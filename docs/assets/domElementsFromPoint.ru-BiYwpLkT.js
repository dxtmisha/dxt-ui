import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/domElementsFromPoint - Получение элементов по координатам`}),`
`,c.jsx(t.h1,{id:`domelementsfrompoint`,children:c.jsx(t.code,{children:`domElementsFromPoint`})}),`
`,c.jsx(t.p,{children:`Возвращает массив всех DOM-элементов, расположенных по указанным координатам относительно области просмотра (viewport).`}),`
`,c.jsxs(t.p,{children:[`В среде без DOM (например, при серверном рендеринге SSR) или если метод `,c.jsx(t.code,{children:`document.elementsFromPoint`}),` не поддерживается браузером, функция безопасно возвращает пустой массив `,c.jsx(t.code,{children:`[]`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`coordinator?: ImageCoordinator | null`}),` — Объект с координатами `,c.jsx(t.code,{children:`{ x: number, y: number }`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`Element[]`}),` — Массив найденных элементов, упорядоченных от самого верхнего к нижнему по оси Z.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { domElementsFromPoint } from '@dxtmisha/functional-basic'

// Определение элементов под курсором
const elements = domElementsFromPoint({ x: 150, y: 300 })
console.log('Элементы под точкой:', elements)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};