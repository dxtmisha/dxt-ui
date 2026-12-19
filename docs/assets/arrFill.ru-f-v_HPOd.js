import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/functional-basic/Functions/Массивы и коллекции/arrFill - Создание массива, заполненного значением`}),`
`,l.jsx(n.h1,{id:`arrfill`,children:l.jsx(n.code,{children:`arrFill`})}),`
`,l.jsx(n.p,{children:`Высокопроизводительная утилита для создания и возврата плотного массива заданного размера, заполненного одинаковыми значениями или ссылками.`}),`
`,l.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Быстрое нативное выделение $O(n)$`}),` — Использует встроенный движковый метод `,l.jsx(n.code,{children:`Array(count).fill(value)`}),` для мгновенного непрерывного выделения памяти и наполнения массива на уровне ядра JS.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Гарантия плотного массива (Dense Array)`}),` — В отличие от вызова `,l.jsx(n.code,{children:`new Array(count)`}),`, создающего разреженный массив с пустыми слотами («дырами»), которые пропускаются при обходе, `,l.jsx(n.code,{children:`arrFill`}),` формирует плотный массив, где каждый элемент гарантированно обрабатывается методами `,l.jsx(n.code,{children:`.map()`}),`, `,l.jsx(n.code,{children:`.filter()`}),`, `,l.jsx(n.code,{children:`.forEach()`}),` и циклом `,l.jsx(n.code,{children:`for...of`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Семантика совместного использования ссылок (Reference Sharing)`}),` — При передаче сложных типов (объектов, массивов, функций) каждый слот ссылается на один и тот же исходный экземпляр, что минимизирует расход памяти при создании скелетонов, заглушек и неизменяемых списков по умолчанию.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Строгая типизация TypeScript`}),` — Сохраняет исходный обобщенный тип `,l.jsx(n.code,{children:`T`}),`, возвращая строго типизированный массив `,l.jsx(n.code,{children:`T[]`}),` без расширения типов и необходимости явного приведения `,l.jsx(n.code,{children:`as`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Корректная обработка граничных условий`}),` — Возвращает пустой массив `,l.jsx(n.code,{children:`[]`}),` при `,l.jsx(n.code,{children:`count === 0`}),`, а при передаче недопустимой длины (отрицательные числа, дроби, `,l.jsx(n.code,{children:`NaN`}),`, `,l.jsx(n.code,{children:`Infinity`}),`) строго следует спецификации ECMAScript и генерирует нативную ошибку `,l.jsx(n.code,{children:`RangeError`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Изоморфность и SSR`}),` — Чистая функция без побочных эффектов, не зависящая от окружения браузера и полностью совместимая с серверным рендерингом (SSR/SSG).`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`value: T`}),` — Значение или ссылка на объект, которым заполняется каждый элемент массива.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`count: number`}),` — Количество элементов в создаваемом массиве.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`T[]`}),` — Плотный массив длиной `,l.jsx(n.code,{children:`count`}),`, каждый элемент которого равен переданному значению.`]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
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
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};