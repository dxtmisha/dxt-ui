import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/getElementItem - Получение значения свойства элемента`}),`
`,c.jsx(n.h1,{id:`getelementitem`,children:c.jsx(n.code,{children:`getElementItem`})}),`
`,c.jsxs(n.p,{children:[`Возвращает значение свойства DOM-элемента, включая SVG-элементы (например, `,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`className`}),` или пользовательское свойство). При передаче объекта `,c.jsx(n.code,{children:`window`}),` утилита через `,c.jsx(n.code,{children:`getElement`}),` разрешает его в `,c.jsx(n.code,{children:`document.body`}),` в DOM-окружении. Если элемент не найден или значение свойства равно `,c.jsx(n.code,{children:`null`}),` либо `,c.jsx(n.code,{children:`undefined`}),`, возвращает `,c.jsx(n.code,{children:`defaultValue`}),` (которое по умолчанию равно `,c.jsx(n.code,{children:`undefined`}),`). Значения `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),` и `,c.jsx(n.code,{children:`''`}),` сохраняются.`]}),`
`,c.jsxs(n.p,{children:[`Если ключ свойства пропущен или равен `,c.jsx(n.code,{children:`null`}),`, возвращается fallback. Неверный CSS-селектор по-прежнему вызывает нативную ошибку поиска.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — Строка селектора, готовый DOM-элемент, `,c.jsx(n.code,{children:`window`}),` (разрешается в `,c.jsx(n.code,{children:`document.body`}),`) или `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`property?: K | string | number | null`}),` — Имя или индекс свойства элемента (ключ), значение которого требуется получить, либо `,c.jsx(n.code,{children:`null`}),` для возврата fallback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: D`}),` — Значение по умолчанию, возвращаемое, если свойство не найдено.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`ElementResolved<E>[K] | D`}),` — Значение запрашиваемого свойства или `,c.jsx(n.code,{children:`defaultValue`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getElementItem } from '@dxtmisha/functional-basic'

const input = document.createElement('input')
input.type = 'text'
input.id = 'my-input'

// Получение ID
const elementId = getElementItem(input, 'id')
console.log(elementId) // 'my-input'

// Если свойство отсутствует и мы передаем fallback
const testValue = getElementItem('.non-existent', 'id', 'fallback-id')
console.log(testValue) // 'fallback-id'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};