import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/События и ввод/isTab - Проверка нажатия Tab`}),`
`,c.jsx(t.h1,{id:`istab`,children:c.jsx(t.code,{children:`isTab`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, является ли нажатая клавиша `,c.jsx(t.code,{children:`Tab`}),`. Функция полезна для обработки событий клавиатуры, когда необходимо реагировать на навигацию по фокусу или захватывать фокус, поддерживая при этом доступность (a11y) и старые браузеры.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: KeyboardEvent | Event | null`}),` — объект события клавиатуры.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если нажата клавиша `,c.jsx(t.code,{children:`Tab`}),`, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Поддерживаемые свойства события:`}),`
Функция проверяет следующие свойства события для максимальной совместимости:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code`}),`: `,c.jsx(t.code,{children:`'Tab'`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key`}),`: `,c.jsx(t.code,{children:`'Tab'`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`keyCode`}),`: `,c.jsx(t.code,{children:`9`})]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isTab } from '@dxtmisha/functional-basic'

const onKeyDown = (event: KeyboardEvent) => {
  if (isTab(event)) {
    console.log('Нажат Tab')
    // Выполнить действие
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};