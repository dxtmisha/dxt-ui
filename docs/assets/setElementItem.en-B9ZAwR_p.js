import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/setElementItem - Modifying an element value by key`}),`
`,c.jsx(t.h1,{id:`setelementitem`,children:c.jsx(t.code,{children:`setElementItem`})}),`
`,c.jsx(t.p,{children:`Modifies the property value or attribute of a DOM element resolved by selector or passed directly. If the target property is an object (and not an array), merges with the new data.`}),`
`,c.jsxs(t.p,{children:[`The function provides robust protection against `,c.jsx(t.strong,{children:`Prototype Pollution`}),` via `,c.jsx(t.code,{children:`isPrototypeKey`}),` (ignoring `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`), supports CSS custom properties (`,c.jsx(t.code,{children:`--*`}),`) and kebab-case keys in style objects, cleanly removes styles or attributes when `,c.jsx(t.code,{children:`null`}),` / `,c.jsx(t.code,{children:`undefined`}),` is passed, and serializes boolean `,c.jsx(t.code,{children:`aria-*`}),` attributes to `,c.jsx(t.code,{children:`"true"`}),` / `,c.jsx(t.code,{children:`"false"`}),` (while setting `,c.jsx(t.code,{children:`""`}),` or removing the attribute for standard boolean attributes).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — Element, `,c.jsx(t.code,{children:`window`}),`, or CSS selector.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index?: K | string | null`}),` — Property key, attribute name, or style key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: V | Record<string, V> | unknown`}),` — New value, function returning a value, or object to merge.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if the property or attribute was successfully set, `,c.jsx(t.code,{children:`false`}),` otherwise.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setElementItem } from '@dxtmisha/functional-basic'

// Modifying text content
setElementItem('#my-div', 'textContent', 'New text')

// Merging styles including kebab-case and CSS variables
setElementItem(document.body, 'style', {
  backgroundColor: 'red',
  'font-size': '16px',
  '--brand-color': '#0055ff'
})

// Removing styles or CSS variables via null / undefined
setElementItem(document.body, 'style', {
  backgroundColor: null,
  '--brand-color': undefined
})

// Setting an attribute (if property does not exist on element)
setElementItem('input', 'placeholder', 'Enter data...')

// Setting ARIA attributes ('true' / 'false')
setElementItem('button', 'aria-expanded', true)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};