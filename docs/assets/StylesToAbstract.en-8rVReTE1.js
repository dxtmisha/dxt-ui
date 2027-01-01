import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/StylesToAbstract - Base Class for Style Conversion`}),`
`,c.jsx(n.h1,{id:`stylestoabstract-class`,children:`StylesToAbstract Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`StylesToAbstract`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`StylesToAbstract`}),` class serves as the foundation for all style conversion mechanisms. It provides a standardized interface and a set of helper methods for translating design properties into CSS-compatible structures.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Standardized Processing Pipeline`}),` — Ensures all sub-classes follow the same `,c.jsx(n.code,{children:`make`}),` → `,c.jsx(n.code,{children:`treatment`}),` → `,c.jsx(n.code,{children:`addSpace`}),` workflow.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Property Context Management`}),` — Automatically manages the current design property, indentation levels, and tree position.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flexible Content Delegation`}),` — Supports recursive property processing via callables.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Path and Name Resolution`}),` — Built-in helpers to extract and normalize property names and CSS values.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`As an abstract class, `,c.jsx(n.code,{children:`StylesToAbstract`}),` cannot be instantiated directly. It serves as a base for specific style converters.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`property: PropertyItemsItem`}),` — the current branch of the property tree being processed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`space: string`}),` — the indentation string (e.g., `,c.jsx(n.code,{children:`"  "`}),` or `,c.jsx(n.code,{children:`"\\t"`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`content?: () => string[]`}),` — a callable function used to process sub-properties (optional).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`first?: boolean`}),` — indicates if this is the first element in the current list/tree level (optional, default: `,c.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Example: Creating a concrete implementation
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
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): string[]`}),` — The main entry point. Orchestrates the transformation and adds the required indentation to each line.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`abstract`,children:`Abstract`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`treatment(): string[]`}),` — Defines the specific conversion logic for translating property data into a style structure. Subclasses must implement this method.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};