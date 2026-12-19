import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/setElementItem - Modifying an element value by key`}),`
`,c.jsx(n.h1,{id:`setelementitem`,children:c.jsx(n.code,{children:`setElementItem`})}),`
`,c.jsx(n.p,{children:`Modifies the property value or attribute of a DOM element resolved by selector or passed directly. If the target property is an object (and not an array), merges with the new data.`}),`
`,c.jsxs(n.p,{children:[`The function provides robust protection against `,c.jsx(n.strong,{children:`Prototype Pollution`}),` via `,c.jsx(n.code,{children:`isPrototypeKey`}),` (ignoring `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`), supports CSS custom properties (`,c.jsx(n.code,{children:`--*`}),`) and kebab-case keys in style objects, cleanly removes styles or attributes when `,c.jsx(n.code,{children:`null`}),` / `,c.jsx(n.code,{children:`undefined`}),` is passed, and serializes boolean `,c.jsx(n.code,{children:`aria-*`}),` attributes to `,c.jsx(n.code,{children:`"true"`}),` / `,c.jsx(n.code,{children:`"false"`}),` (while setting `,c.jsx(n.code,{children:`""`}),` or removing the attribute for standard boolean attributes).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — Element, `,c.jsx(n.code,{children:`window`}),`, or CSS selector.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: K | string | null`}),` — Property key, attribute name, or style key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: V | Record<string, V> | unknown`}),` — New value, function returning a value, or object to merge.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if the property or attribute was successfully set, `,c.jsx(n.code,{children:`false`}),` otherwise.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { setElementItem } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};