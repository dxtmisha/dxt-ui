import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/getObjectOrNone - Гарантированный возврат объекта`}),`
`,c.jsx(t.h1,{id:`getobjectornone`,children:c.jsx(t.code,{children:`getObjectOrNone`})}),`
`,c.jsxs(t.p,{children:[`Утилита возвращает объект, не являющийся массивом, без изменений с сохранением ссылки. Принимаются пустые объекты, объекты с null-прототипом и экземпляры классов, например `,c.jsx(t.code,{children:`Date`}),`. Для массивов, функций, примитивов, null, undefined и пропущенного аргумента каждый вызов создаёт новый пустой объект `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T`}),` — Любое значение, которое предполагается быть объектом.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`ObjectOrNoneReturn<T>`}),` — Сохраняет `,c.jsx(t.code,{children:`T & Record<string, unknown>`}),` для входного объекта, не являющегося массивом. Для массивов, функций, примитивов, nullish-значений и пропущенного аргумента используется `,c.jsx(t.code,{children:`Record<string, unknown>`}),`, поэтому методы отклонённого значения не объявляются вызываемыми методами результата. Для union-входа сохраняются оба варианта: исходный объект и пустой объект. Во время выполнения возвращается исходный объект, не являющийся массивом, или новый пустой объект `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getObjectOrNone } from '@dxtmisha/functional-basic'

// Успешный возврат объекта
console.log(getObjectOrNone({ name: 'Admin' })) // { name: 'Admin' }

// Массив — не подходящий тип объекта, вернется {}
console.log(getObjectOrNone([1, 2, 3])) // {}

// Примитивы и null возвращают {}
console.log(getObjectOrNone(null)) // {}
console.log(getObjectOrNone('строка')) // {}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};