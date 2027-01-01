import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/properties/types/Subclass (subclass)`}),`
`,c.jsx(t.h1,{id:`subclass-subclass`,children:`Subclass (subclass)`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`subclass`}),` type is designated for conceptualizing nested structural blocks conforming to the BEM (Block-Element-Modifier) architectural methodology. Assigning this type forces the compiler to generate a deeply nested descendant CSS class firmly rooted to the parent identifier (e.g., `,c.jsx(t.code,{children:`&__element`}),`).`]}),`
`,c.jsxs(t.p,{children:[`The optimal standard practice for initiating a subclass branch utilizes the `,c.jsx(t.code,{children:`#`}),` prefix. For rigid and explicit structural assignments, the `,c.jsx(t.code,{children:`subclass`}),` type may be statically assigned utilizing the internal `,c.jsx(t.code,{children:`_type`}),` property. Both methodologies emit parallel internal structures.`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Input Configuration (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "card": {
    "padding": "16px",
    
    "#icon": {                   // Utilizing the # alias prefix
      "width": "24px"
    },
    
    "content": {                 // Explicit structural type assignment
      "_type": "subclass",
      "display": "flex"
    }
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Conceptual Compiled Output (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.card {
  padding: 16px;

  &__icon {
    width: 24px;
  }

  &__content {
    display: flex;
  }
}
`})}),`
`,c.jsxs(t.p,{children:[`Utilizing `,c.jsx(t.code,{children:`subclass`}),` explicitly governs CSS scope isolation, fundamentally averting global namespace collisions and tying dependent components intimately to the primary architectural parent.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};