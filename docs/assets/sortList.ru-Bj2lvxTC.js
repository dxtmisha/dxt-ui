import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Массивы и коллекции/sortList - Мультиколоночная сортировка массива`}),`
`,c.jsx(n.h1,{id:`sortlist`,children:c.jsx(n.code,{children:`sortList`})}),`
`,c.jsxs(n.p,{children:[`Утилита для сортировки массива объектов или элементов по одному или нескольким путям свойств колонок, направлениям (`,c.jsx(n.code,{children:`'asc'`}),` или `,c.jsx(n.code,{children:`'desc'`}),`) или пользовательской функции сравнения. Выполняет локализованное сравнение строк с помощью кэшированного `,c.jsx(n.code,{children:`Intl.Collator`}),` с параметрами числовой сортировки и нечувствительности к регистру, корректно сортирует числа, даты, булевы значения, а также помещает значения `,c.jsx(n.code,{children:`null`}),` и `,c.jsx(n.code,{children:`undefined`}),` в конец отсортированного списка.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list?: T[] | null`}),` — Входной массив элементов для сортировки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sortColumns?: SortColumnItem[] | null`}),` — Массив спецификаций сортировки колонок `,c.jsx(n.code,{children:`{ column: string, dir: SortDir }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`customSort?: SortFunction<T> | null`}),` — Необязательная пользовательская функция сравнения.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`T[]`}),` — Новый отсортированный массив элементов (всегда возвращается новая поверхностная копия).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { sortList } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};