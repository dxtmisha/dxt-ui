import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/setElementItemAttribute - Setting HTML and ARIA attributes on an element`}),`
`,c.jsx(n.h1,{id:`setelementitemattribute`,children:c.jsx(n.code,{children:`setElementItemAttribute`})}),`
`,c.jsx(n.p,{children:`Sets, toggles, or removes an HTML or ARIA attribute on a DOM element resolved by selector or passed directly. Supports boolean values (with automatic WAI-ARIA formatting), strings, numbers, BigInts, and dynamic factory functions.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — Target DOM element, `,c.jsx(n.code,{children:`window`}),` (resolves to `,c.jsx(n.code,{children:`document.body`}),`), or CSS selector (`,c.jsx(n.code,{children:`E extends ElementOrWindow = HTMLElement`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`attribute?: string | null`}),` — Attribute name to set or remove (automatically normalized to `,c.jsx(n.code,{children:`kebab-case`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Attribute value (string, number, BigInt, boolean, `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),` for removal), or a factory function returning one of these.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if the attribute was processed (set or removed), `,c.jsx(n.code,{children:`false`}),` if the target element or attribute name is invalid, or if the value type is not supported.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.p,{children:[`The function manages attributes safely via standard DOM `,c.jsx(n.code,{children:`setAttribute`}),` and `,c.jsx(n.code,{children:`removeAttribute`}),` methods:`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Features:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kebab-Case Normalization`}),` — Automatically normalizes attribute names to `,c.jsx(n.code,{children:`kebab-case`}),` (`,c.jsx(n.code,{children:`dataTestId`}),` -> `,c.jsx(n.code,{children:`data-test-id`}),`, `,c.jsx(n.code,{children:`ariaHidden`}),` -> `,c.jsx(n.code,{children:`aria-hidden`}),`) and filters out invalid characters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`ARIA vs HTML Boolean Handling`}),` —`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`aria-*`}),` attributes: boolean `,c.jsx(n.code,{children:`true`}),` / `,c.jsx(n.code,{children:`false`}),` are formatted as explicit `,c.jsx(n.code,{children:`"true"`}),` or `,c.jsx(n.code,{children:`"false"`}),` strings according to the WAI-ARIA specification.`]}),`
`,c.jsxs(n.li,{children:[`Standard HTML attributes: `,c.jsx(n.code,{children:`true`}),` sets an empty attribute `,c.jsx(n.code,{children:`""`}),` (e.g. `,c.jsx(n.code,{children:`disabled=""`}),`), while `,c.jsx(n.code,{children:`false`}),` removes the attribute entirely.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Numeric & BigInt Support`}),` — Integer, float, zero (`,c.jsx(n.code,{children:`0`}),`), negative numbers, and `,c.jsx(n.code,{children:`BigInt`}),` values are serialized to string; non-finite numbers (`,c.jsx(n.code,{children:`NaN`}),`, `,c.jsx(n.code,{children:`Infinity`}),`) are rejected.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Clean Attribute Removal`}),` — Passing `,c.jsx(n.code,{children:`null`}),` or `,c.jsx(n.code,{children:`undefined`}),` (or a factory function returning them) removes the attribute via `,c.jsx(n.code,{children:`removeAttribute`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Factory Functions`}),` — Values wrapped in getter functions are automatically resolved via `,c.jsx(n.code,{children:`executeFunction`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR & Prototype Pollution Defense`}),` — Safely checks `,c.jsx(n.code,{children:`isDomRuntime()`}),` and `,c.jsx(n.code,{children:`'setAttribute' in targetElement`}),`. Modifies DOM attributes without touching JavaScript object prototypes.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { setElementItemAttribute } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};