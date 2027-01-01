import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/replaceRecursive - Рекурсивное слияние объектов или массивов`}),`
`,c.jsx(t.h1,{id:`replacerecursive`,children:c.jsx(t.code,{children:`replaceRecursive`})}),`
`,c.jsxs(t.p,{children:[`Выполняет глубокое (рекурсивное) слияние целевого объекта с данными из объекта или массива замены. При включенном параметре `,c.jsx(t.code,{children:`isMerge`}),` (по умолчанию `,c.jsx(t.code,{children:`true`}),`) массивы по совпадающим ключам объединяются с удалением дубликатов через `,c.jsx(t.code,{children:`uniqueArray`}),`, в противном случае массивы из `,c.jsx(t.code,{children:`replacement`}),` перезаписывают исходные.`]}),`
`,c.jsxs(t.p,{children:[`Включает встроенную защиту от `,c.jsx(t.strong,{children:`Prototype Pollution`}),` через `,c.jsx(t.code,{children:`forOwn`}),` (`,c.jsx(t.code,{children:`isPrototypeKey`}),`), автоматически пропуская опасные ключи (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`) при обходе.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внимание:`}),` Этот метод предназначен исключительно для обработки простых JSON-подобных объектов и массивов (таких как данные, полученные через API или файлы конфигураций); экземпляры встроенных классов (`,c.jsx(t.code,{children:`Date`}),`, `,c.jsx(t.code,{children:`RegExp`}),`, `,c.jsx(t.code,{children:`Map`}),`, `,c.jsx(t.code,{children:`Set`}),`) и функции не поддерживаются.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`target?: ObjectItem<I> | null`}),` — Целевой объект, элементы которого будут заменены или объединены.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replacement?: ObjectOrArray<I> | readonly I[] | null`}),` — Объект или массив (включая `,c.jsx(t.code,{children:`readonly`}),`-коллекции), из которого извлекаются элементы для замены.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isMerge?: boolean = true`}),` — Флаг слияния одноименных массивов без дубликатов (по умолчанию `,c.jsx(t.code,{children:`true`}),`). При `,c.jsx(t.code,{children:`false`}),` массивы из `,c.jsx(t.code,{children:`replacement`}),` полностью перезаписывают исходные.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disableCopy?: boolean = false`}),` — Запрещает глубокое копирование `,c.jsx(t.code,{children:`target`}),` (используется внутри рекурсии для исключения повторного клонирования, либо внешне для обновления локального объекта-аккумулятора на месте).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`<I = unknown>`}),` — Тип значения элементов.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`ObjectItem<I>`}),` — Новый объединенный объект без мутации исходного `,c.jsx(t.code,{children:`target`}),` (либо обновленную ссылку на `,c.jsx(t.code,{children:`target`}),`, если `,c.jsx(t.code,{children:`disableCopy`}),` равен `,c.jsx(t.code,{children:`true`}),`). Если `,c.jsx(t.code,{children:`target`}),` не является объектом, возвращает копию `,c.jsx(t.code,{children:`replacement`}),` (если это объект) или `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { replaceRecursive } from '@dxtmisha/functional-basic'

const target = { a: [1, 2], b: { x: 1 } }
const source = { a: [2, 3], b: { y: 2 } }

console.log(replaceRecursive(target, source))
// { a: [1, 2, 3], b: { x: 1, y: 2 } }

console.log(replaceRecursive(target, source, false))
// { a: [2, 3], b: { x: 1, y: 2 } }

// Слияние на месте в локальный аккумулятор без клонирования target
const accumulator: Record<string, unknown> = { count: 1 }
replaceRecursive(accumulator, { active: true }, true, true)
// accumulator -> { count: 1, active: true }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};