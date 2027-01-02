import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/properties/types/Variables (var)`}),`
`,c.jsx(t.h1,{id:`variables-var`,children:`Variables (var)`}),`
`,c.jsxs(t.p,{children:[`The property generation engine provides two distinct methodologies for managing CSS Custom Properties (variables): explicit variable declaration utilizing the structural `,c.jsx(t.code,{children:`var`}),` type, and combinatorial generation encompassing both properties and variables via the `,c.jsx(t.code,{children:`_var: true`}),` boolean flag.`]}),`
`,c.jsxs(t.h2,{id:`declarative-assignment-type-var`,children:[`Declarative Assignment (Type `,c.jsx(t.code,{children:`var`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Assigning the `,c.jsx(t.code,{children:`var`}),` type (or utilizing its symbolic alias `,c.jsx(t.code,{children:`$`}),`) instructs the compiler to bypass standard CSS property generation. The target node is compiled strictly as a native CSS variable injected securely into the local compilation scope of the component.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Type Inheritance:`}),` The `,c.jsx(t.code,{children:`var`}),` type propagates structurally. If a parent node is declared as `,c.jsx(t.code,{children:`var`}),` (or prefixed with `,c.jsx(t.code,{children:`$`}),`), all structurally nested child nodes will inherently adopt the exact same type. There is no need to iteratively declare `,c.jsx(t.code,{children:`var`}),` on succeeding descendants.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Input Configuration (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "card": {
    "padding": {
      "_type": "var",
      "value": "16px"
    }
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsxs(t.em,{children:[`(Deploying the symbol alias `,c.jsx(t.code,{children:`$padding: "16px"`}),` yields an identical output structural tree).`]})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Conceptual Compiled Output (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.card {
  --card-padding: 16px;
}
`})}),`
`,c.jsxs(t.h2,{id:`combinatorial-generation-flag-_var`,children:[`Combinatorial Generation (Flag `,c.jsx(t.code,{children:`_var`}),`)`]}),`
`,c.jsx(t.p,{children:`Component architectures frequently require rendering a conventional physical CSS attribute while abstracting its core value strictly behind a dynamic CSS variable (vital for theming integrations or dynamic Vue runtime bindings).`}),`
`,c.jsxs(t.p,{children:[`This is achieved securely using the configuration flag `,c.jsx(t.code,{children:`_var: true`}),`. This modifier retains the target node's designated structure type (inherently `,c.jsx(t.code,{children:`property`}),` unless overridden), coercing the compiler to execute a dual-stage emission:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsx(t.li,{children:`Formulating and compiling a robust CSS variable initialized with the active literal value.`}),`
`,c.jsxs(t.li,{children:[`Formulating the target physical CSS property, structurally pointing its value to the evaluated `,c.jsx(t.code,{children:`var()`}),` function output.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Input Configuration (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "background": {
      "_var": true,
      "value": "blue"
    }
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Conceptual Compiled Output (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.button {
  --button-background: blue;
  background: var(--button-background);
}
`})}),`
`,c.jsxs(t.p,{children:[`Effectively, deploying the `,c.jsx(t.code,{children:`_var: true`}),` modifier permanently mitigates manual assignment repetition, automating the structural linkage between dynamic CSS variables and literal CSS properties inside configuration trees.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};