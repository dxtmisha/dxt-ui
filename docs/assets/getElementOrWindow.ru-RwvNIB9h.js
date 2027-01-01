import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/getElementOrWindow - Получение элемента или объекта window`}),`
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};