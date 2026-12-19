import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/7. Commands/dxt-types - AI Type Definition Generator`}),`
`,c.jsx(n.h1,{id:`dxt-types`,children:`dxt-types`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`dxt-types`}),` command compiles, sanitizes, and compresses TypeScript declaration files (`,c.jsx(n.code,{children:`.d.ts`}),`) into AI-optimized type definitions. It filters out internal details and uses AI to generate developer instructions.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Declaration Processing`}),`: Recursively collects `,c.jsx(n.code,{children:`.d.ts`}),` files from compile output folders (e.g., `,c.jsx(n.code,{children:`dist/`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Encapsulation Filtering`}),`: Automatically strips out private, protected, and non-exported members to keep only the public API surface.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`AI Optimization`}),`: Uses an AI model to clean up comments and produce a highly compressed, token-efficient `,c.jsx(n.code,{children:`ai-types.md`}),` file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Developer Guide Generation`}),`: Automatically prompts AI to draft a structured overview of library features and saves it to `,c.jsx(n.code,{children:`ai-developer.md`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`how-does-it-work`,children:`How does it work?`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Scan Declarations`}),`: The script crawls the target build folder for declaration files (`,c.jsx(n.code,{children:`.d.ts`}),`), ignoring Vue component and wiki files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Consolidate Code`}),`: Combines all matching files into a single in-memory text payload.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`AI Cleaning (API Surface)`}),`: Sends the text to the AI to strip internal comments/imports, filter out private details, and compress the code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Save Types`}),`: Saves the cleaned type list to `,c.jsx(n.code,{children:`ai-types.md`}),` along with guidelines on package exports.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`AI Guide Generation`}),`: Asks the AI to generate a technical summary of the library and writes it to `,c.jsx(n.code,{children:`ai-developer.md`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,c.jsxs(n.p,{children:[`Run the type compiler via `,c.jsx(n.code,{children:`npx`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-types
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--prompts`}),` (`,c.jsx(n.code,{children:`-p`}),`) (Optional): Input directory containing prompt files. Defaults to `,c.jsx(n.code,{children:`ai-resources`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--dir`}),` (`,c.jsx(n.code,{children:`-d`}),`) (Optional): Input directory containing declaration files. Defaults to the temporary compilation directory (`,c.jsx(n.code,{children:`ai-types-temp`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--dist`}),` (Optional): Output directory containing compiled JavaScript files. Defaults to `,c.jsx(n.code,{children:`dist`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Run `,c.jsx(n.code,{children:`npx dxt-types --help`}),` to print the full list of available options.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};