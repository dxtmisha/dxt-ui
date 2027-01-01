import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/properties/flags/Default Value (default)`}),`
`,c.jsx(r.h1,{id:`default-value-default`,children:`Default Value (default)`}),`
`,c.jsxs(r.p,{children:[`The `,c.jsx(r.code,{children:`_default`}),` flag defines a fallback value for a property, which is used in `,c.jsx(r.code,{children:`props.ts`}),` and component `,c.jsx(r.code,{children:`defaults`}),` if no specific value is provided.`]}),`
`,c.jsx(r.p,{children:c.jsxs(r.strong,{children:[`Input Configuration (`,c.jsx(r.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-json`,children:`{
  "button": {
    "~size": {
      "sm": { "height": "32px" },
      "md": { "height": "40px" },
      "_default": "md"
    }
  }
}
`})}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Output Result (TypeScript):`})}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`export const defaults = {
  size: 'md'
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};