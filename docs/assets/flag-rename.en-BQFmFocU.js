import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/properties/flags/Renaming (rename)`}),`
`,c.jsx(r.h1,{id:`renaming-rename`,children:`Renaming (rename)`}),`
`,c.jsxs(r.p,{children:[`The `,c.jsx(r.code,{children:`_rename`}),` flag overrides the property name (in CSS) or a portion of the class name (in SCSS) in the final output. This is useful for creating aliases or shorthand names.`]}),`
`,c.jsx(r.p,{children:c.jsxs(r.strong,{children:[`Input Configuration (`,c.jsx(r.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-json`,children:`{
  "button": {
    "backgroundItem": {
      "value": "#FFF",
      "_rename": "bg"
    }
  }
}
`})}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Output Result (SCSS):`})}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-scss`,children:`.button__bg {
  background-color: #FFF;
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};