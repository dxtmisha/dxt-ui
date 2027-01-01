import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/setElementItemProperty - Установка свойств элемента`}),`
`,c.jsx(t.h1,{id:`setelementitemproperty`,children:c.jsx(t.code,{children:`setElementItemProperty`})}),`
`,c.jsxs(t.p,{children:[`Безопасно устанавливает свойство или выполняет слияние свойств вложенного объекта на DOM-элементе (или объекте) со встроенной защитой от `,c.jsx(t.strong,{children:`Prototype Pollution`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — Целевой DOM-элемент, объект `,c.jsx(t.code,{children:`window`}),` или CSS-селектор.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index?: PropertyKey | null`}),` — Имя свойства, индекс или символ (`,c.jsx(t.code,{children:`string | number | symbol`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Значение свойства или функция-фабрика, возвращающая значение.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если свойство было успешно установлено или объединено, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.h2,{id:`особенности-работы`,children:`Особенности работы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от Prototype Pollution`}),`: Автоматически отклоняет опасные ключи `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),` и `,c.jsx(t.code,{children:`prototype`}),` на верхнем уровне и игнорирует их при слиянии вложенных словарей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Слияние вложенных объектов`}),`: Если существующее свойство и новое значение являются объектами (и не массивами), функция объединяет их свойства, не перезаписывая ссылку на родительский объект.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Функции-фабрики`}),`: Автоматически вычисляет значения функций через `,c.jsx(t.code,{children:`executeFunction`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Использование `,c.jsx(t.code,{children:`Reflect.set`})]}),`: Перенаправляет установку в `,c.jsx(t.code,{children:`Reflect.set`}),` и возвращает `,c.jsx(t.code,{children:`false`}),`, если свойство недоступно для записи.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setElementItemProperty } from '@dxtmisha/functional-basic'

// 1. Установка примитивного свойства
setElementItemProperty('#app', 'title', 'Панель управления')

// 2. Слияние вложенных свойств объекта
const element = document.createElement('div')
setElementItemProperty(element, 'customData', { a: 1 })
setElementItemProperty(element, 'customData', { b: 2 }) // customData теперь { a: 1, b: 2 }

// 3. Динамический геттер / фабричная функция
setElementItemProperty(element, 'onclick', () => () => console.log('клик'))
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};