import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/intersectKey - Пересечение объектов по ключам`}),`
`,c.jsx(t.h1,{id:`intersectkey`,children:c.jsx(t.code,{children:`intersectKey`})}),`
`,c.jsxs(t.p,{children:[`Анализирует два объекта или массива и возвращает новый обычный объект с общими ключами `,c.jsx(t.code,{children:`data`}),` и собственных свойств `,c.jsx(t.code,{children:`comparison`}),` (проверка через `,c.jsx(t.code,{children:`hasKey`}),`). Значения берутся из `,c.jsx(t.code,{children:`data`}),`. Для объектов перебираются собственные перечисляемые строковые ключи, для массивов — числовые индексы. Унаследованные свойства `,c.jsx(t.code,{children:`comparison`}),`, например методы массива, не совпадают.`]}),`
`,c.jsxs(t.p,{children:[`Ключи `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),` и `,c.jsx(t.code,{children:`prototype`}),` всегда исключаются, даже когда оба аргумента содержат их как собственные свойства. Это предотвращает изменение прототипа результата при копировании `,c.jsx(t.code,{children:`__proto__`}),`. Остальные собственные ключи, например `,c.jsx(t.code,{children:`toString`}),` и `,c.jsx(t.code,{children:`valueOf`}),`, поддерживаются. Копирование значений поверхностное, включая `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:`Функция полезна для фильтрации данных по разрешенному списку свойств или для синхронизации моделей.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: T | null`}),` — Исходная запись или изменяемый/readonly-массив, из которого берутся значения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`comparison?: C | null`}),` — Запись или изменяемый/readonly-массив, собственные ключи которого проверяются.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
Новый обычный объект, никогда не массив. Отсутствующие или nullish-аргументы дают `,c.jsx(t.code,{children:`{}`}),`. Ограничения generic-параметров принимают записи и readonly-массивы; примитивы остаются вне TypeScript-контракта.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data`}),` — массив: `,c.jsx(t.code,{children:`Partial<Record<number, T[number]>>`}),`, без методов массива и `,c.jsx(t.code,{children:`length`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data`}),` — запись, `,c.jsx(t.code,{children:`comparison`}),` — массив: `,c.jsx(t.code,{children:`Partial<Pick<T, Extract<keyof T, keyof C>>>`}),`, поскольку свойство может быть унаследованным, а не собственным свойством массива.`]}),`
`,c.jsxs(t.li,{children:[`Оба аргумента — записи: `,c.jsx(t.code,{children:`Pick<T, Extract<keyof T, keyof C>>`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { intersectKey } from '@dxtmisha/functional-basic'

const inputData = { id: 1, name: 'John', age: 30, _internalToken: 'xyz' }
const allowedSchema = { id: null, name: null, role: null }

// Возвратит только ключи из inputData, которые есть в allowedSchema
const result = intersectKey(inputData, allowedSchema)
console.log(result) // { id: 1, name: 'John' }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};