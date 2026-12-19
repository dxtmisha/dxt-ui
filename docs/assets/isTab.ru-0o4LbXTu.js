import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/События и ввод/isTab - Проверка нажатия Tab`}),`
`,c.jsx(n.h1,{id:`istab`,children:c.jsx(n.code,{children:`isTab`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, является ли нажатая клавиша `,c.jsx(n.code,{children:`Tab`}),`. Функция полезна для обработки событий клавиатуры, когда необходимо реагировать на навигацию по фокусу или захватывать фокус, поддерживая при этом доступность (a11y) и старые браузеры.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: KeyboardEvent | Event | null`}),` — объект события клавиатуры.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если нажата клавиша `,c.jsx(n.code,{children:`Tab`}),`, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Поддерживаемые свойства события:`}),`
Функция проверяет следующие свойства события для максимальной совместимости:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code`}),`: `,c.jsx(n.code,{children:`'Tab'`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key`}),`: `,c.jsx(n.code,{children:`'Tab'`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`keyCode`}),`: `,c.jsx(n.code,{children:`9`})]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isTab } from '@dxtmisha/functional-basic'

const onKeyDown = (event: KeyboardEvent) => {
  if (isTab(event)) {
    console.log('Нажат Tab')
    // Выполнить действие
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};