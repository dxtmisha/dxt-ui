import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/setElementItemDataset - Установка dataset-атрибутов на элементе`}),`
`,c.jsx(n.h1,{id:`setelementitemdataset`,children:c.jsx(n.code,{children:`setElementItemDataset`})}),`
`,c.jsxs(n.p,{children:[`Устанавливает, обновляет или удаляет конкретный ключ `,c.jsx(n.code,{children:`dataset`}),` (`,c.jsx(n.code,{children:`data-*`}),` атрибут) на DOM-элементе, найденном по селектору или переданном напрямую, пропуская запись в DOM, если текущее значение не изменилось.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — Целевой DOM-элемент, объект `,c.jsx(n.code,{children:`window`}),` (разрешается в `,c.jsx(n.code,{children:`document.body`}),`) или CSS-селектор (`,c.jsx(n.code,{children:`E extends ElementOrWindow = HTMLElement`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string | null`}),` — Ключ `,c.jsx(n.code,{children:`dataset`}),` в формате `,c.jsx(n.code,{children:`camelCase`}),`, `,c.jsx(n.code,{children:`kebab-case`}),`, `,c.jsx(n.code,{children:`snake_case`}),` или `,c.jsx(n.code,{children:`dot.case`}),` (автоматически нормализуется через `,c.jsx(n.code,{children:`toCamelCase`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Значение `,c.jsx(n.code,{children:`dataset`}),` (преобразуется в строку через `,c.jsx(n.code,{children:`anyToString`}),` с `,c.jsx(n.code,{children:`isBooleanString: true`}),` и `,c.jsx(n.code,{children:`trim: false`}),`), `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),` для удаления, либо функция-фабрика.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.p,{children:[`Функция безопасно управляет `,c.jsx(n.code,{children:`data-*`}),` атрибутами через `,c.jsx(n.code,{children:`targetElement.dataset`}),`:`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Особенности:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Пропуск избыточных записей в DOM`}),` — Сравнивает вычисленное строковое значение (или наличие ключа перед `,c.jsx(n.code,{children:`delete`}),`) с `,c.jsx(n.code,{children:`dataset[datasetKey]`}),` и не выполняет мутацию DOM, если значение не изменилось.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая нормализация ключа`}),` — Приводит ключ к `,c.jsx(n.code,{children:`camelCase`}),` с помощью `,c.jsx(n.code,{children:`toCamelCase`}),` (`,c.jsx(n.code,{children:`headroom-direction`}),` -> `,c.jsx(n.code,{children:`headroomDirection`}),` -> `,c.jsx(n.code,{children:`data-headroom-direction`}),`), отбрасывая пустые и некорректные ключи.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гибкая сериализация значений`}),` — Преобразует числа (включая `,c.jsx(n.code,{children:`0`}),`, отрицательные числа, дробные значения, `,c.jsx(n.code,{children:`NaN`}),`, `,c.jsx(n.code,{children:`Infinity`}),`), `,c.jsx(n.code,{children:`BigInt`}),`, булевы значения (`,c.jsx(n.code,{children:`'true'`}),` / `,c.jsx(n.code,{children:`'false'`}),`), массивы, объекты, символы и строки без обрезки пробелов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Аккуратное удаление ключа`}),` — Передача `,c.jsx(n.code,{children:`null`}),` или `,c.jsx(n.code,{children:`undefined`}),` (либо функции, возвращающей их) удаляет ключ через `,c.jsx(n.code,{children:`delete dataset[datasetKey]`}),` только при его наличии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка функций-фабрик`}),` — Функции-геттеры вычисляются через `,c.jsx(n.code,{children:`executeFunction`}),` только после успешной проверки элемента и ключа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-безопасность и защита от Prototype Pollution`}),` — Безопасно завершается при отсутствии `,c.jsx(n.code,{children:`dataset`}),` (включая SSR и элементы без `,c.jsx(n.code,{children:`dataset`}),`) и блокирует ключи `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),` и `,c.jsx(n.code,{children:`prototype`}),` как до, так и после нормализации.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { setElementItemDataset } from '@dxtmisha/functional-basic'

// 1. Установка и обновление ключей dataset (camelCase или kebab-case)
setElementItemDataset('#header', 'headroom', 'sticky') // data-headroom="sticky"
setElementItemDataset('#header', 'headroom-direction', 'down') // data-headroom-direction="down"

// 2. Числа, булевы значения и объекты
setElementItemDataset(document.body, 'index', 0) // data-index="0"
setElementItemDataset('#card', 'active', true) // data-active="true"
setElementItemDataset('#card', 'meta', { id: 1 }) // data-meta='{"id":1}'

// 3. Удаление ключа через null / undefined
setElementItemDataset('#header', 'headroom', null)

// 4. Использование функции-фабрики
setElementItemDataset('#counter', 'updatedAt', () => Date.now())
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};