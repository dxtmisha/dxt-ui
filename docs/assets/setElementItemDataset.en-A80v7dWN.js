import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/setElementItemDataset - Setting dataset entries on an element`}),`
`,c.jsx(t.h1,{id:`setelementitemdataset`,children:c.jsx(t.code,{children:`setElementItemDataset`})}),`
`,c.jsxs(t.p,{children:[`Sets, updates, or removes a specific `,c.jsx(t.code,{children:`dataset`}),` entry (`,c.jsx(t.code,{children:`data-*`}),` attribute) on a DOM element resolved by selector or passed directly, skipping DOM writes when the current value has not changed.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — Target DOM element, `,c.jsx(t.code,{children:`window`}),` (resolves to `,c.jsx(t.code,{children:`document.body`}),`), or CSS selector (`,c.jsx(t.code,{children:`E extends ElementOrWindow = HTMLElement`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string | null`}),` — Dataset key in `,c.jsx(t.code,{children:`camelCase`}),`, `,c.jsx(t.code,{children:`kebab-case`}),`, `,c.jsx(t.code,{children:`snake_case`}),`, or `,c.jsx(t.code,{children:`dot.case`}),` (automatically normalized via `,c.jsx(t.code,{children:`toCamelCase`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Dataset value (converted to string via `,c.jsx(t.code,{children:`anyToString`}),` with `,c.jsx(t.code,{children:`isBooleanString: true`}),` and `,c.jsx(t.code,{children:`trim: false`}),`), `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),` for removal, or a factory function returning a value.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.p,{children:[`The function manages `,c.jsx(t.code,{children:`data-*`}),` attributes safely through `,c.jsx(t.code,{children:`targetElement.dataset`}),`:`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Features:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Diff-Checked DOM Updates`}),` — Compares the normalized value (or presence before `,c.jsx(t.code,{children:`delete`}),`) with `,c.jsx(t.code,{children:`dataset[datasetKey]`}),` and skips redundant DOM mutations when unchanged.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Key Normalization`}),` — Normalizes incoming keys to `,c.jsx(t.code,{children:`camelCase`}),` via `,c.jsx(t.code,{children:`toCamelCase`}),` (`,c.jsx(t.code,{children:`headroom-direction`}),` -> `,c.jsx(t.code,{children:`headroomDirection`}),` -> `,c.jsx(t.code,{children:`data-headroom-direction`}),`), while ignoring empty or invalid keys.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flexible Value Serialization`}),` — Converts numbers (including `,c.jsx(t.code,{children:`0`}),`, negative numbers, floats, `,c.jsx(t.code,{children:`NaN`}),`, `,c.jsx(t.code,{children:`Infinity`}),`), `,c.jsx(t.code,{children:`BigInt`}),`, booleans (`,c.jsx(t.code,{children:`'true'`}),` / `,c.jsx(t.code,{children:`'false'`}),`), arrays, objects, symbols, and strings without trimming whitespace.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Clean Key Removal`}),` — Passing `,c.jsx(t.code,{children:`null`}),` or `,c.jsx(t.code,{children:`undefined`}),` (or a factory function returning them) removes the entry via `,c.jsx(t.code,{children:`delete dataset[datasetKey]`}),` only if it currently exists.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Factory Functions`}),` — Values wrapped in getter functions are lazily resolved via `,c.jsx(t.code,{children:`executeFunction`}),` only after element and key validation succeeds.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR & Prototype Pollution Defense`}),` — Guards against missing `,c.jsx(t.code,{children:`dataset`}),` (including SSR and non-HTML/SVG elements) and rejects `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, and `,c.jsx(t.code,{children:`prototype`}),` keys both before and after normalization.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setElementItemDataset } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};