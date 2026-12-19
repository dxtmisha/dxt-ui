import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Functions/toBind - Deep Property Merging`}),`
`,c.jsx(n.h1,{id:`tobind`,children:c.jsx(n.code,{children:`toBind`})}),`
`,c.jsxs(n.p,{children:[`Merges two property objects while intelligently handling `,c.jsx(n.code,{children:`class`}),` and `,c.jsx(n.code,{children:`style`}),` properties. If both objects contain classes or styles, they are combined into an array to prevent overwriting. Other properties from the second object (`,c.jsx(n.code,{children:`value`}),`) will overwrite those in the first object (`,c.jsx(n.code,{children:`extra`}),`).`]}),`
`,c.jsx(n.h3,{id:`how-it-works-merging-mechanism`,children:`How it works (Merging Mechanism)`}),`
`,c.jsx(n.p,{children:`The function takes two objects and returns a new object by merging their properties according to the following rules:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Standard Properties:`}),` Properties from the second object (`,c.jsx(n.code,{children:`value`}),`) will overwrite properties with the same name from the first object (`,c.jsx(n.code,{children:`extra`}),`). This is the standard behavior of the spread operator (`,c.jsx(n.code,{children:`...`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`class`}),` Property:`]}),` If the `,c.jsx(n.code,{children:`class`}),` property is present in `,c.jsx(n.strong,{children:`only one`}),` of the objects, it is kept as is. However, if a class is specified in `,c.jsx(n.strong,{children:`both`}),` objects, the function does not overwrite them; instead, it combines them into an array `,c.jsx(n.code,{children:`[extra.class, value.class]`}),`. This ensures all classes passed to the component are preserved.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`style`}),` Property:`]}),` Works similarly to classes. The presence of styles in both objects will result in them being combined into an array `,c.jsx(n.code,{children:`[extra.style, value.style]`}),`, which is necessary for correct style application in Vue.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extra?: ItemList`}),` — The base property object (e.g., default or internal properties).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: ItemList`}),` — The property object to be merged into the base (e.g., user-provided properties).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`ConstrBind<R>`}),` — The merged properties object.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toBind } from '@dxtmisha/functional'

const base = { class: 'btn', style: { color: 'red' }, id: 'my-btn' }
const mod = { class: 'btn--large', style: { margin: '10px' }, id: 'primary-btn' }

const result = toBind(base, mod)
/* 
Result: { 
  id: 'primary-btn', 
  class: ['btn', 'btn--large'], 
  style: [{ color: 'red' }, { margin: '10px' }] 
}
*/
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};