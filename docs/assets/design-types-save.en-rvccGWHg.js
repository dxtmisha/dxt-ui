import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/7. Commands/dxt-types-save - Save AI Type Definitions`}),`
`,c.jsx(n.h1,{id:`dxt-types-save`,children:`dxt-types-save`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`dxt-types-save`}),` command compiles and saves AI-optimized TypeScript definitions from cached/prepared list files without invoking AI generation models. It generates type definitions rapidly, verifies that the developer guide exists, and compiles MCP server resources.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fast Offline Saving`}),`: Combines processed declarations from the `,c.jsx(n.code,{children:`ai-types-list`}),` directory without spending tokens or making AI network requests.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cached Description Restoration`}),`: Restores `,c.jsx(n.code,{children:`ai-description.md`}),` from `,c.jsx(n.code,{children:`ai-types-list/ai-description.md`}),` without calling AI; if the cached file is missing, falls back to AI generation when configured.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`MCP Resource Compilation`}),`: Prepares MCP resources and metadata for the library.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`how-does-it-work`,children:`How does it work?`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Read Processed List`}),`: Scans the `,c.jsx(n.code,{children:`ai-types-list`}),` directory for prepared type definitions.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Assemble `,c.jsx(n.code,{children:`ai-types.md`})]}),`: Joins and writes the complete AI-optimized TypeScript type reference.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ensure Description`}),`: Restores `,c.jsx(n.code,{children:`ai-description.md`}),` from `,c.jsx(n.code,{children:`ai-types-list/ai-description.md`}),` if cached, or generates it via AI if the cache file is missing.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Generate MCP Config`}),`: Compiles Model Context Protocol resources via `,c.jsx(n.code,{children:`DesignTypesMcp`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,c.jsxs(n.p,{children:[`Run the type saver via `,c.jsx(n.code,{children:`npx`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-types-save
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--prompts`}),` (`,c.jsx(n.code,{children:`-p`}),`) (Optional): Input directory containing prompt files. Defaults to `,c.jsx(n.code,{children:`ai-resources`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--dir`}),` (`,c.jsx(n.code,{children:`-d`}),`) (Optional): Input directory containing declaration files. Defaults to the temporary compilation directory (`,c.jsx(n.code,{children:`ai-types-temp`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--dist`}),` (Optional): Output directory containing compiled JavaScript files. Defaults to `,c.jsx(n.code,{children:`dist`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Run `,c.jsx(n.code,{children:`npx dxt-types-save --help`}),` to print the full list of available options.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};