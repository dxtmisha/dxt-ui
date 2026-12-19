import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/getObjectByKeys - Объект по списку ключей`}),`
`,c.jsx(n.h1,{id:`getobjectbykeys`,children:c.jsx(n.code,{children:`getObjectByKeys`})}),`
`,c.jsxs(n.p,{children:[`Создает и возвращает новый объект, в который копируются только собственные свойства (`,c.jsx(n.code,{children:`hasKey`}),`) с указанными ключами из исходного объекта. Ключи прототипа (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`), отсутствующие свойства и свойства со значением `,c.jsx(n.code,{children:`undefined`}),` игнорируются при копировании.`]}),`
`,c.jsxs(n.p,{children:[`Nullish-данные или пропущенный, nullish либо пустой список ключей дают `,c.jsx(n.code,{children:`{}`}),`. Копирование поверхностное: ссылки на вложенные объекты и массивы сохраняются. Символьные ключи можно выбрать явно.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: T | null`}),` — Исходный объект с данными (где `,c.jsx(n.code,{children:`T extends Record<string, unknown>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`keys?: readonly K[] | null`}),` — Массив ключей, которые необходимо извлечь (где `,c.jsx(n.code,{children:`K extends keyof T`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`Pick<T, K>`}),` — Новый объект, содержащий только найденные собственные свойства со значениями, отличными от `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getObjectByKeys } from '@dxtmisha/functional-basic'

const user = {
  id: 1,
  name: 'Ivan',
  role: 'admin',
  age: undefined, // undefined пропускаются
  active: true
}

const result = getObjectByKeys(user, ['id', 'name', 'age'])
console.log(result) // { id: 1, name: 'Ivan' }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};