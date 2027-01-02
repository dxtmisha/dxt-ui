import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/properties/types/Properties (property)`}),`
`,c.jsx(t.h1,{id:`property-property`,children:`Property (property)`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`property`}),` structural type serves as the foundational base for the generator. It instructs the compiler to assemble the target node into a standard native CSS property with its corresponding literal value.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Implicit Auto-detection:`}),` If no explicit `,c.jsx(t.code,{children:`_type`}),` is declared and the parser matching engine detects no symbolic aliases in the node key, the system `,c.jsx(t.strong,{children:`automatically and natively defaults`}),` to the `,c.jsx(t.code,{children:`property`}),` type.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`standard-assignment-implicit`,children:`Standard Assignment (Implicit)`}),`
`,c.jsxs(t.p,{children:[`In the vast majority of configurations, explicitly declaring the `,c.jsx(t.code,{children:`property`}),` type is redundant. Passing a primitive key-value pair (string or number) inherently forces the engine to compile a standard CSS property.`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Input Configuration (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "padding": "12px 16px",
    "border-radius": "8px"
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Conceptual Compiled Output (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.button {
  padding: 12px 16px;
  border-radius: 8px;
}
`})}),`
`,c.jsxs(t.h2,{id:`expanded-assignment-explicit-property-type`,children:[`Expanded Assignment (Explicit `,c.jsx(t.code,{children:`property`}),` type)`]}),`
`,c.jsxs(t.p,{children:[`Declaring the type explicitly becomes mandatory when the value demands a complex object architecture utilizing compiler configuration logic (such as passing the `,c.jsx(t.code,{children:`_var: true`}),` modifier to initialize a variable alongside it, or utilizing internal `,c.jsx(t.code,{children:`_rename`}),` logic), all while maintaining the core structural behavior of a native CSS property.`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Input Configuration (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "custom-offset": {
      "_type": "property",
      "value": "24px",
      "_rename": "margin-bottom"
    }
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Conceptual Compiled Output (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.button {
  margin-bottom: 24px;
}
`})}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`property`}),` type fundamentally drives all localized stylesheet generations inside `,c.jsx(t.code,{children:`dxt-ui`}),`, laying the pure CSS architectural groundwork preceding any BEM logic, media query compilation, or dynamic variable evaluations.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};