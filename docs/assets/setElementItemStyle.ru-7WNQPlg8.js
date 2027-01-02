import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/setElementItemStyle - Установка стилей и CSS-переменных на элементе`}),`
`,c.jsx(t.h1,{id:`setelementitemstyle`,children:c.jsx(t.code,{children:`setElementItemStyle`})}),`
`,c.jsxs(t.p,{children:[`Устанавливает свойства стиля, кастомные CSS-переменные (`,c.jsx(t.code,{children:`--*`}),`) или строку `,c.jsx(t.code,{children:`cssText`}),` на DOM-элементе, найденном по селектору или переданном напрямую. Поддерживает функции-фабрики как для всего набора стилей, так и для отдельных свойств.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — Целевой DOM-элемент, объект `,c.jsx(t.code,{children:`window`}),` (разрешается в `,c.jsx(t.code,{children:`document.body`}),`) или CSS-селектор (`,c.jsx(t.code,{children:`E extends ElementOrWindow = HTMLElement`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styles?: unknown`}),` — Строка стилей (`,c.jsx(t.code,{children:`cssText`}),`), объект со свойствами стилей или функция-фабрика.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если стили были успешно применены к элементу, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.p,{children:[`Функция управляет инлайновыми стилями и CSS-переменными через стандартный интерфейс CSSOM `,c.jsx(t.code,{children:`CSSStyleDeclaration`}),`:`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Особенности:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка строк и объектов`}),` — При передаче строки устанавливает `,c.jsx(t.code,{children:`targetData.cssText`}),`, а при передаче объекта обходит его собственные свойства через `,c.jsx(t.code,{children:`forOwn`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализация ключей`}),` — Автоматически преобразует `,c.jsx(t.code,{children:`camelCase`}),` ключи (`,c.jsx(t.code,{children:`backgroundColor`}),`) в `,c.jsx(t.code,{children:`kebab-case`}),` (`,c.jsx(t.code,{children:`background-color`}),`), сохраняя исходный регистр для CSS-переменных (`,c.jsx(t.code,{children:`--myCustomVar`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Поддержка приоритета `,c.jsx(t.code,{children:`!important`})]}),` — Автоматически распознаёт суффикс `,c.jsx(t.code,{children:`!important`}),` в значениях свойств объекта и передаёт `,c.jsx(t.code,{children:`'important'`}),` третьим аргументом в `,c.jsx(t.code,{children:`CSSStyleDeclaration.setProperty`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Удаление свойств`}),` — Передача `,c.jsx(t.code,{children:`null`}),` или `,c.jsx(t.code,{children:`undefined`}),` (либо функции, возвращающей их) удаляет CSS-свойство через `,c.jsx(t.code,{children:`removeProperty`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от Prototype Pollution`}),` — Использует `,c.jsx(t.code,{children:`forOwn`}),`, игнорируя унаследованные свойства и блокируя ключи `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),` и `,c.jsx(t.code,{children:`prototype`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setElementItemStyle } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};