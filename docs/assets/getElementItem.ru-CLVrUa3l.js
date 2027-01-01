import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/getElementItem - Получение значения свойства элемента`}),`
`,c.jsx(t.h1,{id:`getelementitem`,children:c.jsx(t.code,{children:`getElementItem`})}),`
`,c.jsxs(t.p,{children:[`Возвращает значение свойства DOM-элемента, включая SVG-элементы (например, `,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`className`}),` или пользовательское свойство). При передаче объекта `,c.jsx(t.code,{children:`window`}),` утилита через `,c.jsx(t.code,{children:`getElement`}),` разрешает его в `,c.jsx(t.code,{children:`document.body`}),` в DOM-окружении. Если элемент не найден или значение свойства равно `,c.jsx(t.code,{children:`null`}),` либо `,c.jsx(t.code,{children:`undefined`}),`, возвращает `,c.jsx(t.code,{children:`defaultValue`}),` (которое по умолчанию равно `,c.jsx(t.code,{children:`undefined`}),`). Значения `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),` и `,c.jsx(t.code,{children:`''`}),` сохраняются.`]}),`
`,c.jsxs(t.p,{children:[`Если ключ свойства пропущен или равен `,c.jsx(t.code,{children:`null`}),`, возвращается fallback. Неверный CSS-селектор по-прежнему вызывает нативную ошибку поиска.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — Строка селектора, готовый DOM-элемент, `,c.jsx(t.code,{children:`window`}),` (разрешается в `,c.jsx(t.code,{children:`document.body`}),`) или `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`property?: K | string | number | null`}),` — Имя или индекс свойства элемента (ключ), значение которого требуется получить, либо `,c.jsx(t.code,{children:`null`}),` для возврата fallback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: D`}),` — Значение по умолчанию, возвращаемое, если свойство не найдено.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`ElementResolved<E>[K] | D`}),` — Значение запрашиваемого свойства или `,c.jsx(t.code,{children:`defaultValue`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getElementItem } from '@dxtmisha/functional-basic'

const input = document.createElement('input')
input.type = 'text'
input.id = 'my-input'

// Получение ID
const elementId = getElementItem(input, 'id')
console.log(elementId) // 'my-input'

// Если свойство отсутствует и мы передаем fallback
const testValue = getElementItem('.non-existent', 'id', 'fallback-id')
console.log(testValue) // 'fallback-id'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};