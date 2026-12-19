import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Objects/getObjectWithoutKeys - Object without specified keys`}),`
`,c.jsx(n.h1,{id:`getobjectwithoutkeys`,children:c.jsx(n.code,{children:`getObjectWithoutKeys`})}),`
`,c.jsxs(n.p,{children:[`Creates and returns a new shallow object excluding properties whose keys match any entry in `,c.jsx(n.code,{children:`keys`}),` in either `,c.jsx(n.strong,{children:c.jsx(n.code,{children:`camelCase`})}),` or `,c.jsx(n.strong,{children:c.jsx(n.code,{children:`kebab-case`})}),` format. Each key in `,c.jsx(n.code,{children:`keys`}),` is converted once via `,c.jsx(n.code,{children:`toCamelCase`}),` and `,c.jsx(n.code,{children:`toKebabCase`}),` into a `,c.jsx(n.code,{children:`Set`}),` for `,c.jsx(n.code,{children:`O(1)`}),` lookup while copying own enumerable properties from `,c.jsx(n.code,{children:`data`}),`.`]}),`
`,c.jsxs(n.p,{children:[`When `,c.jsx(n.code,{children:`data`}),` is not a plain object (`,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),`, array, or primitive), `,c.jsx(n.code,{children:`{}`}),` is returned. When `,c.jsx(n.code,{children:`keys`}),` is omitted, `,c.jsx(n.code,{children:`null`}),`, or empty, a shallow copy `,c.jsx(n.code,{children:`{ ...data }`}),` is returned immediately. During filtering, prototype pollution keys (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`) are excluded via `,c.jsx(n.code,{children:`isPrototypeKey`}),`, while valid falsy values (`,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),`, `,c.jsx(n.code,{children:`NaN`}),`) on remaining properties are preserved and nested references stay untouched.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: (T extends readonly unknown[] ? never : T) | null`}),` — The source object containing the initial properties.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`keys?: readonly (string | number)[] | null`}),` — A list of keys to exclude; each entry is coerced to a string and matched in both `,c.jsx(n.code,{children:`camelCase`}),` and `,c.jsx(n.code,{children:`kebab-case`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`T extends object = Record<string, unknown>`}),` — Source object type (supports both `,c.jsx(n.code,{children:`Record`}),` types and TypeScript `,c.jsx(n.code,{children:`interface`}),` declarations without index signatures; arrays are rejected at the type level).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`Partial<T>`}),` — A new shallow object containing own enumerable properties from `,c.jsx(n.code,{children:`data`}),` except excluded and prototype keys.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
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

// Works identically with kebab-case or snake_case input keys
const sameResult = getObjectWithoutKeys(attrs, ['input-attrs', 'field_attrs'])
console.log(sameResult) // { id: 'root-id', class: 'root-class' }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};