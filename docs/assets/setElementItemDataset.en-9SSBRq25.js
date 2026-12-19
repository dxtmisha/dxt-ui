import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/setElementItemDataset - Setting dataset entries on an element`}),`
`,c.jsx(n.h1,{id:`setelementitemdataset`,children:c.jsx(n.code,{children:`setElementItemDataset`})}),`
`,c.jsxs(n.p,{children:[`Sets, updates, or removes a specific `,c.jsx(n.code,{children:`dataset`}),` entry (`,c.jsx(n.code,{children:`data-*`}),` attribute) on a DOM element resolved by selector or passed directly, skipping DOM writes when the current value has not changed.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — Target DOM element, `,c.jsx(n.code,{children:`window`}),` (resolves to `,c.jsx(n.code,{children:`document.body`}),`), or CSS selector (`,c.jsx(n.code,{children:`E extends ElementOrWindow = HTMLElement`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string | null`}),` — Dataset key in `,c.jsx(n.code,{children:`camelCase`}),`, `,c.jsx(n.code,{children:`kebab-case`}),`, `,c.jsx(n.code,{children:`snake_case`}),`, or `,c.jsx(n.code,{children:`dot.case`}),` (automatically normalized via `,c.jsx(n.code,{children:`toCamelCase`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Dataset value (converted to string via `,c.jsx(n.code,{children:`anyToString`}),` with `,c.jsx(n.code,{children:`isBooleanString: true`}),` and `,c.jsx(n.code,{children:`trim: false`}),`), `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),` for removal, or a factory function returning a value.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.p,{children:[`The function manages `,c.jsx(n.code,{children:`data-*`}),` attributes safely through `,c.jsx(n.code,{children:`targetElement.dataset`}),`:`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Features:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Diff-Checked DOM Updates`}),` — Compares the normalized value (or presence before `,c.jsx(n.code,{children:`delete`}),`) with `,c.jsx(n.code,{children:`dataset[datasetKey]`}),` and skips redundant DOM mutations when unchanged.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Key Normalization`}),` — Normalizes incoming keys to `,c.jsx(n.code,{children:`camelCase`}),` via `,c.jsx(n.code,{children:`toCamelCase`}),` (`,c.jsx(n.code,{children:`headroom-direction`}),` -> `,c.jsx(n.code,{children:`headroomDirection`}),` -> `,c.jsx(n.code,{children:`data-headroom-direction`}),`), while ignoring empty or invalid keys.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flexible Value Serialization`}),` — Converts numbers (including `,c.jsx(n.code,{children:`0`}),`, negative numbers, floats, `,c.jsx(n.code,{children:`NaN`}),`, `,c.jsx(n.code,{children:`Infinity`}),`), `,c.jsx(n.code,{children:`BigInt`}),`, booleans (`,c.jsx(n.code,{children:`'true'`}),` / `,c.jsx(n.code,{children:`'false'`}),`), arrays, objects, symbols, and strings without trimming whitespace.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Clean Key Removal`}),` — Passing `,c.jsx(n.code,{children:`null`}),` or `,c.jsx(n.code,{children:`undefined`}),` (or a factory function returning them) removes the entry via `,c.jsx(n.code,{children:`delete dataset[datasetKey]`}),` only if it currently exists.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Factory Functions`}),` — Values wrapped in getter functions are lazily resolved via `,c.jsx(n.code,{children:`executeFunction`}),` only after element and key validation succeeds.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR & Prototype Pollution Defense`}),` — Guards against missing `,c.jsx(n.code,{children:`dataset`}),` (including SSR and non-HTML/SVG elements) and rejects `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, and `,c.jsx(n.code,{children:`prototype`}),` keys both before and after normalization.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { setElementItemDataset } from '@dxtmisha/functional-basic'

// 1. Setting and updating dataset entries (camelCase or kebab-case)
setElementItemDataset('#header', 'headroom', 'sticky') // data-headroom="sticky"
setElementItemDataset('#header', 'headroom-direction', 'down') // data-headroom-direction="down"

// 2. Numeric, boolean, and object values
setElementItemDataset(document.body, 'index', 0) // data-index="0"
setElementItemDataset('#card', 'active', true) // data-active="true"
setElementItemDataset('#card', 'meta', { id: 1 }) // data-meta='{"id":1}'

// 3. Removing a dataset entry via null / undefined
setElementItemDataset('#header', 'headroom', null)

// 4. Using a factory function
setElementItemDataset('#counter', 'updatedAt', () => Date.now())
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};