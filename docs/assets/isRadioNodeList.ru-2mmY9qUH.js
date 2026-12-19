import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isRadioNodeList - Проверка на объект RadioNodeList`}),`
`,c.jsx(n.h1,{id:`isradionodelist`,children:c.jsx(n.code,{children:`isRadioNodeList`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, является ли переданное значение экземпляром `,c.jsx(n.code,{children:`RadioNodeList`}),` (например, возвращаемым `,c.jsx(n.code,{children:`form.elements.namedItem(name)`}),`, когда несколько контролов формы имеют общий `,c.jsx(n.code,{children:`name`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Перед выполнением `,c.jsx(n.code,{children:`value instanceof RadioNodeList`}),` безопасно проверяет `,c.jsx(n.code,{children:`typeof RadioNodeList === 'function'`}),`, поэтому возвращает `,c.jsx(n.code,{children:`false`}),` без исключений в SSR и окружениях без глобального конструктора `,c.jsx(n.code,{children:`RadioNodeList`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Проверяемое значение любого типа.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`value is RadioNodeList`}),` (`,c.jsx(n.code,{children:`boolean`}),`) — Возвращает `,c.jsx(n.code,{children:`true`}),`, если `,c.jsx(n.code,{children:`value`}),` является экземпляром `,c.jsx(n.code,{children:`RadioNodeList`}),`, иначе `,c.jsx(n.code,{children:`false`}),`. Работает как TypeScript type guard, сужающий тип `,c.jsx(n.code,{children:`value`}),` до `,c.jsx(n.code,{children:`RadioNodeList`}),`.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isRadioNodeList } from '@dxtmisha/functional-basic'

const control = form.elements.namedItem('tier')

if (isRadioNodeList(control)) {
  console.log(control.value, control.length)
}

console.log(isRadioNodeList(document.querySelectorAll('input'))) // false
console.log(isRadioNodeList(null)) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};