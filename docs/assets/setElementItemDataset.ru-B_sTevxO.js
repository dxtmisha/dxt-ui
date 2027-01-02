import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/setElementItemDataset - Установка dataset-атрибутов на элементе`}),`
`,c.jsx(t.h1,{id:`setelementitemdataset`,children:c.jsx(t.code,{children:`setElementItemDataset`})}),`
`,c.jsxs(t.p,{children:[`Устанавливает, обновляет или удаляет конкретный ключ `,c.jsx(t.code,{children:`dataset`}),` (`,c.jsx(t.code,{children:`data-*`}),` атрибут) на DOM-элементе, найденном по селектору или переданном напрямую, пропуская запись в DOM, если текущее значение не изменилось.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — Целевой DOM-элемент, объект `,c.jsx(t.code,{children:`window`}),` (разрешается в `,c.jsx(t.code,{children:`document.body`}),`) или CSS-селектор (`,c.jsx(t.code,{children:`E extends ElementOrWindow = HTMLElement`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string | null`}),` — Ключ `,c.jsx(t.code,{children:`dataset`}),` в формате `,c.jsx(t.code,{children:`camelCase`}),`, `,c.jsx(t.code,{children:`kebab-case`}),`, `,c.jsx(t.code,{children:`snake_case`}),` или `,c.jsx(t.code,{children:`dot.case`}),` (автоматически нормализуется через `,c.jsx(t.code,{children:`toCamelCase`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Значение `,c.jsx(t.code,{children:`dataset`}),` (преобразуется в строку через `,c.jsx(t.code,{children:`anyToString`}),` с `,c.jsx(t.code,{children:`isBooleanString: true`}),` и `,c.jsx(t.code,{children:`trim: false`}),`), `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),` для удаления, либо функция-фабрика.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.p,{children:[`Функция безопасно управляет `,c.jsx(t.code,{children:`data-*`}),` атрибутами через `,c.jsx(t.code,{children:`targetElement.dataset`}),`:`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Особенности:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пропуск избыточных записей в DOM`}),` — Сравнивает вычисленное строковое значение (или наличие ключа перед `,c.jsx(t.code,{children:`delete`}),`) с `,c.jsx(t.code,{children:`dataset[datasetKey]`}),` и не выполняет мутацию DOM, если значение не изменилось.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая нормализация ключа`}),` — Приводит ключ к `,c.jsx(t.code,{children:`camelCase`}),` с помощью `,c.jsx(t.code,{children:`toCamelCase`}),` (`,c.jsx(t.code,{children:`headroom-direction`}),` -> `,c.jsx(t.code,{children:`headroomDirection`}),` -> `,c.jsx(t.code,{children:`data-headroom-direction`}),`), отбрасывая пустые и некорректные ключи.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гибкая сериализация значений`}),` — Преобразует числа (включая `,c.jsx(t.code,{children:`0`}),`, отрицательные числа, дробные значения, `,c.jsx(t.code,{children:`NaN`}),`, `,c.jsx(t.code,{children:`Infinity`}),`), `,c.jsx(t.code,{children:`BigInt`}),`, булевы значения (`,c.jsx(t.code,{children:`'true'`}),` / `,c.jsx(t.code,{children:`'false'`}),`), массивы, объекты, символы и строки без обрезки пробелов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Аккуратное удаление ключа`}),` — Передача `,c.jsx(t.code,{children:`null`}),` или `,c.jsx(t.code,{children:`undefined`}),` (либо функции, возвращающей их) удаляет ключ через `,c.jsx(t.code,{children:`delete dataset[datasetKey]`}),` только при его наличии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка функций-фабрик`}),` — Функции-геттеры вычисляются через `,c.jsx(t.code,{children:`executeFunction`}),` только после успешной проверки элемента и ключа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-безопасность и защита от Prototype Pollution`}),` — Безопасно завершается при отсутствии `,c.jsx(t.code,{children:`dataset`}),` (включая SSR и элементы без `,c.jsx(t.code,{children:`dataset`}),`) и блокирует ключи `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),` и `,c.jsx(t.code,{children:`prototype`}),` как до, так и после нормализации.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setElementItemDataset } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};