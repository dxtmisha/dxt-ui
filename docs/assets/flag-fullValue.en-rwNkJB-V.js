import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/properties/flags/Full Value (fullValue)`}),`
`,c.jsx(r.h1,{id:`full-value-fullvalue`,children:`Full Value (fullValue)`}),`
`,c.jsxs(r.p,{children:[`The `,c.jsx(r.code,{children:`_fullValue: true`}),` flag disables any value parsing by the compiler. The value is passed to SCSS exactly "as-is" without adding units (`,c.jsx(r.code,{children:`px`}),`) or resolving references `,c.jsx(r.code,{children:`{}`}),`.`]}),`
`,c.jsx(r.p,{children:c.jsxs(r.strong,{children:[`Input Configuration (`,c.jsx(r.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-json`,children:`{
  "button": {
    "width": {
      "value": "calc(100% - 20px)",
      "_fullValue": true
    }
  }
}
`})}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Output Result (SCSS):`})}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-scss`,children:`.button {
  width: calc(100% - 20px);
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};