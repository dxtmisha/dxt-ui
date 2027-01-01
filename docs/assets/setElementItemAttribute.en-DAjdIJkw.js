import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/setElementItemAttribute - Setting HTML and ARIA attributes on an element`}),`
`,c.jsx(t.h1,{id:`setelementitemattribute`,children:c.jsx(t.code,{children:`setElementItemAttribute`})}),`
`,c.jsx(t.p,{children:`Sets, toggles, or removes an HTML or ARIA attribute on a DOM element resolved by selector or passed directly. Supports boolean values (with automatic WAI-ARIA formatting), strings, numbers, BigInts, and dynamic factory functions.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — Target DOM element, `,c.jsx(t.code,{children:`window`}),` (resolves to `,c.jsx(t.code,{children:`document.body`}),`), or CSS selector (`,c.jsx(t.code,{children:`E extends ElementOrWindow = HTMLElement`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`attribute?: string | null`}),` — Attribute name to set or remove (automatically normalized to `,c.jsx(t.code,{children:`kebab-case`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Attribute value (string, number, BigInt, boolean, `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),` for removal), or a factory function returning one of these.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if the attribute was processed (set or removed), `,c.jsx(t.code,{children:`false`}),` if the target element or attribute name is invalid, or if the value type is not supported.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.p,{children:[`The function manages attributes safely via standard DOM `,c.jsx(t.code,{children:`setAttribute`}),` and `,c.jsx(t.code,{children:`removeAttribute`}),` methods:`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Features:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kebab-Case Normalization`}),` — Automatically normalizes attribute names to `,c.jsx(t.code,{children:`kebab-case`}),` (`,c.jsx(t.code,{children:`dataTestId`}),` -> `,c.jsx(t.code,{children:`data-test-id`}),`, `,c.jsx(t.code,{children:`ariaHidden`}),` -> `,c.jsx(t.code,{children:`aria-hidden`}),`) and filters out invalid characters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`ARIA vs HTML Boolean Handling`}),` —`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`aria-*`}),` attributes: boolean `,c.jsx(t.code,{children:`true`}),` / `,c.jsx(t.code,{children:`false`}),` are formatted as explicit `,c.jsx(t.code,{children:`"true"`}),` or `,c.jsx(t.code,{children:`"false"`}),` strings according to the WAI-ARIA specification.`]}),`
`,c.jsxs(t.li,{children:[`Standard HTML attributes: `,c.jsx(t.code,{children:`true`}),` sets an empty attribute `,c.jsx(t.code,{children:`""`}),` (e.g. `,c.jsx(t.code,{children:`disabled=""`}),`), while `,c.jsx(t.code,{children:`false`}),` removes the attribute entirely.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Numeric & BigInt Support`}),` — Integer, float, zero (`,c.jsx(t.code,{children:`0`}),`), negative numbers, and `,c.jsx(t.code,{children:`BigInt`}),` values are serialized to string; non-finite numbers (`,c.jsx(t.code,{children:`NaN`}),`, `,c.jsx(t.code,{children:`Infinity`}),`) are rejected.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Clean Attribute Removal`}),` — Passing `,c.jsx(t.code,{children:`null`}),` or `,c.jsx(t.code,{children:`undefined`}),` (or a factory function returning them) removes the attribute via `,c.jsx(t.code,{children:`removeAttribute`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Factory Functions`}),` — Values wrapped in getter functions are automatically resolved via `,c.jsx(t.code,{children:`executeFunction`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR & Prototype Pollution Defense`}),` — Safely checks `,c.jsx(t.code,{children:`isDomRuntime()`}),` and `,c.jsx(t.code,{children:`'setAttribute' in targetElement`}),`. Modifies DOM attributes without touching JavaScript object prototypes.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setElementItemAttribute } from '@dxtmisha/functional-basic'

// 1. Setting standard custom attributes and numbers
setElementItemAttribute('#card', 'data-mode', 'dark')
setElementItemAttribute(document.body, 'data-count', 42)
setElementItemAttribute(document.body, 'data-id', 9007199254740993n)

// 2. Setting ARIA attributes (boolean to "true" / "false")
setElementItemAttribute('#modal', 'aria-hidden', false) // aria-hidden="false"
setElementItemAttribute('#dropdown', 'ariaExpanded', true) // aria-expanded="true"

// 3. Setting standard HTML boolean attributes
setElementItemAttribute('#submit-btn', 'disabled', true) // disabled=""
setElementItemAttribute('#submit-btn', 'disabled', false) // attribute removed

// 4. Removing attributes via null / undefined
setElementItemAttribute('#banner', 'data-loading', null)

// 5. Using factory functions
setElementItemAttribute('#counter', 'data-time', () => Date.now())
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};