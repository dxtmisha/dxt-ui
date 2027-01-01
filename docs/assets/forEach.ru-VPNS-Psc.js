import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Массивы и коллекции/forEach - Перебор коллекции (Array, Object, Map, Set)`}),`
`,c.jsx(t.h1,{id:`foreach`,children:c.jsx(t.code,{children:`forEach`})}),`
`,c.jsxs(t.p,{children:[`Функция выполняет указанную функцию один раз для каждого элемента в коллекции (`,c.jsx(t.code,{children:`Array`}),`, `,c.jsx(t.code,{children:`Object`}),`, `,c.jsx(t.code,{children:`Map`}),`, `,c.jsx(t.code,{children:`Set`}),`) и возвращает массив с результатами выполнения функции (пропуская значения `,c.jsx(t.code,{children:`undefined`}),`, если `,c.jsx(t.code,{children:`saveUndefined`}),` не равен `,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: D`}),` — Объект или коллекция для перебора (`,c.jsx(t.code,{children:`D extends ForEachData<T> = readonly T[] | Record<string, T> | Map<unknown, T> | Set<T>`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (item: T, key: K, collection: D) => R`}),` — Функция обратного вызова, выполняемая для каждого элемента (`,c.jsx(t.code,{children:`key`}),` имеет тип `,c.jsx(t.code,{children:`number`}),` для массивов, `,c.jsx(t.code,{children:`string`}),` для объектов, `,c.jsx(t.code,{children:`K`}),` для `,c.jsx(t.code,{children:`Map`}),` и `,c.jsx(t.code,{children:`S`}),` для `,c.jsx(t.code,{children:`Set`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`saveUndefined?: S`}),` — Если `,c.jsx(t.code,{children:`true`}),`, сохраняет возвращаемые значения `,c.jsx(t.code,{children:`undefined`}),` в результирующем массиве (по умолчанию `,c.jsx(t.code,{children:`undefined`}),` отфильтровываются).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`ForEachReturn<R, S>`}),` (`,c.jsx(t.code,{children:`(S extends true ? R : Exclude<R, undefined>)[]`}),`) — массив с результатами выполнения функции. При `,c.jsx(t.code,{children:`saveUndefined: false`}),` (или по умолчанию) тип автоматически исключает `,c.jsx(t.code,{children:`undefined`}),` (`,c.jsx(t.code,{children:`Exclude<R, undefined>[]`}),`). При `,c.jsx(t.code,{children:`saveUndefined: true`}),` тип сохраняет `,c.jsx(t.code,{children:`undefined`}),` (`,c.jsx(t.code,{children:`(R | undefined)[]`}),`).`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsx(t.p,{children:`Функция является универсальным инструментом для одновременного перебора, трансформации и фильтрации различных структур данных в один проход O(N).`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Особенности:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка коллекций`}),` — нативно работает с `,c.jsx(t.code,{children:`Array`}),`, `,c.jsx(t.code,{children:`Map`}),`, `,c.jsx(t.code,{children:`Set`}),` и объектами-словарями (`,c.jsx(t.code,{children:`Record<string, T>`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сбор результатов (filterMap / compactMap)`}),` — в отличие от стандартного `,c.jsx(t.code,{children:`Array.prototype.forEach`}),`, функция возвращает массив собранных значений аналогично `,c.jsx(t.code,{children:`map`}),`, но без создания промежуточных аллокаций.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеллектуальная фильтрация undefined`}),` — по умолчанию все значения `,c.jsx(t.code,{children:`undefined`}),` (например, если callback ничего не вернул или вернул `,c.jsx(t.code,{children:`undefined`}),`) отфильтровываются из итогового массива, а возвращаемый тип сужается до `,c.jsx(t.code,{children:`Exclude<R, undefined>[]`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Параметр saveUndefined`}),` — если передать `,c.jsx(t.code,{children:`true`}),` третьим аргументом, массив сохранит все результаты, включая `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единый контракт аргументов`}),` — во все callback-функции передаётся `,c.jsx(t.code,{children:`(item, key, collection)`}),`. Для `,c.jsx(t.code,{children:`Set`}),` в качестве ключа передаётся сам элемент (`,c.jsx(t.code,{children:`item`}),`), что согласуется со стандартом ECMAScript.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от мутаций длины`}),` — для массивов длина фиксируется до начала цикла, предотвращая зацикливание при добавлении элементов во время итерации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасность объектов`}),` — обход свойств объекта выполняется через `,c.jsx(t.code,{children:`for...in`}),` с нативной проверкой `,c.jsx(t.code,{children:`Object.hasOwn`}),`, исключая свойства прототипа и избегая создания лишних промежуточных массивов ключей.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { forEach } from '@dxtmisha/functional-basic'

// 1. Массив (Array)
const numbers = [1, 2, 3, 4]
const evens = forEach(numbers, item => (item % 2 === 0 ? item * 10 : undefined))
// [20, 40]

// 2. Объект (Object / Record)
const user = { name: 'Alice', role: 'admin', age: 25 }
const pairs = forEach(user, (value, key) => \`\${key}=\${value}\`)
// ['name=Alice', 'role=admin', 'age=25']

// 3. Отображение (Map)
const map = new Map([['first', 10], ['second', 20]])
const mapResults = forEach(map, (value, key) => \`\${key}:\${value}\`)
// ['first:10', 'second:20']

// 4. Множество (Set)
const set = new Set(['apple', 'banana'])
const setUpper = forEach(set, item => item.toUpperCase())
// ['APPLE', 'BANANA']

// 5. Сохранение undefined (saveUndefined: true)
const withUndefined = forEach([1, 2, 3], item => (item % 2 === 0 ? item : undefined), true)
// [undefined, 2, undefined]
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};