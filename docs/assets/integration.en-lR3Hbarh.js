import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/2. AI/7. Project & IDE Integration`}),`
`,c.jsx(t.h1,{id:`integrating-aidd-into-projects--ides`,children:`Integrating AIDD into Projects & IDEs`}),`
`,c.jsxs(t.p,{children:[`To roll out the AI-Driven Development (AIDD) infrastructure in a new application or external project leveraging the `,c.jsx(t.code,{children:`dxt-ui`}),` library, perform the following standard setup.`]}),`
`,c.jsx(t.h2,{id:`step-1-installing-the-scripts-package`,children:`Step 1: Installing the Scripts Package`}),`
`,c.jsxs(t.p,{children:[`To enable automated documentation aggregation from all installed `,c.jsx(t.code,{children:`@dxtmisha/*`}),` dependencies, install `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm install @dxtmisha/scripts --save-dev
`})}),`
`,c.jsx(t.h2,{id:`step-2-configuring-packagejson`,children:`Step 2: Configuring package.json`}),`
`,c.jsxs(t.p,{children:[`Add the prompt generator commands to the `,c.jsx(t.code,{children:`scripts`}),` section of your root `,c.jsx(t.code,{children:`package.json`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "scripts": {
    "prompt": "dxt-prompt",
    "postinstall": "npm run prompt"
  }
}
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`"prompt": "dxt-prompt"`})}),` — Manual execution of `,c.jsx(t.code,{children:`ai-prompt.md`}),` generation at any development point.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`"postinstall": "npm run prompt"`})}),` — Automatic generation immediately after `,c.jsx(t.code,{children:`npm install`}),` or `,c.jsx(t.code,{children:`npm update`}),`, ensuring the AI context stays synchronized whenever new `,c.jsx(t.code,{children:`@dxtmisha/*`}),` versions are installed.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`step-3-configuring-gitignore`,children:`Step 3: Configuring .gitignore`}),`
`,c.jsxs(t.p,{children:[`Generated artifacts and temporary files should not be tracked by Git. Add them to `,c.jsx(t.code,{children:`.gitignore`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-gitignore`,children:`ai-prompt.md
ai-types.md
ai-description.md
ai-mcp-resources.json
ai-mcp-all-resources.json
ai-mcp-all-resources.ts
ai-tmp
ai-types-temp
`})}),`
`,c.jsx(t.h2,{id:`step-4-configuring-ai-agent-system-instructions`,children:`Step 4: Configuring AI Agent System Instructions`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`ai-prompt.md`}),` file achieves peak effectiveness when the AI assistant is strictly obligated to read it at the start of each session. Create a system rules file based on your development environment:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Antigravity IDE / Agent Customizations:`}),` `,c.jsx(t.code,{children:`.agents/rules/main.md`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cursor IDE:`}),` `,c.jsx(t.code,{children:`.cursorrules`}),` or `,c.jsx(t.code,{children:`.cursor/rules/*.mdc`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Windsurf IDE:`}),` `,c.jsx(t.code,{children:`.windsurfrules`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Claude Code / CLI:`}),` `,c.jsx(t.code,{children:`CLAUDE.md`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`GitHub Copilot / Codex:`}),` `,c.jsx(t.code,{children:`AGENTS.md`})]}),`
`]}),`
`,c.jsx(t.p,{children:`Insert the mandatory directive block into the rules file:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-markdown`,children:`# AI Agent Rules

## Preparation for Work (MANDATORY GUARD)
**🔴 STOP! DO NOT PROCEED UNTIL YOU DO THIS 🔴**
At the beginning of a conversation session or before starting work on code/plans, you MUST read the \`ai-prompt.md\` file located in the project root COMPLETELY in full, from the first line to the very last line, without skipping any sections or reading only partially.
Once \`ai-prompt.md\` has been read during the current session, you do NOT need to re-read it on every single turn, unless you need to refresh your context or verify specific guidelines.
If \`ai-prompt.md\` exceeds the single view line limit, make consecutive calls to view tool parameters to cover every single line of the file.
This is your absolute priority. You must strictly adhere to all rules specified in \`ai-prompt.md\`.
`})}),`
`,c.jsx(t.h2,{id:`step-5-initial-generation-and-verification`,children:`Step 5: Initial Generation and Verification`}),`
`,c.jsx(t.p,{children:`Once configured, run the prompt aggregation script:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm run prompt
`})}),`
`,c.jsxs(t.p,{children:[`The root `,c.jsx(t.code,{children:`ai-prompt.md`}),` file will be generated, consolidating `,c.jsx(t.code,{children:`@dxtmisha/d1`}),` UI contracts, `,c.jsx(t.code,{children:`@dxtmisha/functional`}),` reactive utilities, `,c.jsx(t.code,{children:`@dxtmisha/styles`}),` SCSS tokens, and core engineering standards.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};