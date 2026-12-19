import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Functions/convectorFontFamilies - Format font family definitions`}),`
`,c.jsx(n.h1,{id:`convectorfontfamilies`,children:c.jsx(n.code,{children:`convectorFontFamilies`})}),`
`,c.jsx(n.p,{children:`The function converts raw font family strings into standard CSS font lists by appending default system fallbacks.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: PropertyItemInput`}),` — the design token property item to transform.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`void`}),` — the function directly mutates the `,c.jsx(n.code,{children:`value`}),` property of the passed `,c.jsx(n.code,{children:`item`}),` object.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.p,{children:[`The function checks if `,c.jsx(n.code,{children:`item.value`}),` is a string and does not contain brace interpolation characters `,c.jsx(n.code,{children:`{`}),` or `,c.jsx(n.code,{children:`}`}),`. If both conditions are met, it wraps the value in single quotes and appends `,c.jsx(n.code,{children:`, sans-serif`}),` to ensure a standard browser fallback.`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { convectorFontFamilies } from '@dxtmisha/scripts'

const item = { value: 'Inter' }
convectorFontFamilies(item)

console.log(item.value) // "'Inter', sans-serif"
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};