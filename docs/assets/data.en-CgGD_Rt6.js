import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/10. Data & Types`}),`
`,c.jsx(t.h1,{id:`data--types`,children:`Data & Types`}),`
`,c.jsxs(t.p,{children:[`A set of utilities for reliable type checking, safe data conversion, and efficient manipulation of objects and arrays. These functions help avoid `,c.jsx(t.code,{children:`undefined`}),` errors and simplify the processing of complex structures.`]}),`
`,c.jsx(t.h2,{id:`type-checking-is`,children:`Type Checking (is...)`}),`
`,c.jsx(t.p,{children:`Functions for determining the type and content of variables.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { isFilled, isObject, isFunction } from '@dxtmisha/functional-basic'

// 1. Check for content (non-empty string/array/object)
isFilled('hello') // true
isFilled([])      // false

// 2. Object check (includes arrays, excludes null)
isObject({ a: 1 }) // true
isObject([1, 2])   // true

// 3. Object check excluding arrays
isObjectNotArray({ a: 1 }) // true
isObjectNotArray([1, 2])   // false

// 4. Check if value is a function
isFunction(() => {}) // true
`})}),`
`,c.jsx(t.h2,{id:`conversion-to`,children:`Conversion (to...)`}),`
`,c.jsx(t.p,{children:`Utilities for casting data to the desired type or format.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { toNumber, toArray, toCamelCase, transformation } from '@dxtmisha/functional-basic'

// 1. Cast to number (with string cleaning support)
toNumber('100.50 px') // 100.5

// 2. Guaranteed array
toArray('single') // ['single']
toArray([1, 2])   // [1, 2]

// 3. Automatic type detection from string
transformation('true')  // true (boolean)
transformation('12.5')  // 12.5 (number)
transformation('{"a":1}') // { a: 1 } (object)

// 4. String formatting
toCamelCase('background-color') // 'backgroundColor'
`})}),`
`,c.jsx(t.h2,{id:`data-manipulation`,children:`Data Manipulation`}),`
`,c.jsx(t.p,{children:`Methods for deep copying and safe property access.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { copyObject, getItemByPath, getObjectNoUndefined } from '@dxtmisha/functional-basic'

// 1. Deep object cloning
const clone = copyObject(original)

// 2. Safe value retrieval by path
const value = getItemByPath(myData, 'user.profile.name')

// 3. Cleaning an object of empty values
const cleaned = getObjectNoUndefined({ a: 1, b: undefined, c: null }, null) 
// { a: 1, b: undefined } (removes only c: null)
`})}),`
`,c.jsx(t.h2,{id:`array-operations`,children:`Array Operations`}),`
`,c.jsx(t.p,{children:`Utilities for filtering and iteration.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { uniqueArray, forEach } from '@dxtmisha/functional-basic'

// 1. Removing duplicates
uniqueArray([1, 2, 2, 3, 1]) // [1, 2, 3]

// 2. Universal iterator (for arrays and objects)
forEach([10, 20], (value, index) => {
  console.log(\`\${index}: \${value}\`)
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};