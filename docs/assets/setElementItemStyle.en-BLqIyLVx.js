import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/setElementItemStyle - Setting inline styles and CSS variables on an element`}),`
`,c.jsx(n.h1,{id:`setelementitemstyle`,children:c.jsx(n.code,{children:`setElementItemStyle`})}),`
`,c.jsxs(n.p,{children:[`Applies CSS styles, CSS custom properties (`,c.jsx(n.code,{children:`--*`}),`), or a `,c.jsx(n.code,{children:`cssText`}),` string to a DOM element resolved by selector or passed directly. Supports factory functions for both the styles payload and individual style properties.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — Target DOM element, `,c.jsx(n.code,{children:`window`}),` (resolves to `,c.jsx(n.code,{children:`document.body`}),`), or CSS selector (`,c.jsx(n.code,{children:`E extends ElementOrWindow = HTMLElement`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styles?: unknown`}),` — Style declaration string (`,c.jsx(n.code,{children:`cssText`}),`), style dictionary object, or a factory function returning either.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if styles were applied to a valid target element, `,c.jsx(n.code,{children:`false`}),` otherwise.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.p,{children:[`The function safely manages inline styles and CSS variables via the standard CSSOM `,c.jsx(n.code,{children:`CSSStyleDeclaration`}),` interface:`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Features:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`String & Object Modes`}),` — Assigns `,c.jsx(n.code,{children:`targetData.cssText`}),` when `,c.jsx(n.code,{children:`styles`}),` resolves to a string, or iterates over own properties via `,c.jsx(n.code,{children:`forOwn`}),` when `,c.jsx(n.code,{children:`styles`}),` resolves to an object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Key Normalization`}),` — Automatically converts `,c.jsx(n.code,{children:`camelCase`}),` keys (`,c.jsx(n.code,{children:`backgroundColor`}),`) to `,c.jsx(n.code,{children:`kebab-case`}),` (`,c.jsx(n.code,{children:`background-color`}),`), while preserving exact casing for CSS custom properties (`,c.jsx(n.code,{children:`--myCustomVar`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`!important`}),` Priority Support`]}),` — Automatically extracts the `,c.jsx(n.code,{children:`!important`}),` suffix from property values in object mode and passes `,c.jsx(n.code,{children:`'important'`}),` as the third argument to `,c.jsx(n.code,{children:`CSSStyleDeclaration.setProperty`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Clean Property Removal`}),` — Passing `,c.jsx(n.code,{children:`null`}),` or `,c.jsx(n.code,{children:`undefined`}),` (or a factory returning them) removes the style property via `,c.jsx(n.code,{children:`removeProperty`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Prototype Pollution Defense`}),` — Uses `,c.jsx(n.code,{children:`forOwn`}),` under the hood to ignore inherited properties and block `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, and `,c.jsx(n.code,{children:`prototype`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { setElementItemStyle } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};