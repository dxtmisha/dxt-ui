import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/getItemByPath - Доступ к вложенному свойству`}),`
`,c.jsx(t.h1,{id:`getitembypath`,children:c.jsx(t.code,{children:`getItemByPath`})}),`
`,c.jsxs(t.p,{children:[`Утилита, которая безопасно извлекает значение из глубоко вложенного объекта, используя строку с путем, где уровни вложенности разделены точкой (`,c.jsx(t.code,{children:`.`}),`). Если свойство на любом из этапов не найдено, функция изящно вернёт `,c.jsx(t.code,{children:`undefined`}),` (избегая ошибки `,c.jsx(t.em,{children:`Cannot read properties of undefined`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Примечание:`}),` Функция позволяет передать обобщенный тип возвращаемого значения `,c.jsx(t.code,{children:`R`}),` (по умолчанию `,c.jsx(t.code,{children:`string`}),`). При доступе к массиву в качестве ключа можно указывать строковый индекс (`,c.jsx(t.code,{children:`"list.0.name"`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: T | null | undefined`}),` — Целевой объект (`,c.jsx(t.code,{children:`T extends Record<string, unknown>`}),`), в котором осуществляется поиск.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string`}),` — Путь к свойству, разделенный точками (например, `,c.jsx(t.code,{children:`"user.address.city"`}),` или `,c.jsx(t.code,{children:`"list.1.id"`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`R | undefined`}),` — Значение целевого свойства (типа `,c.jsx(t.code,{children:`R`}),`), либо `,c.jsx(t.code,{children:`undefined`}),`, если свойство или промежуточный шаг отсутствует.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getItemByPath } from '@dxtmisha/functional-basic'

const data = {
  profile: {
    details: {
      bio: 'Разработчик интерфейсов'
    }
  },
  roles: ['admin', 'manager']
}

// Успешный доступ
console.log(getItemByPath(data, 'profile.details.bio')) // 'Разработчик интерфейсов'

// Доступ к массиву по индексу (написанному строкой)
console.log(getItemByPath(data, 'roles.0')) // 'admin'

// Безопасное падение на несуществующее свойство
console.log(getItemByPath(data, 'profile.missing.key')) // undefined
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};