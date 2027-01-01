import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/getObjectOrNone - Гарантированный возврат объекта`}),`
`,c.jsx(r.h1,{id:`getobjectornone`,children:c.jsx(r.code,{children:`getObjectOrNone`})}),`
`,c.jsxs(r.p,{children:[`Утилита возвращает объект, не являющийся массивом, без изменений с сохранением ссылки. Принимаются пустые объекты, объекты с null-прототипом и экземпляры классов, например `,c.jsx(r.code,{children:`Date`}),`. Для массивов, функций, примитивов, null, undefined и пропущенного аргумента каждый вызов создаёт новый пустой объект `,c.jsx(r.code,{children:`{}`}),`.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`value?: T`}),` — Любое значение, которое предполагается быть объектом.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),`
`,c.jsx(r.code,{children:`ObjectOrNoneReturn<T>`}),` — Сохраняет `,c.jsx(r.code,{children:`T & Record<string, unknown>`}),` для входного объекта, не являющегося массивом. Для массивов, функций, примитивов, nullish-значений и пропущенного аргумента используется `,c.jsx(r.code,{children:`Record<string, unknown>`}),`, поэтому методы отклонённого значения не объявляются вызываемыми методами результата. Для union-входа сохраняются оба варианта: исходный объект и пустой объект. Во время выполнения возвращается исходный объект, не являющийся массивом, или новый пустой объект `,c.jsx(r.code,{children:`{}`}),`.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getObjectOrNone } from '@dxtmisha/functional-basic'

// Успешный возврат объекта
console.log(getObjectOrNone({ name: 'Admin' })) // { name: 'Admin' }

// Массив — не подходящий тип объекта, вернется {}
console.log(getObjectOrNone([1, 2, 3])) // {}

// Примитивы и null возвращают {}
console.log(getObjectOrNone(null)) // {}
console.log(getObjectOrNone('строка')) // {}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};