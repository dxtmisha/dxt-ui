import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignTypescript - Type Metadata Analyzer`}),`
`,c.jsx(t.h1,{id:`designtypescript-class`,children:`DesignTypescript Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`DesignTypescript`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignTypescript`}),` class provides a high-level wrapper around the TypeScript Compiler API, allowing programmatic analysis of source code metadata. It specializes in extracting structured information from interfaces and type aliases, making it an essential tool for generating documentation, validation schemas, or optimized type definitions for AI assistants.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Compiler API Integration`}),` — Seamlessly interacts with TypeScript's internal program and type checker.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Deep Type Extraction`}),` — Resolves complex property types, literal unions, and optionality.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Documentation Retrieval`}),` — Automatically extracts JSDoc comments to preserve developer-written context.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`AST-Aware Parsing`}),` — Navigates the Abstract Syntax Tree (AST) to reliably identify interfaces and type declarations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Literal Value Discovery`}),` — Intelligently broadens literal unions into usable string/number options.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:`Initialize the analyzer by providing the path to a TypeScript source file. You can also specify custom compiler options to match your project's environment.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string`}),` — The absolute or relative path to the `,c.jsx(t.code,{children:`.ts`}),` file (default is `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ts.CompilerOptions`}),` — Optional TypeScript compiler configuration (default is `,c.jsx(t.code,{children:`{}`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const analyzer = new DesignTypescript('src/types/component.ts')
const types = analyzer.getTypes()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`data-acquisition`,children:`Data Acquisition`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTypes(): DesignTypescriptList`}),` — Scans the source file and returns an array of all detected type and interface metadata.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getType(name: string): DesignTypescriptItem | undefined`}),` — Retrieves metadata for a specific type or interface by its name.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-metadata-analysis-workflow`,children:`The Metadata Analysis Workflow`}),`
`,c.jsxs(t.p,{children:[`When analyzing a file, `,c.jsx(t.code,{children:`DesignTypescript`}),` performs the following steps:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Program Creation`}),`: It initializes a TypeScript Program and Type Checker for the specified file.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Node Traversal`}),`: It visits every node in the AST, specifically seeking `,c.jsx(t.code,{children:`TypeAliasDeclaration`}),` and `,c.jsx(t.code,{children:`InterfaceDeclaration`}),` nodes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Property Resolution`}),`: For each identified type, it queries the Type Checker to retrieve its properties (even those inherited).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Information Synthesis`}),`: For every property, it builds a metadata object containing:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Name`}),`: The property identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Type`}),`: A clean string representation of the type (e.g., `,c.jsx(t.code,{children:`'string | number'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Options`}),`: If the property is a literal union, it extracts the actual values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Description`}),`: The associated JSDoc comment.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`role-in-the-toolchain`,children:`Role in the Toolchain`}),`
`,c.jsxs(t.p,{children:[`This class is frequently used by other generators (like `,c.jsx(t.code,{children:`DesignTypes`}),` or `,c.jsx(t.code,{children:`DesignCommand`}),`) to bridge the gap between static code and dynamic logic. By providing a clean API to the complex TypeScript Compiler, it allows the design system to remain "type-aware" across all its automated processes.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};