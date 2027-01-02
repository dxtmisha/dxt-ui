import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/getObjectNoUndefined - Удаление свойств со значением-исключением`}),`
`,c.jsx(t.h1,{id:`getobjectnoundefined`,children:c.jsx(t.code,{children:`getObjectNoUndefined`})}),`
`,c.jsxs(t.p,{children:[`Создаёт и возвращает новый объект с собственными перечисляемыми строковыми свойствами, значения которых не совпадают со значением-исключением. По умолчанию исключается `,c.jsx(t.code,{children:`undefined`}),`. `,c.jsx(t.code,{children:`NaN`}),` совпадает с `,c.jsx(t.code,{children:`NaN`}),`; положительный и отрицательный ноль считаются равными.`]}),`
`,c.jsx(t.p,{children:`Функция полезна для очистки данных перед отправкой на сервер или для нормализации объектов. При передаче массива индексы будут преобразованы в строковые ключи результирующего объекта.`}),`
`,c.jsxs(t.p,{children:[`Зарезервированные ключи `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),` и `,c.jsx(t.code,{children:`prototype`}),` всегда исключаются для защиты прототипа результата. Пропущенное, nullish-значение или значение не объектного типа даёт пустой обычный объект. Фильтрация поверхностная и сохраняет вложенные ссылки.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: T`}),` — Исходное значение; поддерживаются объекты и readonly-массивы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exception?: unknown`}),` — (Необязательно) Значение, свойства с которым будут исключены (сравнивается через `,c.jsx(t.code,{children:`Object.is`}),` и строгое неравенство). По умолчанию равно `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`R`}),` — Новый объект без зарезервированных ключей и совпадающих значений. По умолчанию для массивов выводится `,c.jsx(t.code,{children:`Record<number, V>`}),`, для входных записей сохраняется `,c.jsx(t.code,{children:`T`}),`, для остальных значений выводится `,c.jsx(t.code,{children:`Record<PropertyKey, unknown>`}),`. Результат всегда объект, в том числе при передаче массива.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getObjectNoUndefined } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};