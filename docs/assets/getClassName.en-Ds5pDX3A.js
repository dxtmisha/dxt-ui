import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Functions/getClassName - Get Class Name from Props`}),`
`,c.jsx(r.h1,{id:`getclassname`,children:c.jsx(r.code,{children:`getClassName`})}),`
`,c.jsxs(r.p,{children:[`A utility function that extracts and normalizes the `,c.jsx(r.code,{children:`class`}),` property from a given properties object using Vue's `,c.jsx(r.code,{children:`normalizeClass`}),`. It supports strings, objects, and arrays, returning a normalized class string or `,c.jsx(r.code,{children:`undefined`}),` if empty or missing.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Parameters:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`props?: T | unknown`}),` — The properties object of the component, which may contain a `,c.jsx(r.code,{children:`class`}),` property.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Returns:`}),`
`,c.jsx(r.code,{children:`string | undefined`}),` — The normalized class name as a string if present and non-empty, otherwise `,c.jsx(r.code,{children:`undefined`}),`.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getClassName } from '@dxtmisha/functional'

// Returns 'my-custom-class'
const className1 = getClassName({ class: 'my-custom-class', otherProp: 1 })

// Returns 'active' (object syntax)
const className2 = getClassName({ class: { active: true, disabled: false } })

// Returns 'c1 c2' (array syntax)
const className3 = getClassName({ class: ['c1', 'c2'] })

// Returns undefined as 'class' is missing or empty
const className4 = getClassName({ otherProp: 1 })
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};