import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/setElementItemStyle - Установка стилей и CSS-переменных на элементе`}),`
`,c.jsx(n.h1,{id:`setelementitemstyle`,children:c.jsx(n.code,{children:`setElementItemStyle`})}),`
`,c.jsxs(n.p,{children:[`Устанавливает свойства стиля, кастомные CSS-переменные (`,c.jsx(n.code,{children:`--*`}),`) или строку `,c.jsx(n.code,{children:`cssText`}),` на DOM-элементе, найденном по селектору или переданном напрямую. Поддерживает функции-фабрики как для всего набора стилей, так и для отдельных свойств.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — Целевой DOM-элемент, объект `,c.jsx(n.code,{children:`window`}),` (разрешается в `,c.jsx(n.code,{children:`document.body`}),`) или CSS-селектор (`,c.jsx(n.code,{children:`E extends ElementOrWindow = HTMLElement`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styles?: unknown`}),` — Строка стилей (`,c.jsx(n.code,{children:`cssText`}),`), объект со свойствами стилей или функция-фабрика.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если стили были успешно применены к элементу, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.p,{children:[`Функция управляет инлайновыми стилями и CSS-переменными через стандартный интерфейс CSSOM `,c.jsx(n.code,{children:`CSSStyleDeclaration`}),`:`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Особенности:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка строк и объектов`}),` — При передаче строки устанавливает `,c.jsx(n.code,{children:`targetData.cssText`}),`, а при передаче объекта обходит его собственные свойства через `,c.jsx(n.code,{children:`forOwn`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация ключей`}),` — Автоматически преобразует `,c.jsx(n.code,{children:`camelCase`}),` ключи (`,c.jsx(n.code,{children:`backgroundColor`}),`) в `,c.jsx(n.code,{children:`kebab-case`}),` (`,c.jsx(n.code,{children:`background-color`}),`), сохраняя исходный регистр для CSS-переменных (`,c.jsx(n.code,{children:`--myCustomVar`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Поддержка приоритета `,c.jsx(n.code,{children:`!important`})]}),` — Автоматически распознаёт суффикс `,c.jsx(n.code,{children:`!important`}),` в значениях свойств объекта и передаёт `,c.jsx(n.code,{children:`'important'`}),` третьим аргументом в `,c.jsx(n.code,{children:`CSSStyleDeclaration.setProperty`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Удаление свойств`}),` — Передача `,c.jsx(n.code,{children:`null`}),` или `,c.jsx(n.code,{children:`undefined`}),` (либо функции, возвращающей их) удаляет CSS-свойство через `,c.jsx(n.code,{children:`removeProperty`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от Prototype Pollution`}),` — Использует `,c.jsx(n.code,{children:`forOwn`}),`, игнорируя унаследованные свойства и блокируя ключи `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),` и `,c.jsx(n.code,{children:`prototype`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { setElementItemStyle } from '@dxtmisha/functional-basic'

// 1. Установка стилей строкой (cssText)
setElementItemStyle('#banner', 'color: white; padding: 16px;')

// 2. Установка camelCase, kebab-case, CSS-переменных и !important
setElementItemStyle(document.body, {
  backgroundColor: '#121212',
  'font-size': '16px',
  color: '#ffffff !important',
  '--brand-accent': () => '#0055ff'
})

// 3. Удаление отдельных стилей и CSS-переменных через null / undefined
setElementItemStyle(document.body, {
  backgroundColor: null,
  '--brand-accent': undefined
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};