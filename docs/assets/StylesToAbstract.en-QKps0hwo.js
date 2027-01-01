import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/StylesToAbstract - Base Class for Style Conversion`}),`
`,c.jsx(t.h1,{id:`stylestoabstract-class`,children:`StylesToAbstract Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`StylesToAbstract`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`StylesToAbstract`}),` class serves as the foundation for all style conversion mechanisms. It provides a standardized interface and a set of helper methods for translating design properties into CSS-compatible structures.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Standardized Processing Pipeline`}),` — Ensures all sub-classes follow the same `,c.jsx(t.code,{children:`make`}),` → `,c.jsx(t.code,{children:`treatment`}),` → `,c.jsx(t.code,{children:`addSpace`}),` workflow.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Property Context Management`}),` — Automatically manages the current design property, indentation levels, and tree position.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flexible Content Delegation`}),` — Supports recursive property processing via callables.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Path and Name Resolution`}),` — Built-in helpers to extract and normalize property names and CSS values.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`As an abstract class, `,c.jsx(t.code,{children:`StylesToAbstract`}),` cannot be instantiated directly. It serves as a base for specific style converters.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`property: PropertyItemsItem`}),` — the current branch of the property tree being processed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`space: string`}),` — the indentation string (e.g., `,c.jsx(t.code,{children:`"  "`}),` or `,c.jsx(t.code,{children:`"\\t"`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`content?: () => string[]`}),` — a callable function used to process sub-properties (optional).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`first?: boolean`}),` — indicates if this is the first element in the current list/tree level (optional, default: `,c.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Example: Creating a concrete implementation
class StylesToCustom extends StylesToAbstract {
  protected treatment(): string[] {
    // Defines the specific conversion logic
    return [
      \`\${this.getName()} {\`,
      \`  content: \${this.getValue()};\`,
      '}'
    ]
  }
}
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): string[]`}),` — The main entry point. Orchestrates the transformation and adds the required indentation to each line.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`abstract`,children:`Abstract`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`treatment(): string[]`}),` — Defines the specific conversion logic for translating property data into a style structure. Subclasses must implement this method.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};