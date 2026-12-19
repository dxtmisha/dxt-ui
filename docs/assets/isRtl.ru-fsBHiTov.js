import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/isRtl - Проверка направления текста RTL`}),`
`,c.jsx(n.h1,{id:`isrtl`,children:c.jsx(n.code,{children:`isRtl`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, использует ли указанный элемент или документ направление текста справа налево (`,c.jsx(n.code,{children:`rtl`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Если целевой элемент найден, функция ищет ближайшего предка (или сам элемент) с атрибутом `,c.jsx(n.code,{children:`dir`}),` через `,c.jsx(n.code,{children:`closest('[dir]')`}),`. Если значение `,c.jsx(n.code,{children:`dir`}),` явно равно `,c.jsx(n.code,{children:`'rtl'`}),` или `,c.jsx(n.code,{children:`'ltr'`}),` (без учёта регистра), результат определяется им. Иначе используется фолбэк `,c.jsx(n.code,{children:`getComputedStyle(element).direction === 'rtl'`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Если элемент не передан или не найден в DOM, проверяются `,c.jsx(n.code,{children:`document.documentElement?.dir`}),` и `,c.jsx(n.code,{children:`document.dir`}),`. Вне DOM-среды (SSR) всегда возвращается `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementSelectors?: ElementOrString<E> | null`}),` — селектор, Element, Window (преобразуется в `,c.jsx(n.code,{children:`document.body`}),`) или null.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если активно направление RTL, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isRtl } from '@dxtmisha/functional-basic'

const container = document.createElement('div')
container.setAttribute('dir', 'rtl')
document.body.appendChild(container)

console.log(isRtl(container)) // true
console.log(isRtl()) // false (если у document/html не задан dir="rtl")
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};