import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/isRtl - Проверка направления текста RTL`}),`
`,c.jsx(t.h1,{id:`isrtl`,children:c.jsx(t.code,{children:`isRtl`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, использует ли указанный элемент или документ направление текста справа налево (`,c.jsx(t.code,{children:`rtl`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Если целевой элемент найден, функция ищет ближайшего предка (или сам элемент) с атрибутом `,c.jsx(t.code,{children:`dir`}),` через `,c.jsx(t.code,{children:`closest('[dir]')`}),`. Если значение `,c.jsx(t.code,{children:`dir`}),` явно равно `,c.jsx(t.code,{children:`'rtl'`}),` или `,c.jsx(t.code,{children:`'ltr'`}),` (без учёта регистра), результат определяется им. Иначе используется фолбэк `,c.jsx(t.code,{children:`getComputedStyle(element).direction === 'rtl'`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Если элемент не передан или не найден в DOM, проверяются `,c.jsx(t.code,{children:`document.documentElement?.dir`}),` и `,c.jsx(t.code,{children:`document.dir`}),`. Вне DOM-среды (SSR) всегда возвращается `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementSelectors?: ElementOrString<E> | null`}),` — селектор, Element, Window (преобразуется в `,c.jsx(t.code,{children:`document.body`}),`) или null.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если активно направление RTL, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isRtl } from '@dxtmisha/functional-basic'

const container = document.createElement('div')
container.setAttribute('dir', 'rtl')
document.body.appendChild(container)

console.log(isRtl(container)) // true
console.log(isRtl()) // false (если у document/html не задан dir="rtl")
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};