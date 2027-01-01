import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/getObjectWithoutKeys - Объект без указанных ключей`}),`
`,c.jsx(t.h1,{id:`getobjectwithoutkeys`,children:c.jsx(t.code,{children:`getObjectWithoutKeys`})}),`
`,c.jsxs(t.p,{children:[`Создаёт и возвращает новый поверхностный объект без свойств, ключи которых совпадают с любым элементом `,c.jsx(t.code,{children:`keys`}),` в формате `,c.jsx(t.strong,{children:c.jsx(t.code,{children:`camelCase`})}),` или `,c.jsx(t.strong,{children:c.jsx(t.code,{children:`kebab-case`})}),`. Каждый ключ из `,c.jsx(t.code,{children:`keys`}),` один раз преобразуется через `,c.jsx(t.code,{children:`toCamelCase`}),` и `,c.jsx(t.code,{children:`toKebabCase`}),` и помещается в `,c.jsx(t.code,{children:`Set`}),` для поиска за `,c.jsx(t.code,{children:`O(1)`}),` при копировании собственных перечисляемых свойств из `,c.jsx(t.code,{children:`data`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Если `,c.jsx(t.code,{children:`data`}),` не является объектом (`,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),`, массив или примитив), возвращается `,c.jsx(t.code,{children:`{}`}),`. Если `,c.jsx(t.code,{children:`keys`}),` не передан, равен `,c.jsx(t.code,{children:`null`}),` или пуст, сразу возвращается поверхностная копия `,c.jsx(t.code,{children:`{ ...data }`}),`. При фильтрации ключи загрязнения прототипа (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`) исключаются через `,c.jsx(t.code,{children:`isPrototypeKey`}),`, а значения оставшихся свойств (включая `,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`''`}),`, `,c.jsx(t.code,{children:`NaN`}),`) и ссылки на вложенные объекты сохраняются.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: (T extends readonly unknown[] ? never : T) | null`}),` — Исходный объект со свойствами.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`keys?: readonly (string | number)[] | null`}),` — Список ключей для исключения; каждый элемент приводится к строке и проверяется в форматах `,c.jsx(t.code,{children:`camelCase`}),` и `,c.jsx(t.code,{children:`kebab-case`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`T extends object = Record<string, unknown>`}),` — Тип исходного объекта (поддерживает как `,c.jsx(t.code,{children:`Record`}),`, так и TypeScript `,c.jsx(t.code,{children:`interface`}),` без индексной сигнатуры; массивы запрещены на уровне типов).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`Partial<T>`}),` — Новый поверхностный объект с собственными перечисляемыми свойствами `,c.jsx(t.code,{children:`data`}),` за вычетом исключённых и прототипных ключей.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getObjectWithoutKeys } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};