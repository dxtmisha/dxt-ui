import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/setElementItemProperty - Установка свойств элемента`}),`
`,c.jsx(n.h1,{id:`setelementitemproperty`,children:c.jsx(n.code,{children:`setElementItemProperty`})}),`
`,c.jsxs(n.p,{children:[`Безопасно устанавливает свойство или выполняет слияние свойств вложенного объекта на DOM-элементе (или объекте) со встроенной защитой от `,c.jsx(n.strong,{children:`Prototype Pollution`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — Целевой DOM-элемент, объект `,c.jsx(n.code,{children:`window`}),` или CSS-селектор.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: PropertyKey | null`}),` — Имя свойства, индекс или символ (`,c.jsx(n.code,{children:`string | number | symbol`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Значение свойства или функция-фабрика, возвращающая значение.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если свойство было успешно установлено или объединено, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.h2,{id:`особенности-работы`,children:`Особенности работы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от Prototype Pollution`}),`: Автоматически отклоняет опасные ключи `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),` и `,c.jsx(n.code,{children:`prototype`}),` на верхнем уровне и игнорирует их при слиянии вложенных словарей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Слияние вложенных объектов`}),`: Если существующее свойство и новое значение являются объектами (и не массивами), функция объединяет их свойства, не перезаписывая ссылку на родительский объект.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Функции-фабрики`}),`: Автоматически вычисляет значения функций через `,c.jsx(n.code,{children:`executeFunction`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Использование `,c.jsx(n.code,{children:`Reflect.set`})]}),`: Перенаправляет установку в `,c.jsx(n.code,{children:`Reflect.set`}),` и возвращает `,c.jsx(n.code,{children:`false`}),`, если свойство недоступно для записи.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { setElementItemProperty } from '@dxtmisha/functional-basic'

// 1. Установка примитивного свойства
setElementItemProperty('#app', 'title', 'Панель управления')

// 2. Слияние вложенных свойств объекта
const element = document.createElement('div')
setElementItemProperty(element, 'customData', { a: 1 })
setElementItemProperty(element, 'customData', { b: 2 }) // customData теперь { a: 1, b: 2 }

// 3. Динамический геттер / фабричная функция
setElementItemProperty(element, 'onclick', () => () => console.log('клик'))
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};