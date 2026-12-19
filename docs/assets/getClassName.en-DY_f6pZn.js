import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Functions/getClassName - Get Class Name from Props`}),`
`,c.jsx(n.h1,{id:`getclassname`,children:c.jsx(n.code,{children:`getClassName`})}),`
`,c.jsxs(n.p,{children:[`A utility function that extracts and normalizes the `,c.jsx(n.code,{children:`class`}),` property from a given properties object using Vue's `,c.jsx(n.code,{children:`normalizeClass`}),`. It supports strings, objects, and arrays, returning a normalized class string or `,c.jsx(n.code,{children:`undefined`}),` if empty or missing.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: T | unknown`}),` — The properties object of the component, which may contain a `,c.jsx(n.code,{children:`class`}),` property.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`string | undefined`}),` — The normalized class name as a string if present and non-empty, otherwise `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getClassName } from '@dxtmisha/functional'

// Returns 'my-custom-class'
const className1 = getClassName({ class: 'my-custom-class', otherProp: 1 })

// Returns 'active' (object syntax)
const className2 = getClassName({ class: { active: true, disabled: false } })

// Returns 'c1 c2' (array syntax)
const className3 = getClassName({ class: ['c1', 'c2'] })

// Returns undefined as 'class' is missing or empty
const className4 = getClassName({ otherProp: 1 })
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};