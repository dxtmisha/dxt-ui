import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/getElementId - Get or assign element ID`}),`
`,c.jsx(n.h1,{id:`getelementid`,children:c.jsx(n.code,{children:`getElementId`})}),`
`,c.jsxs(n.p,{children:[`Returns the `,c.jsx(n.code,{children:`id`}),` of a specified DOM element. If the element exists but does not have an `,c.jsx(n.code,{children:`id`}),` attribute, the function will automatically generate a unique identifier, assign it to the element, and return it. When the `,c.jsx(n.code,{children:`Window`}),` object is passed, the identifier is retrieved from or assigned to `,c.jsx(n.code,{children:`document.body`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Additionally, the function allows appending a CSS selector to the returned string, so you can immediately use the result as a compound selector (e.g., `,c.jsx(n.code,{children:`"#id-123456 .child-class"`}),`).`]}),`
`,c.jsxs(n.p,{children:[`In this CSS mode, only the element ID is escaped with `,c.jsx(n.code,{children:`CSS.escape`}),`; the selector suffix is preserved. Calling without a suffix returns the original ID unchanged for DOM and ARIA references.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — A DOM element, `,c.jsx(n.code,{children:`Window`}),` object, selector, or `,c.jsx(n.code,{children:`null`}),` from which to obtain the ID.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selector?: string`}),` — An optional string that will be appended to the returned ID (like pseudo-classes or descendant selectors).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`string`}),` — The element's ID string, or a newly generated ID string if the element is not found.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getElementId } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h2,{id:`initgetelementid`,children:c.jsx(n.code,{children:`initGetElementId`})}),`
`,c.jsxs(n.p,{children:[`Initializes the function for use in an SSR environment with a custom ID generator listener (`,c.jsx(n.code,{children:`newListener: () => string | number | Undefined`}),`). This is necessary to ensure synchronization of generated IDs between the server and the client. If no listener is registered, an isolated counter via `,c.jsx(n.code,{children:`ServerStorage`}),` (`,c.jsx(n.code,{children:`id-100000`}),`) is used.`]}),`
`,c.jsxs(n.p,{children:[`When using `,c.jsx(n.strong,{children:`Vue 3.5+`}),`, it is recommended to use the built-in `,c.jsx(n.code,{children:`useId()`}),` function.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useId } from 'vue'
import { initGetElementId, resetGetElementId } from '@dxtmisha/functional-basic'

// Initialization (e.g., in a plugin or root component)
initGetElementId(() => useId())

// Resetting the listener when needed (e.g., in tests)
resetGetElementId()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};