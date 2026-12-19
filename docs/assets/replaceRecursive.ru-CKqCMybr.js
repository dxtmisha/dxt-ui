import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/replaceRecursive - Рекурсивное слияние объектов или массивов`}),`
`,c.jsx(n.h1,{id:`replacerecursive`,children:c.jsx(n.code,{children:`replaceRecursive`})}),`
`,c.jsxs(n.p,{children:[`Выполняет глубокое (рекурсивное) слияние целевого объекта с данными из объекта или массива замены. При включенном параметре `,c.jsx(n.code,{children:`isMerge`}),` (по умолчанию `,c.jsx(n.code,{children:`true`}),`) массивы по совпадающим ключам объединяются с удалением дубликатов через `,c.jsx(n.code,{children:`uniqueArray`}),`, в противном случае массивы из `,c.jsx(n.code,{children:`replacement`}),` перезаписывают исходные.`]}),`
`,c.jsxs(n.p,{children:[`Включает встроенную защиту от `,c.jsx(n.strong,{children:`Prototype Pollution`}),` через `,c.jsx(n.code,{children:`forOwn`}),` (`,c.jsx(n.code,{children:`isPrototypeKey`}),`), автоматически пропуская опасные ключи (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`) при обходе.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внимание:`}),` Этот метод предназначен исключительно для обработки простых JSON-подобных объектов и массивов (таких как данные, полученные через API или файлы конфигураций); экземпляры встроенных классов (`,c.jsx(n.code,{children:`Date`}),`, `,c.jsx(n.code,{children:`RegExp`}),`, `,c.jsx(n.code,{children:`Map`}),`, `,c.jsx(n.code,{children:`Set`}),`) и функции не поддерживаются.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`target?: ObjectItem<I> | null`}),` — Целевой объект, элементы которого будут заменены или объединены.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replacement?: ObjectOrArray<I> | readonly I[] | null`}),` — Объект или массив (включая `,c.jsx(n.code,{children:`readonly`}),`-коллекции), из которого извлекаются элементы для замены.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isMerge?: boolean = true`}),` — Флаг слияния одноименных массивов без дубликатов (по умолчанию `,c.jsx(n.code,{children:`true`}),`). При `,c.jsx(n.code,{children:`false`}),` массивы из `,c.jsx(n.code,{children:`replacement`}),` полностью перезаписывают исходные.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disableCopy?: boolean = false`}),` — Запрещает глубокое копирование `,c.jsx(n.code,{children:`target`}),` (используется внутри рекурсии для исключения повторного клонирования, либо внешне для обновления локального объекта-аккумулятора на месте).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`<I = unknown>`}),` — Тип значения элементов.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`ObjectItem<I>`}),` — Новый объединенный объект без мутации исходного `,c.jsx(n.code,{children:`target`}),` (либо обновленную ссылку на `,c.jsx(n.code,{children:`target`}),`, если `,c.jsx(n.code,{children:`disableCopy`}),` равен `,c.jsx(n.code,{children:`true`}),`). Если `,c.jsx(n.code,{children:`target`}),` не является объектом, возвращает копию `,c.jsx(n.code,{children:`replacement`}),` (если это объект) или `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { replaceRecursive } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};