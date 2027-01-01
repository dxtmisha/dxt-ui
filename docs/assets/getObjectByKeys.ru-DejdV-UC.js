import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/getObjectByKeys - Объект по списку ключей`}),`
`,c.jsx(t.h1,{id:`getobjectbykeys`,children:c.jsx(t.code,{children:`getObjectByKeys`})}),`
`,c.jsxs(t.p,{children:[`Создает и возвращает новый объект, в который копируются только собственные свойства (`,c.jsx(t.code,{children:`hasKey`}),`) с указанными ключами из исходного объекта. Ключи прототипа (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`), отсутствующие свойства и свойства со значением `,c.jsx(t.code,{children:`undefined`}),` игнорируются при копировании.`]}),`
`,c.jsxs(t.p,{children:[`Nullish-данные или пропущенный, nullish либо пустой список ключей дают `,c.jsx(t.code,{children:`{}`}),`. Копирование поверхностное: ссылки на вложенные объекты и массивы сохраняются. Символьные ключи можно выбрать явно.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: T | null`}),` — Исходный объект с данными (где `,c.jsx(t.code,{children:`T extends Record<string, unknown>`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`keys?: readonly K[] | null`}),` — Массив ключей, которые необходимо извлечь (где `,c.jsx(t.code,{children:`K extends keyof T`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`Pick<T, K>`}),` — Новый объект, содержащий только найденные собственные свойства со значениями, отличными от `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getObjectByKeys } from '@dxtmisha/functional-basic'

const user = {
  id: 1,
  name: 'Ivan',
  role: 'admin',
  age: undefined, // undefined пропускаются
  active: true
}

const result = getObjectByKeys(user, ['id', 'name', 'age'])
console.log(result) // { id: 1, name: 'Ivan' }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};