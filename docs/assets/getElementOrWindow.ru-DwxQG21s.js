import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/getElementOrWindow - Получение элемента или объекта window`}),`
`,c.jsx(t.h1,{id:`getelementorwindow`,children:c.jsx(t.code,{children:`getElementOrWindow`})}),`
`,c.jsxs(t.p,{children:[`Эта утилита аналогична `,c.jsx(t.code,{children:`getElement`}),`, но с одним существенным отличием: если в качестве аргумента передан глобальный объект `,c.jsx(t.code,{children:`window`}),`, функция вернёт именно его. `,c.jsx(t.code,{children:`getElement`}),` в такой же ситуации возвращает `,c.jsx(t.code,{children:`document.body`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Если передана строка или другой элемент, функция действует как стандартный `,c.jsx(t.code,{children:`getElement`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — Селектор для поиска, элемент `,c.jsx(t.code,{children:`Element`}),`, объект `,c.jsx(t.code,{children:`Window`}),` или `,c.jsx(t.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`E | undefined`}),` — Найденный элемент, изначальный переданный элемент, сам объект `,c.jsx(t.code,{children:`window`}),` (если он был передан), или `,c.jsx(t.code,{children:`undefined`}),` если ничего не найдено.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getElementOrWindow } from '@dxtmisha/functional-basic'

// Передача Window вернет Window (для сравнения getElement вернул бы document.body)
const win = getElementOrWindow(window)

// Обычный поиск по селектору
const btn = getElementOrWindow('.submit-btn')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};