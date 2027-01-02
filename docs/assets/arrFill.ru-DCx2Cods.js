import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Массивы и коллекции/arrFill - Создание массива, заполненного значением`}),`
`,l.jsx(t.h1,{id:`arrfill`,children:l.jsx(t.code,{children:`arrFill`})}),`
`,l.jsx(t.p,{children:`Высокопроизводительная утилита для создания и возврата плотного массива заданного размера, заполненного одинаковыми значениями или ссылками.`}),`
`,l.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Быстрое нативное выделение $O(n)$`}),` — Использует встроенный движковый метод `,l.jsx(t.code,{children:`Array(count).fill(value)`}),` для мгновенного непрерывного выделения памяти и наполнения массива на уровне ядра JS.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Гарантия плотного массива (Dense Array)`}),` — В отличие от вызова `,l.jsx(t.code,{children:`new Array(count)`}),`, создающего разреженный массив с пустыми слотами («дырами»), которые пропускаются при обходе, `,l.jsx(t.code,{children:`arrFill`}),` формирует плотный массив, где каждый элемент гарантированно обрабатывается методами `,l.jsx(t.code,{children:`.map()`}),`, `,l.jsx(t.code,{children:`.filter()`}),`, `,l.jsx(t.code,{children:`.forEach()`}),` и циклом `,l.jsx(t.code,{children:`for...of`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Семантика совместного использования ссылок (Reference Sharing)`}),` — При передаче сложных типов (объектов, массивов, функций) каждый слот ссылается на один и тот же исходный экземпляр, что минимизирует расход памяти при создании скелетонов, заглушек и неизменяемых списков по умолчанию.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Строгая типизация TypeScript`}),` — Сохраняет исходный обобщенный тип `,l.jsx(t.code,{children:`T`}),`, возвращая строго типизированный массив `,l.jsx(t.code,{children:`T[]`}),` без расширения типов и необходимости явного приведения `,l.jsx(t.code,{children:`as`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Корректная обработка граничных условий`}),` — Возвращает пустой массив `,l.jsx(t.code,{children:`[]`}),` при `,l.jsx(t.code,{children:`count === 0`}),`, а при передаче недопустимой длины (отрицательные числа, дроби, `,l.jsx(t.code,{children:`NaN`}),`, `,l.jsx(t.code,{children:`Infinity`}),`) строго следует спецификации ECMAScript и генерирует нативную ошибку `,l.jsx(t.code,{children:`RangeError`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Изоморфность и SSR`}),` — Чистая функция без побочных эффектов, не зависящая от окружения браузера и полностью совместимая с серверным рендерингом (SSR/SSG).`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value: T`}),` — Значение или ссылка на объект, которым заполняется каждый элемент массива.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`count: number`}),` — Количество элементов в создаваемом массиве.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`T[]`}),` — Плотный массив длиной `,l.jsx(t.code,{children:`count`}),`, каждый элемент которого равен переданному значению.`]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { arrFill } from '@dxtmisha/functional-basic'

// 1. Примитивные значения (строки, числа, булевы значения)
const tags = arrFill('badge', 3)
console.log(tags) // ['badge', 'badge', 'badge']

const counters = arrFill(0, 4)
console.log(counters) // [0, 0, 0, 0]

const flags = arrFill(false, 2)
console.log(flags) // [false, false]

// 2. Создание заглушек для скелетонов загрузки
const skeletonItems = arrFill({ loading: true }, 5)
console.log(skeletonItems.length) // 5

// 3. Плотный массив и итерация
const denseArray = arrFill('item', 3)
const mapped = denseArray.map((item, index) => \`\${item}-\${index}\`)
console.log(mapped) // ['item-0', 'item-1', 'item-2']

// 4. Разделение ссылок на объекты
const initialConfig = { theme: 'dark' }
const configList = arrFill(initialConfig, 2)
console.log(configList[0] === configList[1]) // true (одна и та же ссылка)

// 5. Граничные значения
const emptyList = arrFill('none', 0)
console.log(emptyList) // []
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};