import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/getObjectOrNone - Гарантированный возврат объекта`}),`
`,c.jsx(n.h1,{id:`getobjectornone`,children:c.jsx(n.code,{children:`getObjectOrNone`})}),`
`,c.jsxs(n.p,{children:[`Утилита возвращает объект, не являющийся массивом, без изменений с сохранением ссылки. Принимаются пустые объекты, объекты с null-прототипом и экземпляры классов, например `,c.jsx(n.code,{children:`Date`}),`. Для массивов, функций, примитивов, null, undefined и пропущенного аргумента каждый вызов создаёт новый пустой объект `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T`}),` — Любое значение, которое предполагается быть объектом.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`ObjectOrNoneReturn<T>`}),` — Сохраняет `,c.jsx(n.code,{children:`T & Record<string, unknown>`}),` для входного объекта, не являющегося массивом. Для массивов, функций, примитивов, nullish-значений и пропущенного аргумента используется `,c.jsx(n.code,{children:`Record<string, unknown>`}),`, поэтому методы отклонённого значения не объявляются вызываемыми методами результата. Для union-входа сохраняются оба варианта: исходный объект и пустой объект. Во время выполнения возвращается исходный объект, не являющийся массивом, или новый пустой объект `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getObjectOrNone } from '@dxtmisha/functional-basic'

// Успешный возврат объекта
console.log(getObjectOrNone({ name: 'Admin' })) // { name: 'Admin' }

// Массив — не подходящий тип объекта, вернется {}
console.log(getObjectOrNone([1, 2, 3])) // {}

// Примитивы и null возвращают {}
console.log(getObjectOrNone(null)) // {}
console.log(getObjectOrNone('строка')) // {}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};