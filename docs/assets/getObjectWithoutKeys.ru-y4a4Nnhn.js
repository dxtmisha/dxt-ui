import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/getObjectWithoutKeys - Объект без указанных ключей`}),`
`,c.jsx(n.h1,{id:`getobjectwithoutkeys`,children:c.jsx(n.code,{children:`getObjectWithoutKeys`})}),`
`,c.jsxs(n.p,{children:[`Создаёт и возвращает новый поверхностный объект без свойств, ключи которых совпадают с любым элементом `,c.jsx(n.code,{children:`keys`}),` в формате `,c.jsx(n.strong,{children:c.jsx(n.code,{children:`camelCase`})}),` или `,c.jsx(n.strong,{children:c.jsx(n.code,{children:`kebab-case`})}),`. Каждый ключ из `,c.jsx(n.code,{children:`keys`}),` один раз преобразуется через `,c.jsx(n.code,{children:`toCamelCase`}),` и `,c.jsx(n.code,{children:`toKebabCase`}),` и помещается в `,c.jsx(n.code,{children:`Set`}),` для поиска за `,c.jsx(n.code,{children:`O(1)`}),` при копировании собственных перечисляемых свойств из `,c.jsx(n.code,{children:`data`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Если `,c.jsx(n.code,{children:`data`}),` не является объектом (`,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),`, массив или примитив), возвращается `,c.jsx(n.code,{children:`{}`}),`. Если `,c.jsx(n.code,{children:`keys`}),` не передан, равен `,c.jsx(n.code,{children:`null`}),` или пуст, сразу возвращается поверхностная копия `,c.jsx(n.code,{children:`{ ...data }`}),`. При фильтрации ключи загрязнения прототипа (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`) исключаются через `,c.jsx(n.code,{children:`isPrototypeKey`}),`, а значения оставшихся свойств (включая `,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),`, `,c.jsx(n.code,{children:`NaN`}),`) и ссылки на вложенные объекты сохраняются.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: (T extends readonly unknown[] ? never : T) | null`}),` — Исходный объект со свойствами.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`keys?: readonly (string | number)[] | null`}),` — Список ключей для исключения; каждый элемент приводится к строке и проверяется в форматах `,c.jsx(n.code,{children:`camelCase`}),` и `,c.jsx(n.code,{children:`kebab-case`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`T extends object = Record<string, unknown>`}),` — Тип исходного объекта (поддерживает как `,c.jsx(n.code,{children:`Record`}),`, так и TypeScript `,c.jsx(n.code,{children:`interface`}),` без индексной сигнатуры; массивы запрещены на уровне типов).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`Partial<T>`}),` — Новый поверхностный объект с собственными перечисляемыми свойствами `,c.jsx(n.code,{children:`data`}),` за вычетом исключённых и прототипных ключей.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getObjectWithoutKeys } from '@dxtmisha/functional-basic'

const attrs = {
  'input-attrs': { maxlength: 10 },
  inputAttrs: { placeholder: 'Name' },
  'field-attrs': { class: 'field' },
  fieldAttrs: { id: 'field-id' },
  id: 'root-id',
  class: 'root-class'
}

const rootAttrs = getObjectWithoutKeys(attrs, ['inputAttrs', 'fieldAttrs'])
console.log(rootAttrs) // { id: 'root-id', class: 'root-class' }

// Работает аналогично с ключами в kebab-case или snake_case
const sameResult = getObjectWithoutKeys(attrs, ['input-attrs', 'field_attrs'])
console.log(sameResult) // { id: 'root-id', class: 'root-class' }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};