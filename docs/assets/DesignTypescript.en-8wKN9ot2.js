import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignTypescript - Type Metadata Analyzer`}),`
`,c.jsx(n.h1,{id:`designtypescript-class`,children:`DesignTypescript Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`DesignTypescript`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DesignTypescript`}),` class provides a high-level wrapper around the TypeScript Compiler API, allowing programmatic analysis of source code metadata. It specializes in extracting structured information from interfaces and type aliases, making it an essential tool for generating documentation, validation schemas, or optimized type definitions for AI assistants.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Compiler API Integration`}),` — Seamlessly interacts with TypeScript's internal program and type checker.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Deep Type Extraction`}),` — Resolves complex property types, literal unions, and optionality.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Documentation Retrieval`}),` — Automatically extracts JSDoc comments to preserve developer-written context.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`AST-Aware Parsing`}),` — Navigates the Abstract Syntax Tree (AST) to reliably identify interfaces and type declarations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Literal Value Discovery`}),` — Intelligently broadens literal unions into usable string/number options.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:`Initialize the analyzer by providing the path to a TypeScript source file. You can also specify custom compiler options to match your project's environment.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string`}),` — The absolute or relative path to the `,c.jsx(n.code,{children:`.ts`}),` file (default is `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ts.CompilerOptions`}),` — Optional TypeScript compiler configuration (default is `,c.jsx(n.code,{children:`{}`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const analyzer = new DesignTypescript('src/types/component.ts')
const types = analyzer.getTypes()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`data-acquisition`,children:`Data Acquisition`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTypes(): DesignTypescriptList`}),` — Scans the source file and returns an array of all detected type and interface metadata.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getType(name: string): DesignTypescriptItem | undefined`}),` — Retrieves metadata for a specific type or interface by its name.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`the-metadata-analysis-workflow`,children:`The Metadata Analysis Workflow`}),`
`,c.jsxs(n.p,{children:[`When analyzing a file, `,c.jsx(n.code,{children:`DesignTypescript`}),` performs the following steps:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Program Creation`}),`: It initializes a TypeScript Program and Type Checker for the specified file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Node Traversal`}),`: It visits every node in the AST, specifically seeking `,c.jsx(n.code,{children:`TypeAliasDeclaration`}),` and `,c.jsx(n.code,{children:`InterfaceDeclaration`}),` nodes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Property Resolution`}),`: For each identified type, it queries the Type Checker to retrieve its properties (even those inherited).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Information Synthesis`}),`: For every property, it builds a metadata object containing:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Name`}),`: The property identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Type`}),`: A clean string representation of the type (e.g., `,c.jsx(n.code,{children:`'string | number'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Options`}),`: If the property is a literal union, it extracts the actual values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Description`}),`: The associated JSDoc comment.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`role-in-the-toolchain`,children:`Role in the Toolchain`}),`
`,c.jsxs(n.p,{children:[`This class is frequently used by other generators (like `,c.jsx(n.code,{children:`DesignTypes`}),` or `,c.jsx(n.code,{children:`DesignCommand`}),`) to bridge the gap between static code and dynamic logic. By providing a clean API to the complex TypeScript Compiler, it allows the design system to remain "type-aware" across all its automated processes.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};