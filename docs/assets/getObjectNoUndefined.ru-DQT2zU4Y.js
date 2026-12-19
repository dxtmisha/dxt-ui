import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/getObjectNoUndefined - Удаление свойств со значением-исключением`}),`
`,c.jsx(n.h1,{id:`getobjectnoundefined`,children:c.jsx(n.code,{children:`getObjectNoUndefined`})}),`
`,c.jsxs(n.p,{children:[`Создаёт и возвращает новый объект с собственными перечисляемыми строковыми свойствами, значения которых не совпадают со значением-исключением. По умолчанию исключается `,c.jsx(n.code,{children:`undefined`}),`. `,c.jsx(n.code,{children:`NaN`}),` совпадает с `,c.jsx(n.code,{children:`NaN`}),`; положительный и отрицательный ноль считаются равными.`]}),`
`,c.jsx(n.p,{children:`Функция полезна для очистки данных перед отправкой на сервер или для нормализации объектов. При передаче массива индексы будут преобразованы в строковые ключи результирующего объекта.`}),`
`,c.jsxs(n.p,{children:[`Зарезервированные ключи `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),` и `,c.jsx(n.code,{children:`prototype`}),` всегда исключаются для защиты прототипа результата. Пропущенное, nullish-значение или значение не объектного типа даёт пустой обычный объект. Фильтрация поверхностная и сохраняет вложенные ссылки.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: T`}),` — Исходное значение; поддерживаются объекты и readonly-массивы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exception?: unknown`}),` — (Необязательно) Значение, свойства с которым будут исключены (сравнивается через `,c.jsx(n.code,{children:`Object.is`}),` и строгое неравенство). По умолчанию равно `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`R`}),` — Новый объект без зарезервированных ключей и совпадающих значений. По умолчанию для массивов выводится `,c.jsx(n.code,{children:`Record<number, V>`}),`, для входных записей сохраняется `,c.jsx(n.code,{children:`T`}),`, для остальных значений выводится `,c.jsx(n.code,{children:`Record<PropertyKey, unknown>`}),`. Результат всегда объект, в том числе при передаче массива.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getObjectNoUndefined } from '@dxtmisha/functional-basic'

const user = {
  name: 'John',
  age: 25,
  description: undefined, // Будет удалено (по умолчанию)
  status: 'guest'
}

console.log(getObjectNoUndefined(user)) 
// { name: 'John', age: 25, status: 'guest' }

// Удалить свойства со значением 'guest'
console.log(getObjectNoUndefined(user, 'guest'))
// { name: 'John', age: 25, description: undefined }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};