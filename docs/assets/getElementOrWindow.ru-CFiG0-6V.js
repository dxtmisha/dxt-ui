import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/getElementOrWindow - Получение элемента или объекта window`}),`
`,c.jsx(n.h1,{id:`getelementorwindow`,children:c.jsx(n.code,{children:`getElementOrWindow`})}),`
`,c.jsxs(n.p,{children:[`Эта утилита аналогична `,c.jsx(n.code,{children:`getElement`}),`, но с одним существенным отличием: если в качестве аргумента передан глобальный объект `,c.jsx(n.code,{children:`window`}),`, функция вернёт именно его. `,c.jsx(n.code,{children:`getElement`}),` в такой же ситуации возвращает `,c.jsx(n.code,{children:`document.body`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Если передана строка или другой элемент, функция действует как стандартный `,c.jsx(n.code,{children:`getElement`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — Селектор для поиска, элемент `,c.jsx(n.code,{children:`Element`}),`, объект `,c.jsx(n.code,{children:`Window`}),` или `,c.jsx(n.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`E | undefined`}),` — Найденный элемент, изначальный переданный элемент, сам объект `,c.jsx(n.code,{children:`window`}),` (если он был передан), или `,c.jsx(n.code,{children:`undefined`}),` если ничего не найдено.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getElementOrWindow } from '@dxtmisha/functional-basic'

// Передача Window вернет Window (для сравнения getElement вернул бы document.body)
const win = getElementOrWindow(window)

// Обычный поиск по селектору
const btn = getElementOrWindow('.submit-btn')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};