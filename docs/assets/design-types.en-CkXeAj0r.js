import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/7. Commands/dxt-types - AI Type Definition Generator`}),`
`,c.jsx(t.h1,{id:`dxt-types`,children:`dxt-types`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`dxt-types`}),` command compiles, sanitizes, and compresses TypeScript declaration files (`,c.jsx(t.code,{children:`.d.ts`}),`) into AI-optimized type definitions. It filters out internal details and uses AI to generate developer instructions.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Declaration Processing`}),`: Recursively collects `,c.jsx(t.code,{children:`.d.ts`}),` files from compile output folders (e.g., `,c.jsx(t.code,{children:`dist/`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Encapsulation Filtering`}),`: Automatically strips out private, protected, and non-exported members to keep only the public API surface.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`AI Optimization`}),`: Uses an AI model to clean up comments and produce a highly compressed, token-efficient `,c.jsx(t.code,{children:`ai-types.md`}),` file.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Developer Guide Generation`}),`: Automatically prompts AI to draft a structured overview of library features and saves it to `,c.jsx(t.code,{children:`ai-developer.md`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`how-does-it-work`,children:`How does it work?`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Scan Declarations`}),`: The script crawls the target build folder for declaration files (`,c.jsx(t.code,{children:`.d.ts`}),`), ignoring Vue component and wiki files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Consolidate Code`}),`: Combines all matching files into a single in-memory text payload.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`AI Cleaning (API Surface)`}),`: Sends the text to the AI to strip internal comments/imports, filter out private details, and compress the code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Save Types`}),`: Saves the cleaned type list to `,c.jsx(t.code,{children:`ai-types.md`}),` along with guidelines on package exports.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`AI Guide Generation`}),`: Asks the AI to generate a technical summary of the library and writes it to `,c.jsx(t.code,{children:`ai-developer.md`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsxs(t.p,{children:[`Run the type compiler via `,c.jsx(t.code,{children:`npx`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-types
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--prompts`}),` (`,c.jsx(t.code,{children:`-p`}),`) (Optional): Input directory containing prompt files. Defaults to `,c.jsx(t.code,{children:`ai-resources`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--dir`}),` (`,c.jsx(t.code,{children:`-d`}),`) (Optional): Input directory containing declaration files. Defaults to the temporary compilation directory (`,c.jsx(t.code,{children:`ai-types-temp`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--dist`}),` (Optional): Output directory containing compiled JavaScript files. Defaults to `,c.jsx(t.code,{children:`dist`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Run `,c.jsx(t.code,{children:`npx dxt-types --help`}),` to print the full list of available options.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};