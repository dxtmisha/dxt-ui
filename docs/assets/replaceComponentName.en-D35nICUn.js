import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/replaceComponentName - Replace component name in text`}),`
`,c.jsx(t.h1,{id:`replacecomponentname`,children:c.jsx(t.code,{children:`replaceComponentName`})}),`
`,c.jsxs(t.p,{children:[`Replaces HTML tags of a specific component within a text string with new ones. It searches for opening (`,c.jsx(t.code,{children:`<name`}),`) and closing (`,c.jsx(t.code,{children:`</name`}),`) tags case-insensitively and replaces them with `,c.jsx(t.code,{children:`componentName`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text?: string | null`}),` — The original text.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: string | null`}),` — The component name to replace.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`componentName?: string | null`}),` — The new component name.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`string | undefined`}),` — The modified text with new tags, or `,c.jsx(t.code,{children:`undefined`}),` if the original text was not provided.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { replaceComponentName } from '@dxtmisha/functional-basic'

const template = '<Button>Click me</Button>'
console.log(replaceComponentName(template, 'Button', 'AppButton')) 
// '<AppButton>Click me</AppButton>'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};