import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/domQuerySelectorAll - Выбор элементов в DOM`}),`
`,c.jsx(n.h1,{id:`domqueryselectorall`,children:c.jsx(n.code,{children:`domQuerySelectorAll`})}),`
`,c.jsxs(n.p,{children:[`Ищет и возвращает список всех HTML-элементов, соответствующих указанным CSS-селекторам. Возвращаемый результат представляет собой статический (не живой) `,c.jsx(n.code,{children:`NodeList`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Функция проверяет наличие браузерного (DOM) окружения посредством вызова `,c.jsx(n.code,{children:`isDomRuntime()`}),`. На сервере или в среде без DOM возвращается `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selectors: string`}),` — Строка, содержащая один или несколько селекторов для поиска.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`NodeListOf<E> | undefined`}),` — Коллекцию найденных элементов (может быть пустой, если ничего не найдено), либо `,c.jsx(n.code,{children:`undefined`}),`, если DOM недоступен.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { domQuerySelectorAll } from '@dxtmisha/functional-basic'

// Поиск всех элементов с определенным классом
const items = domQuerySelectorAll('.list-item')

if (items) {
  items.forEach(item => {
    item.classList.add('active')
  })
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};