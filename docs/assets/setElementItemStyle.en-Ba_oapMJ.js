import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/setElementItemStyle - Setting inline styles and CSS variables on an element`}),`
`,c.jsx(t.h1,{id:`setelementitemstyle`,children:c.jsx(t.code,{children:`setElementItemStyle`})}),`
`,c.jsxs(t.p,{children:[`Applies CSS styles, CSS custom properties (`,c.jsx(t.code,{children:`--*`}),`), or a `,c.jsx(t.code,{children:`cssText`}),` string to a DOM element resolved by selector or passed directly. Supports factory functions for both the styles payload and individual style properties.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — Target DOM element, `,c.jsx(t.code,{children:`window`}),` (resolves to `,c.jsx(t.code,{children:`document.body`}),`), or CSS selector (`,c.jsx(t.code,{children:`E extends ElementOrWindow = HTMLElement`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styles?: unknown`}),` — Style declaration string (`,c.jsx(t.code,{children:`cssText`}),`), style dictionary object, or a factory function returning either.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if styles were applied to a valid target element, `,c.jsx(t.code,{children:`false`}),` otherwise.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.p,{children:[`The function safely manages inline styles and CSS variables via the standard CSSOM `,c.jsx(t.code,{children:`CSSStyleDeclaration`}),` interface:`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Features:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`String & Object Modes`}),` — Assigns `,c.jsx(t.code,{children:`targetData.cssText`}),` when `,c.jsx(t.code,{children:`styles`}),` resolves to a string, or iterates over own properties via `,c.jsx(t.code,{children:`forOwn`}),` when `,c.jsx(t.code,{children:`styles`}),` resolves to an object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Key Normalization`}),` — Automatically converts `,c.jsx(t.code,{children:`camelCase`}),` keys (`,c.jsx(t.code,{children:`backgroundColor`}),`) to `,c.jsx(t.code,{children:`kebab-case`}),` (`,c.jsx(t.code,{children:`background-color`}),`), while preserving exact casing for CSS custom properties (`,c.jsx(t.code,{children:`--myCustomVar`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`!important`}),` Priority Support`]}),` — Automatically extracts the `,c.jsx(t.code,{children:`!important`}),` suffix from property values in object mode and passes `,c.jsx(t.code,{children:`'important'`}),` as the third argument to `,c.jsx(t.code,{children:`CSSStyleDeclaration.setProperty`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Clean Property Removal`}),` — Passing `,c.jsx(t.code,{children:`null`}),` or `,c.jsx(t.code,{children:`undefined`}),` (or a factory returning them) removes the style property via `,c.jsx(t.code,{children:`removeProperty`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Prototype Pollution Defense`}),` — Uses `,c.jsx(t.code,{children:`forOwn`}),` under the hood to ignore inherited properties and block `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, and `,c.jsx(t.code,{children:`prototype`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setElementItemStyle } from '@dxtmisha/functional-basic'

// 1. Applying styles via cssText string
setElementItemStyle('#banner', 'color: white; padding: 16px;')

// 2. Applying camelCase, kebab-case, CSS variables, and !important
setElementItemStyle(document.body, {
  backgroundColor: '#121212',
  'font-size': '16px',
  color: '#ffffff !important',
  '--brand-accent': () => '#0055ff'
})

// 3. Removing specific styles or CSS variables via null / undefined
setElementItemStyle(document.body, {
  backgroundColor: null,
  '--brand-accent': undefined
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};