import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Массивы и коллекции/setValues - Управление списком выбранных значений`}),`
`,c.jsx(n.h1,{id:`setvalues`,children:c.jsx(n.code,{children:`setValues`})}),`
`,c.jsx(n.p,{children:`Обрабатывает обновление выбранных значений в зависимости от режима (одиночный или множественный выбор). Позволяет добавлять, удалять или заменять значения с поддержкой ограничений на максимальное количество элементов.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selected?: T | T[] | null`}),` — Текущие выбранные значения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: T`}),` — Новое значение для обработки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: SetValuesOptions`}),` — Объект с настройками:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`multiple?: boolean`}),` — Режим множественного выбора (по умолчанию `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxlength?: number`}),` — Максимальное количество элементов для множественного выбора (по умолчанию `,c.jsx(n.code,{children:`0`}),` — без ограничений).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`alwaysChange?: boolean`}),` — Флаг принудительной замены значения (по умолчанию `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`notEmpty?: boolean`}),` — Запрет на полное очищение списка (по умолчанию `,c.jsx(n.code,{children:`false`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`T | T[] | undefined`}),` — Новое состояние выбранных значений.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { setValues } from '@dxtmisha/functional-basic'

// Одиночный выбор
console.log(setValues(1, 2)) // 2

// Множественный выбор (переключение)
let list = [1, 2]
list = setValues(list, 2, { multiple: true }) // [1] (удаление существующего)
list = setValues(list, 3, { multiple: true }) // [1, 3] (добавление нового)
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};