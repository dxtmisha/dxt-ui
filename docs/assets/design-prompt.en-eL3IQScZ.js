import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/7. Commands/dxt-prompt - Consolidated AI Prompt Generator`}),`
`,c.jsx(t.h1,{id:`dxt-prompt`,children:`dxt-prompt`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`dxt-prompt`}),` command generates a consolidated AI prompt file `,c.jsx(t.code,{children:`ai-prompt.md`}),` at the project root. This file packages all coding guidelines, BEM class rules, SCSS styling standards, and Vue component guidelines to configure AI assistant coding agents.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Centralized Guidelines`}),`: Integrates all global and component-specific instructions into one file.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Directory Scanning`}),`: Recursively scans configured module directories for local prompts and definitions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Rule Consistency`}),`: Merges raw Markdown prompt templates for Vue and general coding structures to ensure the AI follows strict architecture rules.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`how-does-it-work`,children:`How does it work?`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Scan Directories`}),`: The script scans directories defined in the project configuration (like `,c.jsx(t.code,{children:`src/`}),` modules).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Collect Prompts`}),`: It collects prompt items and system rules from local files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Assemble Context`}),`: It merges global guidelines, Vue-specific instructions, and any high-priority commands into a structured system template.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Generate Output`}),`: It writes the final compiled instructions to `,c.jsx(t.code,{children:`ai-prompt.md`}),` in the project root.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsxs(t.p,{children:[`Run the prompt generator via `,c.jsx(t.code,{children:`npx`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-prompt
`})}),`
`,c.jsxs(t.p,{children:[`This will automatically generate or update the `,c.jsx(t.code,{children:`ai-prompt.md`}),` file.`]}),`
`,c.jsxs(t.p,{children:[`To also generate the MCP configuration files, add the `,c.jsx(t.code,{children:`--mcp`}),` (`,c.jsx(t.code,{children:`-m`}),`) option:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-prompt --mcp
`})}),`
`,c.jsxs(t.p,{children:[`Run `,c.jsx(t.code,{children:`npx dxt-prompt --help`}),` to print the full list of available options.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};