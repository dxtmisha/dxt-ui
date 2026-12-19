import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/isAutofillEvent - Проверка события автозаполнения`}),`
`,c.jsx(n.h1,{id:`isautofillevent`,children:c.jsx(n.code,{children:`isAutofillEvent`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, вызвано ли событие `,c.jsx(n.code,{children:`input`}),` автозаполнением браузера (`,c.jsx(n.code,{children:`inputType === 'insertReplacementText'`}),`, отсутствующий/пустой `,c.jsx(n.code,{children:`inputType`}),` или совпадение целевого элемента с `,c.jsx(n.code,{children:`isAutofillElement`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: Event | null`}),` — проверяемое DOM-событие.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementSelectors?: ElementOrString<E> | null`}),` — необязательный элемент или CSS-селектор (по умолчанию берётся `,c.jsx(n.code,{children:`event.target`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если событие относится к автозаполнению браузера, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isAutofillEvent } from '@dxtmisha/functional-basic'

input.addEventListener('input', (event) => {
  if (isAutofillEvent(event)) {
    console.log('Значение подставлено автозаполнением браузера')
  }
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};