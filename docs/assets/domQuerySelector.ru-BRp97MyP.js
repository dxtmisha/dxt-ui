import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/domQuerySelector - Выбор элемента в DOM`}),`
`,c.jsx(t.h1,{id:`domqueryselector`,children:c.jsx(t.code,{children:`domQuerySelector`})}),`
`,c.jsx(t.p,{children:`Ищет и возвращает первый HTML-элемент, соответствующий указанному CSS-селектору.`}),`
`,c.jsxs(t.p,{children:[`Функция проверяет наличие браузерного (DOM) окружения с помощью `,c.jsx(t.code,{children:`isDomRuntime()`}),`. Если код выполняется на сервере (SSR) или DOM недоступен, функция безопасно вернёт `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selectors: string`}),` — Строка с одним или несколькими CSS-селекторами для поиска.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`E | undefined`}),` — Первый найденный элемент, или `,c.jsx(t.code,{children:`undefined`}),`, если совпадений нет либо DOM недоступен.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { domQuerySelector } from '@dxtmisha/functional-basic'

// Поиск по классу
const btn = domQuerySelector('.submit-button')

// Поиск по ID
const header = domQuerySelector('#main-header')

if (btn) {
  btn.textContent = 'Отправить'
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};