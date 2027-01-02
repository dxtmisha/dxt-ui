import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/isAutofillEvent - Проверка события автозаполнения`}),`
`,c.jsx(t.h1,{id:`isautofillevent`,children:c.jsx(t.code,{children:`isAutofillEvent`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, вызвано ли событие `,c.jsx(t.code,{children:`input`}),` автозаполнением браузера (`,c.jsx(t.code,{children:`inputType === 'insertReplacementText'`}),`, отсутствующий/пустой `,c.jsx(t.code,{children:`inputType`}),` или совпадение целевого элемента с `,c.jsx(t.code,{children:`isAutofillElement`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: Event | null`}),` — проверяемое DOM-событие.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementSelectors?: ElementOrString<E> | null`}),` — необязательный элемент или CSS-селектор (по умолчанию берётся `,c.jsx(t.code,{children:`event.target`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если событие относится к автозаполнению браузера, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isAutofillEvent } from '@dxtmisha/functional-basic'

input.addEventListener('input', (event) => {
  if (isAutofillEvent(event)) {
    console.log('Значение подставлено автозаполнением браузера')
  }
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};