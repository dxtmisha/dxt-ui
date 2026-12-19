import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/properties/types/Properties (property)`}),`
`,c.jsx(n.h1,{id:`property-property`,children:`Property (property)`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`property`}),` structural type serves as the foundational base for the generator. It instructs the compiler to assemble the target node into a standard native CSS property with its corresponding literal value.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Implicit Auto-detection:`}),` If no explicit `,c.jsx(n.code,{children:`_type`}),` is declared and the parser matching engine detects no symbolic aliases in the node key, the system `,c.jsx(n.strong,{children:`automatically and natively defaults`}),` to the `,c.jsx(n.code,{children:`property`}),` type.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`standard-assignment-implicit`,children:`Standard Assignment (Implicit)`}),`
`,c.jsxs(n.p,{children:[`In the vast majority of configurations, explicitly declaring the `,c.jsx(n.code,{children:`property`}),` type is redundant. Passing a primitive key-value pair (string or number) inherently forces the engine to compile a standard CSS property.`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Input Configuration (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "button": {
    "padding": "12px 16px",
    "border-radius": "8px"
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Conceptual Compiled Output (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.button {
  padding: 12px 16px;
  border-radius: 8px;
}
`})}),`
`,c.jsxs(n.h2,{id:`expanded-assignment-explicit-property-type`,children:[`Expanded Assignment (Explicit `,c.jsx(n.code,{children:`property`}),` type)`]}),`
`,c.jsxs(n.p,{children:[`Declaring the type explicitly becomes mandatory when the value demands a complex object architecture utilizing compiler configuration logic (such as passing the `,c.jsx(n.code,{children:`_var: true`}),` modifier to initialize a variable alongside it, or utilizing internal `,c.jsx(n.code,{children:`_rename`}),` logic), all while maintaining the core structural behavior of a native CSS property.`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Input Configuration (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "button": {
    "custom-offset": {
      "_type": "property",
      "value": "24px",
      "_rename": "margin-bottom"
    }
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Conceptual Compiled Output (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.button {
  margin-bottom: 24px;
}
`})}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`property`}),` type fundamentally drives all localized stylesheet generations inside `,c.jsx(n.code,{children:`dxt-ui`}),`, laying the pure CSS architectural groundwork preceding any BEM logic, media query compilation, or dynamic variable evaluations.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};