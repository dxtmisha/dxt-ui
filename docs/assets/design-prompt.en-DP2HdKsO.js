import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/7. Commands/dxt-prompt - Consolidated AI Prompt Generator`}),`
`,c.jsx(n.h1,{id:`dxt-prompt`,children:`dxt-prompt`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`dxt-prompt`}),` command generates a consolidated AI prompt file `,c.jsx(n.code,{children:`ai-prompt.md`}),` at the project root. This file packages all coding guidelines, BEM class rules, SCSS styling standards, and Vue component guidelines to configure AI assistant coding agents.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Centralized Guidelines`}),`: Integrates all global and component-specific instructions into one file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Directory Scanning`}),`: Recursively scans configured module directories for local prompts and definitions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Rule Consistency`}),`: Merges raw Markdown prompt templates for Vue and general coding structures to ensure the AI follows strict architecture rules.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`how-does-it-work`,children:`How does it work?`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Scan Directories`}),`: The script scans directories defined in the project configuration (like `,c.jsx(n.code,{children:`src/`}),` modules).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Collect Prompts`}),`: It collects prompt items and system rules from local files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Assemble Context`}),`: It merges global guidelines, Vue-specific instructions, and any high-priority commands into a structured system template.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Generate Output`}),`: It writes the final compiled instructions to `,c.jsx(n.code,{children:`ai-prompt.md`}),` in the project root.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,c.jsxs(n.p,{children:[`Run the prompt generator via `,c.jsx(n.code,{children:`npx`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-prompt
`})}),`
`,c.jsxs(n.p,{children:[`This will automatically generate or update the `,c.jsx(n.code,{children:`ai-prompt.md`}),` file.`]}),`
`,c.jsxs(n.p,{children:[`To also generate the MCP configuration files, add the `,c.jsx(n.code,{children:`--mcp`}),` (`,c.jsx(n.code,{children:`-m`}),`) option:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-prompt --mcp
`})}),`
`,c.jsxs(n.p,{children:[`Run `,c.jsx(n.code,{children:`npx dxt-prompt --help`}),` to print the full list of available options.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};