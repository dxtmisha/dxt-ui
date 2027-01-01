import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/getElementId - Get or assign element ID`}),`
`,c.jsx(t.h1,{id:`getelementid`,children:c.jsx(t.code,{children:`getElementId`})}),`
`,c.jsxs(t.p,{children:[`Returns the `,c.jsx(t.code,{children:`id`}),` of a specified DOM element. If the element exists but does not have an `,c.jsx(t.code,{children:`id`}),` attribute, the function will automatically generate a unique identifier, assign it to the element, and return it. When the `,c.jsx(t.code,{children:`Window`}),` object is passed, the identifier is retrieved from or assigned to `,c.jsx(t.code,{children:`document.body`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Additionally, the function allows appending a CSS selector to the returned string, so you can immediately use the result as a compound selector (e.g., `,c.jsx(t.code,{children:`"#id-123456 .child-class"`}),`).`]}),`
`,c.jsxs(t.p,{children:[`In this CSS mode, only the element ID is escaped with `,c.jsx(t.code,{children:`CSS.escape`}),`; the selector suffix is preserved. Calling without a suffix returns the original ID unchanged for DOM and ARIA references.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — A DOM element, `,c.jsx(t.code,{children:`Window`}),` object, selector, or `,c.jsx(t.code,{children:`null`}),` from which to obtain the ID.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selector?: string`}),` — An optional string that will be appended to the returned ID (like pseudo-classes or descendant selectors).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`string`}),` — The element's ID string, or a newly generated ID string if the element is not found.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getElementId } from '@dxtmisha/functional-basic'

// Element has no ID
const div = document.createElement('div')
console.log(div.id) // ''

const id = getElementId(div)
console.log(id) // For example: 'id-100000'
console.log(div.id) // 'id-100000' (assigned automatically)

// Using an additional selector
const selector = getElementId(div, ' > span.active')
console.log(selector) // '#id-100000 > span.active'
`})}),`
`,c.jsx(t.h2,{id:`initgetelementid`,children:c.jsx(t.code,{children:`initGetElementId`})}),`
`,c.jsxs(t.p,{children:[`Initializes the function for use in an SSR environment with a custom ID generator listener (`,c.jsx(t.code,{children:`newListener: () => string | number | Undefined`}),`). This is necessary to ensure synchronization of generated IDs between the server and the client. If no listener is registered, an isolated counter via `,c.jsx(t.code,{children:`ServerStorage`}),` (`,c.jsx(t.code,{children:`id-100000`}),`) is used.`]}),`
`,c.jsxs(t.p,{children:[`When using `,c.jsx(t.strong,{children:`Vue 3.5+`}),`, it is recommended to use the built-in `,c.jsx(t.code,{children:`useId()`}),` function.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useId } from 'vue'
import { initGetElementId, resetGetElementId } from '@dxtmisha/functional-basic'

// Initialization (e.g., in a plugin or root component)
initGetElementId(() => useId())

// Resetting the listener when needed (e.g., in tests)
resetGetElementId()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};