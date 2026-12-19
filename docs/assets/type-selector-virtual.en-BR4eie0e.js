import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/properties/types/Pseudo-classes and pseudo-elements (selector, virtual)`}),`
`,c.jsx(n.h1,{id:`pseudo-classes-and-pseudo-elements-selector-virtual`,children:`Pseudo-classes and pseudo-elements (selector, virtual)`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`selector`}),` and `,c.jsx(n.code,{children:`virtual`}),` structural types are designed to style native browser interaction states and generated elements (specifically, pseudo-classes like `,c.jsx(n.code,{children:`:hover`}),`, `,c.jsx(n.code,{children:`:focus`}),` and pseudo-elements like `,c.jsx(n.code,{children:`::before`}),`, `,c.jsx(n.code,{children:`::after`}),`). The compiler inherently binds these structures to the parent block utilizing fundamental SCSS conventions (`,c.jsx(n.code,{children:`&:`}),` and `,c.jsx(n.code,{children:`&::`}),`).`]}),`
`,c.jsxs(n.p,{children:[`These types can be initialized using the explicit shortcuts `,c.jsx(n.code,{children:`:`}),` (for selectors) and `,c.jsx(n.code,{children:`::`}),` (for virtual elements). Furthermore, the majority of standard browser keys (such as `,c.jsx(n.code,{children:`hover`}),`, `,c.jsx(n.code,{children:`active`}),`, `,c.jsx(n.code,{children:`before`}),`) are natively recognized and automatically parsed by the compiler without requiring strict prefixes.`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Input Configuration (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[`For pseudo-elements (`,c.jsx(n.code,{children:`virtual`}),`), the compiler automatically injects the foundational `,c.jsx(n.code,{children:`content: ""`}),` property into the output, making manual declaration entirely redundant.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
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
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Conceptual Compiled Output (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.button {
  padding: 12px;

  &:hover { opacity: 0.8; }
  
  &::after {
    content: "";
    position: absolute;
    inset: 0;
  }
  
  &:active { transform: scale(0.95); }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};