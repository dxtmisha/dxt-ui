import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/getItemByPath - Доступ к вложенному свойству`}),`
`,c.jsx(n.h1,{id:`getitembypath`,children:c.jsx(n.code,{children:`getItemByPath`})}),`
`,c.jsxs(n.p,{children:[`Утилита, которая безопасно извлекает значение из глубоко вложенного объекта, используя строку с путем, где уровни вложенности разделены точкой (`,c.jsx(n.code,{children:`.`}),`). Если свойство на любом из этапов не найдено, функция изящно вернёт `,c.jsx(n.code,{children:`undefined`}),` (избегая ошибки `,c.jsx(n.em,{children:`Cannot read properties of undefined`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Примечание:`}),` Функция позволяет передать обобщенный тип возвращаемого значения `,c.jsx(n.code,{children:`R`}),` (по умолчанию `,c.jsx(n.code,{children:`string`}),`). При доступе к массиву в качестве ключа можно указывать строковый индекс (`,c.jsx(n.code,{children:`"list.0.name"`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: T | null | undefined`}),` — Целевой объект (`,c.jsx(n.code,{children:`T extends Record<string, unknown>`}),`), в котором осуществляется поиск.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string`}),` — Путь к свойству, разделенный точками (например, `,c.jsx(n.code,{children:`"user.address.city"`}),` или `,c.jsx(n.code,{children:`"list.1.id"`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`R | undefined`}),` — Значение целевого свойства (типа `,c.jsx(n.code,{children:`R`}),`), либо `,c.jsx(n.code,{children:`undefined`}),`, если свойство или промежуточный шаг отсутствует.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getItemByPath } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};