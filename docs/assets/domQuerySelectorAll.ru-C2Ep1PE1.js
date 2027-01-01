import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/domQuerySelectorAll - Выбор элементов в DOM`}),`
`,c.jsx(r.h1,{id:`domqueryselectorall`,children:c.jsx(r.code,{children:`domQuerySelectorAll`})}),`
`,c.jsxs(r.p,{children:[`Ищет и возвращает список всех HTML-элементов, соответствующих указанным CSS-селекторам. Возвращаемый результат представляет собой статический (не живой) `,c.jsx(r.code,{children:`NodeList`}),`.`]}),`
`,c.jsxs(r.p,{children:[`Функция проверяет наличие браузерного (DOM) окружения посредством вызова `,c.jsx(r.code,{children:`isDomRuntime()`}),`. На сервере или в среде без DOM возвращается `,c.jsx(r.code,{children:`undefined`}),`.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`selectors: string`}),` — Строка, содержащая один или несколько селекторов для поиска.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),`
`,c.jsx(r.code,{children:`NodeListOf<E> | undefined`}),` — Коллекцию найденных элементов (может быть пустой, если ничего не найдено), либо `,c.jsx(r.code,{children:`undefined`}),`, если DOM недоступен.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { domQuerySelectorAll } from '@dxtmisha/functional-basic'

// Поиск всех элементов с определенным классом
const items = domQuerySelectorAll('.list-item')

if (items) {
  items.forEach(item => {
    item.classList.add('active')
  })
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};