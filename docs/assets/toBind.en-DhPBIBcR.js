import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Functions/toBind - Deep Property Merging`}),`
`,c.jsx(t.h1,{id:`tobind`,children:c.jsx(t.code,{children:`toBind`})}),`
`,c.jsxs(t.p,{children:[`Merges two property objects while intelligently handling `,c.jsx(t.code,{children:`class`}),` and `,c.jsx(t.code,{children:`style`}),` properties. If both objects contain classes or styles, they are combined into an array to prevent overwriting. Other properties from the second object (`,c.jsx(t.code,{children:`value`}),`) will overwrite those in the first object (`,c.jsx(t.code,{children:`extra`}),`).`]}),`
`,c.jsx(t.h3,{id:`how-it-works-merging-mechanism`,children:`How it works (Merging Mechanism)`}),`
`,c.jsx(t.p,{children:`The function takes two objects and returns a new object by merging their properties according to the following rules:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Standard Properties:`}),` Properties from the second object (`,c.jsx(t.code,{children:`value`}),`) will overwrite properties with the same name from the first object (`,c.jsx(t.code,{children:`extra`}),`). This is the standard behavior of the spread operator (`,c.jsx(t.code,{children:`...`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`class`}),` Property:`]}),` If the `,c.jsx(t.code,{children:`class`}),` property is present in `,c.jsx(t.strong,{children:`only one`}),` of the objects, it is kept as is. However, if a class is specified in `,c.jsx(t.strong,{children:`both`}),` objects, the function does not overwrite them; instead, it combines them into an array `,c.jsx(t.code,{children:`[extra.class, value.class]`}),`. This ensures all classes passed to the component are preserved.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`style`}),` Property:`]}),` Works similarly to classes. The presence of styles in both objects will result in them being combined into an array `,c.jsx(t.code,{children:`[extra.style, value.style]`}),`, which is necessary for correct style application in Vue.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extra?: ItemList`}),` — The base property object (e.g., default or internal properties).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: ItemList`}),` — The property object to be merged into the base (e.g., user-provided properties).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`ConstrBind<R>`}),` — The merged properties object.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toBind } from '@dxtmisha/functional'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};