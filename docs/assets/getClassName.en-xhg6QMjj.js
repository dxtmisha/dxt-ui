import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Functions/getClassName - Get Class Name from Props`}),`
`,c.jsx(t.h1,{id:`getclassname`,children:c.jsx(t.code,{children:`getClassName`})}),`
`,c.jsxs(t.p,{children:[`A utility function that extracts and normalizes the `,c.jsx(t.code,{children:`class`}),` property from a given properties object using Vue's `,c.jsx(t.code,{children:`normalizeClass`}),`. It supports strings, objects, and arrays, returning a normalized class string or `,c.jsx(t.code,{children:`undefined`}),` if empty or missing.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: T | unknown`}),` — The properties object of the component, which may contain a `,c.jsx(t.code,{children:`class`}),` property.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`string | undefined`}),` — The normalized class name as a string if present and non-empty, otherwise `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getClassName } from '@dxtmisha/functional'

// Returns 'my-custom-class'
const className1 = getClassName({ class: 'my-custom-class', otherProp: 1 })

// Returns 'active' (object syntax)
const className2 = getClassName({ class: { active: true, disabled: false } })

// Returns 'c1 c2' (array syntax)
const className3 = getClassName({ class: ['c1', 'c2'] })

// Returns undefined as 'class' is missing or empty
const className4 = getClassName({ otherProp: 1 })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};