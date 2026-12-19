import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/intersectKey - Пересечение объектов по ключам`}),`
`,c.jsx(n.h1,{id:`intersectkey`,children:c.jsx(n.code,{children:`intersectKey`})}),`
`,c.jsxs(n.p,{children:[`Анализирует два объекта или массива и возвращает новый обычный объект с общими ключами `,c.jsx(n.code,{children:`data`}),` и собственных свойств `,c.jsx(n.code,{children:`comparison`}),` (проверка через `,c.jsx(n.code,{children:`hasKey`}),`). Значения берутся из `,c.jsx(n.code,{children:`data`}),`. Для объектов перебираются собственные перечисляемые строковые ключи, для массивов — числовые индексы. Унаследованные свойства `,c.jsx(n.code,{children:`comparison`}),`, например методы массива, не совпадают.`]}),`
`,c.jsxs(n.p,{children:[`Ключи `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),` и `,c.jsx(n.code,{children:`prototype`}),` всегда исключаются, даже когда оба аргумента содержат их как собственные свойства. Это предотвращает изменение прототипа результата при копировании `,c.jsx(n.code,{children:`__proto__`}),`. Остальные собственные ключи, например `,c.jsx(n.code,{children:`toString`}),` и `,c.jsx(n.code,{children:`valueOf`}),`, поддерживаются. Копирование значений поверхностное, включая `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:`Функция полезна для фильтрации данных по разрешенному списку свойств или для синхронизации моделей.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: T | null`}),` — Исходная запись или изменяемый/readonly-массив, из которого берутся значения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`comparison?: C | null`}),` — Запись или изменяемый/readonly-массив, собственные ключи которого проверяются.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
Новый обычный объект, никогда не массив. Отсутствующие или nullish-аргументы дают `,c.jsx(n.code,{children:`{}`}),`. Ограничения generic-параметров принимают записи и readonly-массивы; примитивы остаются вне TypeScript-контракта.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data`}),` — массив: `,c.jsx(n.code,{children:`Partial<Record<number, T[number]>>`}),`, без методов массива и `,c.jsx(n.code,{children:`length`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data`}),` — запись, `,c.jsx(n.code,{children:`comparison`}),` — массив: `,c.jsx(n.code,{children:`Partial<Pick<T, Extract<keyof T, keyof C>>>`}),`, поскольку свойство может быть унаследованным, а не собственным свойством массива.`]}),`
`,c.jsxs(n.li,{children:[`Оба аргумента — записи: `,c.jsx(n.code,{children:`Pick<T, Extract<keyof T, keyof C>>`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { intersectKey } from '@dxtmisha/functional-basic'

const inputData = { id: 1, name: 'John', age: 30, _internalToken: 'xyz' }
const allowedSchema = { id: null, name: null, role: null }

// Возвратит только ключи из inputData, которые есть в allowedSchema
const result = intersectKey(inputData, allowedSchema)
console.log(result) // { id: 1, name: 'John' }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};