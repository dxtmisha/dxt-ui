import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isRadioNodeList - Проверка на объект RadioNodeList`}),`
`,c.jsx(t.h1,{id:`isradionodelist`,children:c.jsx(t.code,{children:`isRadioNodeList`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, является ли переданное значение экземпляром `,c.jsx(t.code,{children:`RadioNodeList`}),` (например, возвращаемым `,c.jsx(t.code,{children:`form.elements.namedItem(name)`}),`, когда несколько контролов формы имеют общий `,c.jsx(t.code,{children:`name`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Перед выполнением `,c.jsx(t.code,{children:`value instanceof RadioNodeList`}),` безопасно проверяет `,c.jsx(t.code,{children:`typeof RadioNodeList === 'function'`}),`, поэтому возвращает `,c.jsx(t.code,{children:`false`}),` без исключений в SSR и окружениях без глобального конструктора `,c.jsx(t.code,{children:`RadioNodeList`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Проверяемое значение любого типа.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`value is RadioNodeList`}),` (`,c.jsx(t.code,{children:`boolean`}),`) — Возвращает `,c.jsx(t.code,{children:`true`}),`, если `,c.jsx(t.code,{children:`value`}),` является экземпляром `,c.jsx(t.code,{children:`RadioNodeList`}),`, иначе `,c.jsx(t.code,{children:`false`}),`. Работает как TypeScript type guard, сужающий тип `,c.jsx(t.code,{children:`value`}),` до `,c.jsx(t.code,{children:`RadioNodeList`}),`.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isRadioNodeList } from '@dxtmisha/functional-basic'

const control = form.elements.namedItem('tier')

if (isRadioNodeList(control)) {
  console.log(control.value, control.length)
}

console.log(isRadioNodeList(document.querySelectorAll('input'))) // false
console.log(isRadioNodeList(null)) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};