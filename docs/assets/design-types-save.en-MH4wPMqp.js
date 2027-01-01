import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/7. Commands/dxt-types-save - Save AI Type Definitions`}),`
`,c.jsx(t.h1,{id:`dxt-types-save`,children:`dxt-types-save`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`dxt-types-save`}),` command compiles and saves AI-optimized TypeScript definitions from cached/prepared list files without invoking AI generation models. It generates type definitions rapidly, verifies that the developer guide exists, and compiles MCP server resources.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Fast Offline Saving`}),`: Combines processed declarations from the `,c.jsx(t.code,{children:`ai-types-list`}),` directory without spending tokens or making AI network requests.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cached Description Restoration`}),`: Restores `,c.jsx(t.code,{children:`ai-description.md`}),` from `,c.jsx(t.code,{children:`ai-types-list/ai-description.md`}),` without calling AI; if the cached file is missing, falls back to AI generation when configured.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`MCP Resource Compilation`}),`: Prepares MCP resources and metadata for the library.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`how-does-it-work`,children:`How does it work?`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Read Processed List`}),`: Scans the `,c.jsx(t.code,{children:`ai-types-list`}),` directory for prepared type definitions.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Assemble `,c.jsx(t.code,{children:`ai-types.md`})]}),`: Joins and writes the complete AI-optimized TypeScript type reference.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ensure Description`}),`: Restores `,c.jsx(t.code,{children:`ai-description.md`}),` from `,c.jsx(t.code,{children:`ai-types-list/ai-description.md`}),` if cached, or generates it via AI if the cache file is missing.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Generate MCP Config`}),`: Compiles Model Context Protocol resources via `,c.jsx(t.code,{children:`DesignTypesMcp`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsxs(t.p,{children:[`Run the type saver via `,c.jsx(t.code,{children:`npx`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-types-save
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--prompts`}),` (`,c.jsx(t.code,{children:`-p`}),`) (Optional): Input directory containing prompt files. Defaults to `,c.jsx(t.code,{children:`ai-resources`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--dir`}),` (`,c.jsx(t.code,{children:`-d`}),`) (Optional): Input directory containing declaration files. Defaults to the temporary compilation directory (`,c.jsx(t.code,{children:`ai-types-temp`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--dist`}),` (Optional): Output directory containing compiled JavaScript files. Defaults to `,c.jsx(t.code,{children:`dist`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Run `,c.jsx(t.code,{children:`npx dxt-types-save --help`}),` to print the full list of available options.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};