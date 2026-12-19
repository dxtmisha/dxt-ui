import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Functions/run - Execute Package Command`}),`
`,c.jsx(n.h1,{id:`run`,children:c.jsx(n.code,{children:`run`})}),`
`,c.jsx(n.p,{children:`Asynchronous utility function to execute a shell command inside the working directory of a specified package.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`packageFile: PackageFile`}),` — Package file representation object providing the package name and directory path.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`command: string`}),` — Shell command string to execute.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`showStdout: boolean`}),` — `,c.jsxs(n.em,{children:[`(optional, default `,c.jsx(n.code,{children:`false`}),`)`]}),` Flag to output `,c.jsx(n.code,{children:`stdout`}),` to console.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`showStderr: boolean`}),` — `,c.jsxs(n.em,{children:[`(optional, default `,c.jsx(n.code,{children:`false`}),`)`]}),` Flag to output `,c.jsx(n.code,{children:`stderr`}),` to console.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`Promise<boolean>`}),` — Resolves to `,c.jsx(n.code,{children:`true`}),` if the command completed successfully (exit code 0), or `,c.jsx(n.code,{children:`false`}),` on failure.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.p,{children:[`The function executes the command asynchronously using `,c.jsx(n.code,{children:`child_process.exec`}),` within the package directory resolved via `,c.jsx(n.code,{children:`packageFile.getDir()`}),`. If execution errors occur, the function catches the exception, logs error details, and returns `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PackageFile, run } from '@dxtmisha/scripts'

const packageFile = new PackageFile(['packages', 'core'])
const success = await run(packageFile, 'npm run build', true, true)

if (success) {
  console.log('Package built successfully')
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};