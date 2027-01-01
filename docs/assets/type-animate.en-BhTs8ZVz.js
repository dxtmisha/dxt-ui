import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/properties/types/Animation (animate)`}),`
`,c.jsx(n.h1,{id:`animation-animate`,children:`Animation (animate)`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`animate`}),` structural type is utilized to generate native CSS `,c.jsx(n.code,{children:`@keyframes`}),` rules. Each nested object property is interpreted as an individual animation frame (frame), where the keys serve as either percentages (`,c.jsx(n.code,{children:`0%`}),`, `,c.jsx(n.code,{children:`50%`}),`, `,c.jsx(n.code,{children:`100%`}),`) or keywords (`,c.jsx(n.code,{children:`from`}),`, `,c.jsx(n.code,{children:`to`}),`).`]}),`
`,c.jsxs(n.p,{children:[`The animation identifier is generated automatically based on its nesting position (utilizing parent prefixes), ensuring local name uniqueness across the `,c.jsx(n.code,{children:`dxt-ui`}),` design landscape.`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Input Configuration (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "button": {
    "fade": {
      "_type": "animate",
      "from": { "opacity": "0" },
      "to": { "opacity": "1" }
    },
    
    "~loading": {
      "animation-name": "button-fade",
      "animation-duration": "0.3s"
    }
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Conceptual Compiled Output (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`@keyframes button-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}

.button {
  &--loading {
    animation-name: button-fade;
    animation-duration: 0.3s;
  }
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};