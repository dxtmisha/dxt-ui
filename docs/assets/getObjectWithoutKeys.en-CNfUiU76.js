import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Objects/getObjectWithoutKeys - Object without specified keys`}),`
`,c.jsx(t.h1,{id:`getobjectwithoutkeys`,children:c.jsx(t.code,{children:`getObjectWithoutKeys`})}),`
`,c.jsxs(t.p,{children:[`Creates and returns a new shallow object excluding properties whose keys match any entry in `,c.jsx(t.code,{children:`keys`}),` in either `,c.jsx(t.strong,{children:c.jsx(t.code,{children:`camelCase`})}),` or `,c.jsx(t.strong,{children:c.jsx(t.code,{children:`kebab-case`})}),` format. Each key in `,c.jsx(t.code,{children:`keys`}),` is converted once via `,c.jsx(t.code,{children:`toCamelCase`}),` and `,c.jsx(t.code,{children:`toKebabCase`}),` into a `,c.jsx(t.code,{children:`Set`}),` for `,c.jsx(t.code,{children:`O(1)`}),` lookup while copying own enumerable properties from `,c.jsx(t.code,{children:`data`}),`.`]}),`
`,c.jsxs(t.p,{children:[`When `,c.jsx(t.code,{children:`data`}),` is not a plain object (`,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),`, array, or primitive), `,c.jsx(t.code,{children:`{}`}),` is returned. When `,c.jsx(t.code,{children:`keys`}),` is omitted, `,c.jsx(t.code,{children:`null`}),`, or empty, a shallow copy `,c.jsx(t.code,{children:`{ ...data }`}),` is returned immediately. During filtering, prototype pollution keys (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`) are excluded via `,c.jsx(t.code,{children:`isPrototypeKey`}),`, while valid falsy values (`,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`''`}),`, `,c.jsx(t.code,{children:`NaN`}),`) on remaining properties are preserved and nested references stay untouched.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: (T extends readonly unknown[] ? never : T) | null`}),` — The source object containing the initial properties.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`keys?: readonly (string | number)[] | null`}),` — A list of keys to exclude; each entry is coerced to a string and matched in both `,c.jsx(t.code,{children:`camelCase`}),` and `,c.jsx(t.code,{children:`kebab-case`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`T extends object = Record<string, unknown>`}),` — Source object type (supports both `,c.jsx(t.code,{children:`Record`}),` types and TypeScript `,c.jsx(t.code,{children:`interface`}),` declarations without index signatures; arrays are rejected at the type level).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`Partial<T>`}),` — A new shallow object containing own enumerable properties from `,c.jsx(t.code,{children:`data`}),` except excluded and prototype keys.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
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

// Works identically with kebab-case or snake_case input keys
const sameResult = getObjectWithoutKeys(attrs, ['input-attrs', 'field_attrs'])
console.log(sameResult) // { id: 'root-id', class: 'root-class' }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};