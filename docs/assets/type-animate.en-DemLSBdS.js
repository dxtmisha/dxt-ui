import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/properties/types/Animation (animate)`}),`
`,c.jsx(t.h1,{id:`animation-animate`,children:`Animation (animate)`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`animate`}),` structural type is utilized to generate native CSS `,c.jsx(t.code,{children:`@keyframes`}),` rules. Each nested object property is interpreted as an individual animation frame (frame), where the keys serve as either percentages (`,c.jsx(t.code,{children:`0%`}),`, `,c.jsx(t.code,{children:`50%`}),`, `,c.jsx(t.code,{children:`100%`}),`) or keywords (`,c.jsx(t.code,{children:`from`}),`, `,c.jsx(t.code,{children:`to`}),`).`]}),`
`,c.jsxs(t.p,{children:[`The animation identifier is generated automatically based on its nesting position (utilizing parent prefixes), ensuring local name uniqueness across the `,c.jsx(t.code,{children:`dxt-ui`}),` design landscape.`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Input Configuration (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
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
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Conceptual Compiled Output (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@keyframes button-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}

.button {
  &--loading {
    animation-name: button-fade;
    animation-duration: 0.3s;
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};