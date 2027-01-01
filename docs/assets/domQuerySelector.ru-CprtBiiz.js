import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/domQuerySelector - Выбор элемента в DOM`}),`
`,c.jsx(r.h1,{id:`domqueryselector`,children:c.jsx(r.code,{children:`domQuerySelector`})}),`
`,c.jsx(r.p,{children:`Ищет и возвращает первый HTML-элемент, соответствующий указанному CSS-селектору.`}),`
`,c.jsxs(r.p,{children:[`Функция проверяет наличие браузерного (DOM) окружения с помощью `,c.jsx(r.code,{children:`isDomRuntime()`}),`. Если код выполняется на сервере (SSR) или DOM недоступен, функция безопасно вернёт `,c.jsx(r.code,{children:`undefined`}),`.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`selectors: string`}),` — Строка с одним или несколькими CSS-селекторами для поиска.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),`
`,c.jsx(r.code,{children:`E | undefined`}),` — Первый найденный элемент, или `,c.jsx(r.code,{children:`undefined`}),`, если совпадений нет либо DOM недоступен.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { domQuerySelector } from '@dxtmisha/functional-basic'

// Поиск по классу
const btn = domQuerySelector('.submit-button')

// Поиск по ID
const header = domQuerySelector('#main-header')

if (btn) {
  btn.textContent = 'Отправить'
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};