import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/setElementValue - Setting a form control value`}),`
`,c.jsx(n.h1,{id:`setelementvalue`,children:c.jsx(n.code,{children:`setElementValue`})}),`
`,c.jsxs(n.p,{children:[`Sets the value of a native HTML form control element resolved directly, via CSS selector, or grouped inside a `,c.jsx(n.code,{children:`RadioNodeList`}),`.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR safety`}),`: Returns `,c.jsx(n.code,{children:`false`}),` immediately outside a DOM runtime or when `,c.jsx(n.code,{children:`element`}),` is `,c.jsx(n.code,{children:`null`}),` / `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`RadioNodeList`}),`: Recursively applies the value to every `,c.jsx(n.code,{children:`Element`}),` inside a `,c.jsx(n.code,{children:`RadioNodeList`}),` (handling both radio button groups and non-radio controls sharing the same `,c.jsx(n.code,{children:`name`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Input types`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`checkbox`}),` — assigns `,c.jsx(n.code,{children:`Boolean(value)`}),` to `,c.jsx(n.code,{children:`checked`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`radio`}),` — sets `,c.jsx(n.code,{children:`checked`}),` to `,c.jsx(n.code,{children:`true`}),` only when `,c.jsx(n.code,{children:`value`}),` is not nullish and matches `,c.jsx(n.code,{children:`element.value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file`}),` — assigns `,c.jsx(n.code,{children:`FileList`}),`, `,c.jsx(n.code,{children:`File`}),`, or `,c.jsx(n.code,{children:`File[]`}),` via `,c.jsx(n.code,{children:`createFileList`}),` (respecting `,c.jsx(n.code,{children:`multiple`}),`), clears `,c.jsx(n.code,{children:`value`}),` to `,c.jsx(n.code,{children:`""`}),` on `,c.jsx(n.code,{children:`""`}),` / `,c.jsx(n.code,{children:`null`}),` / `,c.jsx(n.code,{children:`undefined`}),` / `,c.jsx(n.code,{children:`[]`}),`, and safely ignores string paths without throwing.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`button`}),`, `,c.jsx(n.code,{children:`submit`}),`, `,c.jsx(n.code,{children:`reset`}),`, `,c.jsx(n.code,{children:`image`}),` — ignored (returns `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[`All other `,c.jsx(n.code,{children:`<input>`}),`, `,c.jsx(n.code,{children:`<textarea>`}),`, and `,c.jsx(n.code,{children:`<select>`}),` controls — converts the value safely via `,c.jsx(n.code,{children:`anyToString(value, { isBooleanString: true, trim: false })`}),` (`,c.jsx(n.code,{children:`""`}),` for `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),`, preserving whitespace and safely handling objects).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<Element> | RadioNodeList | null`}),` — Target DOM element, CSS selector, or `,c.jsx(n.code,{children:`RadioNodeList`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — New value to assign.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if at least one form control value was updated, `,c.jsx(n.code,{children:`false`}),` otherwise.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { setElementValue } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};