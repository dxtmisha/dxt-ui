import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/properties/types/Variables (var)`}),`
`,c.jsx(n.h1,{id:`variables-var`,children:`Variables (var)`}),`
`,c.jsxs(n.p,{children:[`The property generation engine provides two distinct methodologies for managing CSS Custom Properties (variables): explicit variable declaration utilizing the structural `,c.jsx(n.code,{children:`var`}),` type, and combinatorial generation encompassing both properties and variables via the `,c.jsx(n.code,{children:`_var: true`}),` boolean flag.`]}),`
`,c.jsxs(n.h2,{id:`declarative-assignment-type-var`,children:[`Declarative Assignment (Type `,c.jsx(n.code,{children:`var`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Assigning the `,c.jsx(n.code,{children:`var`}),` type (or utilizing its symbolic alias `,c.jsx(n.code,{children:`$`}),`) instructs the compiler to bypass standard CSS property generation. The target node is compiled strictly as a native CSS variable injected securely into the local compilation scope of the component.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Type Inheritance:`}),` The `,c.jsx(n.code,{children:`var`}),` type propagates structurally. If a parent node is declared as `,c.jsx(n.code,{children:`var`}),` (or prefixed with `,c.jsx(n.code,{children:`$`}),`), all structurally nested child nodes will inherently adopt the exact same type. There is no need to iteratively declare `,c.jsx(n.code,{children:`var`}),` on succeeding descendants.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Input Configuration (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "card": {
    "padding": {
      "_type": "var",
      "value": "16px"
    }
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsxs(n.em,{children:[`(Deploying the symbol alias `,c.jsx(n.code,{children:`$padding: "16px"`}),` yields an identical output structural tree).`]})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Conceptual Compiled Output (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.card {
  --card-padding: 16px;
}
`})}),`
`,c.jsxs(n.h2,{id:`combinatorial-generation-flag-_var`,children:[`Combinatorial Generation (Flag `,c.jsx(n.code,{children:`_var`}),`)`]}),`
`,c.jsx(n.p,{children:`Component architectures frequently require rendering a conventional physical CSS attribute while abstracting its core value strictly behind a dynamic CSS variable (vital for theming integrations or dynamic Vue runtime bindings).`}),`
`,c.jsxs(n.p,{children:[`This is achieved securely using the configuration flag `,c.jsx(n.code,{children:`_var: true`}),`. This modifier retains the target node's designated structure type (inherently `,c.jsx(n.code,{children:`property`}),` unless overridden), coercing the compiler to execute a dual-stage emission:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsx(n.li,{children:`Formulating and compiling a robust CSS variable initialized with the active literal value.`}),`
`,c.jsxs(n.li,{children:[`Formulating the target physical CSS property, structurally pointing its value to the evaluated `,c.jsx(n.code,{children:`var()`}),` function output.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Input Configuration (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "button": {
    "background": {
      "_var": true,
      "value": "blue"
    }
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Conceptual Compiled Output (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.button {
  --button-background: blue;
  background: var(--button-background);
}
`})}),`
`,c.jsxs(n.p,{children:[`Effectively, deploying the `,c.jsx(n.code,{children:`_var: true`}),` modifier permanently mitigates manual assignment repetition, automating the structural linkage between dynamic CSS variables and literal CSS properties inside configuration trees.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};