import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Массивы и коллекции/sortList - Мультиколоночная сортировка массива`}),`
`,c.jsx(t.h1,{id:`sortlist`,children:c.jsx(t.code,{children:`sortList`})}),`
`,c.jsxs(t.p,{children:[`Утилита для сортировки массива объектов или элементов по одному или нескольким путям свойств колонок, направлениям (`,c.jsx(t.code,{children:`'asc'`}),` или `,c.jsx(t.code,{children:`'desc'`}),`) или пользовательской функции сравнения. Выполняет локализованное сравнение строк с помощью кэшированного `,c.jsx(t.code,{children:`Intl.Collator`}),` с параметрами числовой сортировки и нечувствительности к регистру, корректно сортирует числа, даты, булевы значения, а также помещает значения `,c.jsx(t.code,{children:`null`}),` и `,c.jsx(t.code,{children:`undefined`}),` в конец отсортированного списка.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list?: T[] | null`}),` — Входной массив элементов для сортировки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sortColumns?: SortColumnItem[] | null`}),` — Массив спецификаций сортировки колонок `,c.jsx(t.code,{children:`{ column: string, dir: SortDir }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`customSort?: SortFunction<T> | null`}),` — Необязательная пользовательская функция сравнения.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`T[]`}),` — Новый отсортированный массив элементов (всегда возвращается новая поверхностная копия).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { sortList } from '@dxtmisha/functional-basic'

const users = [
  { id: 3, category: 'A', name: 'Чарли', age: 30, createdAt: new Date('2023-01-01') },
  { id: 1, category: 'B', name: 'Алиса', age: 25, createdAt: new Date('2024-05-15') },
  { id: 4, category: 'A', name: 'Алиса', age: 20, createdAt: new Date('2023-08-10') },
  { id: 2, category: 'B', name: 'Боб', age: 35, createdAt: new Date('2022-12-01') }
]

// Сортировка по категории по возрастанию, затем по возрасту по убыванию
const sorted = sortList(users, [
  { column: 'category', dir: 'asc' },
  { column: 'age', dir: 'desc' }
])

console.log(sorted.map(user => user.id)) // [3, 4, 2, 1]
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};