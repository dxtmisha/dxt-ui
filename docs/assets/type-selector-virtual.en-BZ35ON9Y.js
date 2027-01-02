import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/properties/types/Pseudo-classes and pseudo-elements (selector, virtual)`}),`
`,c.jsx(t.h1,{id:`pseudo-classes-and-pseudo-elements-selector-virtual`,children:`Pseudo-classes and pseudo-elements (selector, virtual)`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`selector`}),` and `,c.jsx(t.code,{children:`virtual`}),` structural types are designed to style native browser interaction states and generated elements (specifically, pseudo-classes like `,c.jsx(t.code,{children:`:hover`}),`, `,c.jsx(t.code,{children:`:focus`}),` and pseudo-elements like `,c.jsx(t.code,{children:`::before`}),`, `,c.jsx(t.code,{children:`::after`}),`). The compiler inherently binds these structures to the parent block utilizing fundamental SCSS conventions (`,c.jsx(t.code,{children:`&:`}),` and `,c.jsx(t.code,{children:`&::`}),`).`]}),`
`,c.jsxs(t.p,{children:[`These types can be initialized using the explicit shortcuts `,c.jsx(t.code,{children:`:`}),` (for selectors) and `,c.jsx(t.code,{children:`::`}),` (for virtual elements). Furthermore, the majority of standard browser keys (such as `,c.jsx(t.code,{children:`hover`}),`, `,c.jsx(t.code,{children:`active`}),`, `,c.jsx(t.code,{children:`before`}),`) are natively recognized and automatically parsed by the compiler without requiring strict prefixes.`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Input Configuration (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`For pseudo-elements (`,c.jsx(t.code,{children:`virtual`}),`), the compiler automatically injects the foundational `,c.jsx(t.code,{children:`content: ""`}),` property into the output, making manual declaration entirely redundant.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "padding": "12px",
    
    ":hover": {                  // Explicit pseudo-class (selector, : prefix)
      "opacity": "0.8"
    },
    
    "::after": {                 // Explicit pseudo-element (virtual, :: prefix)
      "position": "absolute",
      "inset": "0"
    },
    
    "active": {                  // Implicit declaration (auto-detected)
      "transform": "scale(0.95)"
    }
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Conceptual Compiled Output (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.button {
  padding: 12px;

  &:hover { opacity: 0.8; }
  
  &::after {
    content: "";
    position: absolute;
    inset: 0;
  }
  
  &:active { transform: scale(0.95); }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};