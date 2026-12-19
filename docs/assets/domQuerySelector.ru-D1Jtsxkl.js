import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/domQuerySelector - Выбор элемента в DOM`}),`
`,c.jsx(n.h1,{id:`domqueryselector`,children:c.jsx(n.code,{children:`domQuerySelector`})}),`
`,c.jsx(n.p,{children:`Ищет и возвращает первый HTML-элемент, соответствующий указанному CSS-селектору.`}),`
`,c.jsxs(n.p,{children:[`Функция проверяет наличие браузерного (DOM) окружения с помощью `,c.jsx(n.code,{children:`isDomRuntime()`}),`. Если код выполняется на сервере (SSR) или DOM недоступен, функция безопасно вернёт `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selectors: string`}),` — Строка с одним или несколькими CSS-селекторами для поиска.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`E | undefined`}),` — Первый найденный элемент, или `,c.jsx(n.code,{children:`undefined`}),`, если совпадений нет либо DOM недоступен.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { domQuerySelector } from '@dxtmisha/functional-basic'

// Поиск по классу
const btn = domQuerySelector('.submit-button')

// Поиск по ID
const header = domQuerySelector('#main-header')

if (btn) {
  btn.textContent = 'Отправить'
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};