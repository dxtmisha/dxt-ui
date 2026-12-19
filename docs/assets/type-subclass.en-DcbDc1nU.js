import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/properties/types/Subclass (subclass)`}),`
`,c.jsx(n.h1,{id:`subclass-subclass`,children:`Subclass (subclass)`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`subclass`}),` type is designated for conceptualizing nested structural blocks conforming to the BEM (Block-Element-Modifier) architectural methodology. Assigning this type forces the compiler to generate a deeply nested descendant CSS class firmly rooted to the parent identifier (e.g., `,c.jsx(n.code,{children:`&__element`}),`).`]}),`
`,c.jsxs(n.p,{children:[`The optimal standard practice for initiating a subclass branch utilizes the `,c.jsx(n.code,{children:`#`}),` prefix. For rigid and explicit structural assignments, the `,c.jsx(n.code,{children:`subclass`}),` type may be statically assigned utilizing the internal `,c.jsx(n.code,{children:`_type`}),` property. Both methodologies emit parallel internal structures.`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Input Configuration (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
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
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Conceptual Compiled Output (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.card {
  padding: 16px;

  &__icon {
    width: 24px;
  }

  &__content {
    display: flex;
  }
}
`})}),`
`,c.jsxs(n.p,{children:[`Utilizing `,c.jsx(n.code,{children:`subclass`}),` explicitly governs CSS scope isolation, fundamentally averting global namespace collisions and tying dependent components intimately to the primary architectural parent.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};