import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/2. AI/7. Project & IDE Integration`}),`
`,c.jsx(n.h1,{id:`integrating-aidd-into-projects--ides`,children:`Integrating AIDD into Projects & IDEs`}),`
`,c.jsxs(n.p,{children:[`To roll out the AI-Driven Development (AIDD) infrastructure in a new application or external project leveraging the `,c.jsx(n.code,{children:`dxt-ui`}),` library, perform the following standard setup.`]}),`
`,c.jsx(n.h2,{id:`step-1-installing-the-scripts-package`,children:`Step 1: Installing the Scripts Package`}),`
`,c.jsxs(n.p,{children:[`To enable automated documentation aggregation from all installed `,c.jsx(n.code,{children:`@dxtmisha/*`}),` dependencies, install `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm install @dxtmisha/scripts --save-dev
`})}),`
`,c.jsx(n.h2,{id:`step-2-configuring-packagejson`,children:`Step 2: Configuring package.json`}),`
`,c.jsxs(n.p,{children:[`Add the prompt generator commands to the `,c.jsx(n.code,{children:`scripts`}),` section of your root `,c.jsx(n.code,{children:`package.json`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "scripts": {
    "prompt": "dxt-prompt",
    "postinstall": "npm run prompt"
  }
}
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`"prompt": "dxt-prompt"`})}),` — Manual execution of `,c.jsx(n.code,{children:`ai-prompt.md`}),` generation at any development point.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`"postinstall": "npm run prompt"`})}),` — Automatic generation immediately after `,c.jsx(n.code,{children:`npm install`}),` or `,c.jsx(n.code,{children:`npm update`}),`, ensuring the AI context stays synchronized whenever new `,c.jsx(n.code,{children:`@dxtmisha/*`}),` versions are installed.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`step-3-configuring-gitignore`,children:`Step 3: Configuring .gitignore`}),`
`,c.jsxs(n.p,{children:[`Generated artifacts and temporary files should not be tracked by Git. Add them to `,c.jsx(n.code,{children:`.gitignore`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-gitignore`,children:`ai-prompt.md
ai-types.md
ai-description.md
ai-mcp-resources.json
ai-mcp-all-resources.json
ai-mcp-all-resources.ts
ai-tmp
ai-types-temp
`})}),`
`,c.jsx(n.h2,{id:`step-4-configuring-ai-agent-system-instructions`,children:`Step 4: Configuring AI Agent System Instructions`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`ai-prompt.md`}),` file achieves peak effectiveness when the AI assistant is strictly obligated to read it at the start of each session. Create a system rules file based on your development environment:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Antigravity IDE / Agent Customizations:`}),` `,c.jsx(n.code,{children:`.agents/rules/main.md`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cursor IDE:`}),` `,c.jsx(n.code,{children:`.cursorrules`}),` or `,c.jsx(n.code,{children:`.cursor/rules/*.mdc`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Windsurf IDE:`}),` `,c.jsx(n.code,{children:`.windsurfrules`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Claude Code / CLI:`}),` `,c.jsx(n.code,{children:`CLAUDE.md`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`GitHub Copilot / Codex:`}),` `,c.jsx(n.code,{children:`AGENTS.md`})]}),`
`]}),`
`,c.jsx(n.p,{children:`Insert the mandatory directive block into the rules file:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-markdown`,children:`# AI Agent Rules

## Preparation for Work (MANDATORY GUARD)
**🔴 STOP! DO NOT PROCEED UNTIL YOU DO THIS 🔴**
At the beginning of a conversation session or before starting work on code/plans, you MUST read the \`ai-prompt.md\` file located in the project root COMPLETELY in full, from the first line to the very last line, without skipping any sections or reading only partially.
Once \`ai-prompt.md\` has been read during the current session, you do NOT need to re-read it on every single turn, unless you need to refresh your context or verify specific guidelines.
If \`ai-prompt.md\` exceeds the single view line limit, make consecutive calls to view tool parameters to cover every single line of the file.
This is your absolute priority. You must strictly adhere to all rules specified in \`ai-prompt.md\`.
`})}),`
`,c.jsx(n.h2,{id:`step-5-initial-generation-and-verification`,children:`Step 5: Initial Generation and Verification`}),`
`,c.jsx(n.p,{children:`Once configured, run the prompt aggregation script:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run prompt
`})}),`
`,c.jsxs(n.p,{children:[`The root `,c.jsx(n.code,{children:`ai-prompt.md`}),` file will be generated, consolidating `,c.jsx(n.code,{children:`@dxtmisha/d1`}),` UI contracts, `,c.jsx(n.code,{children:`@dxtmisha/functional`}),` reactive utilities, `,c.jsx(n.code,{children:`@dxtmisha/styles`}),` SCSS tokens, and core engineering standards.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};