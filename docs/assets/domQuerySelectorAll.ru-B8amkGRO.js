import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/domQuerySelectorAll - Выбор элементов в DOM`}),`
`,c.jsx(t.h1,{id:`domqueryselectorall`,children:c.jsx(t.code,{children:`domQuerySelectorAll`})}),`
`,c.jsxs(t.p,{children:[`Ищет и возвращает список всех HTML-элементов, соответствующих указанным CSS-селекторам. Возвращаемый результат представляет собой статический (не живой) `,c.jsx(t.code,{children:`NodeList`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Функция проверяет наличие браузерного (DOM) окружения посредством вызова `,c.jsx(t.code,{children:`isDomRuntime()`}),`. На сервере или в среде без DOM возвращается `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selectors: string`}),` — Строка, содержащая один или несколько селекторов для поиска.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`NodeListOf<E> | undefined`}),` — Коллекцию найденных элементов (может быть пустой, если ничего не найдено), либо `,c.jsx(t.code,{children:`undefined`}),`, если DOM недоступен.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { domQuerySelectorAll } from '@dxtmisha/functional-basic'

// Поиск всех элементов с определенным классом
const items = domQuerySelectorAll('.list-item')

if (items) {
  items.forEach(item => {
    item.classList.add('active')
  })
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};