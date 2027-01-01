import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/replaceComponentName - Replace component name in text`}),`
`,c.jsx(n.h1,{id:`replacecomponentname`,children:c.jsx(n.code,{children:`replaceComponentName`})}),`
`,c.jsxs(n.p,{children:[`Replaces HTML tags of a specific component within a text string with new ones. It searches for opening (`,c.jsx(n.code,{children:`<name`}),`) and closing (`,c.jsx(n.code,{children:`</name`}),`) tags case-insensitively and replaces them with `,c.jsx(n.code,{children:`componentName`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: string | null`}),` — The original text.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: string | null`}),` — The component name to replace.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`componentName?: string | null`}),` — The new component name.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`string | undefined`}),` — The modified text with new tags, or `,c.jsx(n.code,{children:`undefined`}),` if the original text was not provided.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { replaceComponentName } from '@dxtmisha/functional-basic'

const template = '<Button>Click me</Button>'
console.log(replaceComponentName(template, 'Button', 'AppButton')) 
// '<AppButton>Click me</AppButton>'
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};