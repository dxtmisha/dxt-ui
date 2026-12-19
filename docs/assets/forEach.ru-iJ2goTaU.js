import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Массивы и коллекции/forEach - Перебор коллекции (Array, Object, Map, Set)`}),`
`,c.jsx(n.h1,{id:`foreach`,children:c.jsx(n.code,{children:`forEach`})}),`
`,c.jsxs(n.p,{children:[`Функция выполняет указанную функцию один раз для каждого элемента в коллекции (`,c.jsx(n.code,{children:`Array`}),`, `,c.jsx(n.code,{children:`Object`}),`, `,c.jsx(n.code,{children:`Map`}),`, `,c.jsx(n.code,{children:`Set`}),`) и возвращает массив с результатами выполнения функции (пропуская значения `,c.jsx(n.code,{children:`undefined`}),`, если `,c.jsx(n.code,{children:`saveUndefined`}),` не равен `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: D`}),` — Объект или коллекция для перебора (`,c.jsx(n.code,{children:`D extends ForEachData<T> = readonly T[] | Record<string, T> | Map<unknown, T> | Set<T>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (item: T, key: K, collection: D) => R`}),` — Функция обратного вызова, выполняемая для каждого элемента (`,c.jsx(n.code,{children:`key`}),` имеет тип `,c.jsx(n.code,{children:`number`}),` для массивов, `,c.jsx(n.code,{children:`string`}),` для объектов, `,c.jsx(n.code,{children:`K`}),` для `,c.jsx(n.code,{children:`Map`}),` и `,c.jsx(n.code,{children:`S`}),` для `,c.jsx(n.code,{children:`Set`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`saveUndefined?: S`}),` — Если `,c.jsx(n.code,{children:`true`}),`, сохраняет возвращаемые значения `,c.jsx(n.code,{children:`undefined`}),` в результирующем массиве (по умолчанию `,c.jsx(n.code,{children:`undefined`}),` отфильтровываются).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`ForEachReturn<R, S>`}),` (`,c.jsx(n.code,{children:`(S extends true ? R : Exclude<R, undefined>)[]`}),`) — массив с результатами выполнения функции. При `,c.jsx(n.code,{children:`saveUndefined: false`}),` (или по умолчанию) тип автоматически исключает `,c.jsx(n.code,{children:`undefined`}),` (`,c.jsx(n.code,{children:`Exclude<R, undefined>[]`}),`). При `,c.jsx(n.code,{children:`saveUndefined: true`}),` тип сохраняет `,c.jsx(n.code,{children:`undefined`}),` (`,c.jsx(n.code,{children:`(R | undefined)[]`}),`).`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsx(n.p,{children:`Функция является универсальным инструментом для одновременного перебора, трансформации и фильтрации различных структур данных в один проход O(N).`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Особенности:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка коллекций`}),` — нативно работает с `,c.jsx(n.code,{children:`Array`}),`, `,c.jsx(n.code,{children:`Map`}),`, `,c.jsx(n.code,{children:`Set`}),` и объектами-словарями (`,c.jsx(n.code,{children:`Record<string, T>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сбор результатов (filterMap / compactMap)`}),` — в отличие от стандартного `,c.jsx(n.code,{children:`Array.prototype.forEach`}),`, функция возвращает массив собранных значений аналогично `,c.jsx(n.code,{children:`map`}),`, но без создания промежуточных аллокаций.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеллектуальная фильтрация undefined`}),` — по умолчанию все значения `,c.jsx(n.code,{children:`undefined`}),` (например, если callback ничего не вернул или вернул `,c.jsx(n.code,{children:`undefined`}),`) отфильтровываются из итогового массива, а возвращаемый тип сужается до `,c.jsx(n.code,{children:`Exclude<R, undefined>[]`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Параметр saveUndefined`}),` — если передать `,c.jsx(n.code,{children:`true`}),` третьим аргументом, массив сохранит все результаты, включая `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единый контракт аргументов`}),` — во все callback-функции передаётся `,c.jsx(n.code,{children:`(item, key, collection)`}),`. Для `,c.jsx(n.code,{children:`Set`}),` в качестве ключа передаётся сам элемент (`,c.jsx(n.code,{children:`item`}),`), что согласуется со стандартом ECMAScript.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от мутаций длины`}),` — для массивов длина фиксируется до начала цикла, предотвращая зацикливание при добавлении элементов во время итерации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасность объектов`}),` — обход свойств объекта выполняется через `,c.jsx(n.code,{children:`for...in`}),` с нативной проверкой `,c.jsx(n.code,{children:`Object.hasOwn`}),`, исключая свойства прототипа и избегая создания лишних промежуточных массивов ключей.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { forEach } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};