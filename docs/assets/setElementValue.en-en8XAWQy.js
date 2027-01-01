import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/setElementValue - Setting a form control value`}),`
`,c.jsx(t.h1,{id:`setelementvalue`,children:c.jsx(t.code,{children:`setElementValue`})}),`
`,c.jsxs(t.p,{children:[`Sets the value of a native HTML form control element resolved directly, via CSS selector, or grouped inside a `,c.jsx(t.code,{children:`RadioNodeList`}),`.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR safety`}),`: Returns `,c.jsx(t.code,{children:`false`}),` immediately outside a DOM runtime or when `,c.jsx(t.code,{children:`element`}),` is `,c.jsx(t.code,{children:`null`}),` / `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`RadioNodeList`}),`: Recursively applies the value to every `,c.jsx(t.code,{children:`Element`}),` inside a `,c.jsx(t.code,{children:`RadioNodeList`}),` (handling both radio button groups and non-radio controls sharing the same `,c.jsx(t.code,{children:`name`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Input types`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`checkbox`}),` — assigns `,c.jsx(t.code,{children:`Boolean(value)`}),` to `,c.jsx(t.code,{children:`checked`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`radio`}),` — sets `,c.jsx(t.code,{children:`checked`}),` to `,c.jsx(t.code,{children:`true`}),` only when `,c.jsx(t.code,{children:`value`}),` is not nullish and matches `,c.jsx(t.code,{children:`element.value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file`}),` — assigns `,c.jsx(t.code,{children:`FileList`}),`, `,c.jsx(t.code,{children:`File`}),`, or `,c.jsx(t.code,{children:`File[]`}),` via `,c.jsx(t.code,{children:`createFileList`}),` (respecting `,c.jsx(t.code,{children:`multiple`}),`), clears `,c.jsx(t.code,{children:`value`}),` to `,c.jsx(t.code,{children:`""`}),` on `,c.jsx(t.code,{children:`""`}),` / `,c.jsx(t.code,{children:`null`}),` / `,c.jsx(t.code,{children:`undefined`}),` / `,c.jsx(t.code,{children:`[]`}),`, and safely ignores string paths without throwing.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`button`}),`, `,c.jsx(t.code,{children:`submit`}),`, `,c.jsx(t.code,{children:`reset`}),`, `,c.jsx(t.code,{children:`image`}),` — ignored (returns `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[`All other `,c.jsx(t.code,{children:`<input>`}),`, `,c.jsx(t.code,{children:`<textarea>`}),`, and `,c.jsx(t.code,{children:`<select>`}),` controls — converts the value safely via `,c.jsx(t.code,{children:`anyToString(value, { isBooleanString: true, trim: false })`}),` (`,c.jsx(t.code,{children:`""`}),` for `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),`, preserving whitespace and safely handling objects).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<Element> | RadioNodeList | null`}),` — Target DOM element, CSS selector, or `,c.jsx(t.code,{children:`RadioNodeList`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — New value to assign.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if at least one form control value was updated, `,c.jsx(t.code,{children:`false`}),` otherwise.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setElementValue } from '@dxtmisha/functional-basic'

// Update text and numeric inputs by selector or element
setElementValue('#username', 'alice')
setElementValue(countInput, 0)

// Toggle checkbox state
setElementValue(agreeCheckbox, true)

// Update a radio group via RadioNodeList
const tierControls = form.elements.namedItem('tier')
setElementValue(tierControls, 'pro')

// Assign a File or clear a file input safely
setElementValue(fileInput, new File(['hello'], 'doc.txt', { type: 'text/plain' }))
setElementValue(fileInput, undefined)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};