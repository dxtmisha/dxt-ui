import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Functions/run - Execute Package Command`}),`
`,c.jsx(t.h1,{id:`run`,children:c.jsx(t.code,{children:`run`})}),`
`,c.jsx(t.p,{children:`Asynchronous utility function to execute a shell command inside the working directory of a specified package.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`packageFile: PackageFile`}),` — Package file representation object providing the package name and directory path.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`command: string`}),` — Shell command string to execute.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`showStdout: boolean`}),` — `,c.jsxs(t.em,{children:[`(optional, default `,c.jsx(t.code,{children:`false`}),`)`]}),` Flag to output `,c.jsx(t.code,{children:`stdout`}),` to console.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`showStderr: boolean`}),` — `,c.jsxs(t.em,{children:[`(optional, default `,c.jsx(t.code,{children:`false`}),`)`]}),` Flag to output `,c.jsx(t.code,{children:`stderr`}),` to console.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`Promise<boolean>`}),` — Resolves to `,c.jsx(t.code,{children:`true`}),` if the command completed successfully (exit code 0), or `,c.jsx(t.code,{children:`false`}),` on failure.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.p,{children:[`The function executes the command asynchronously using `,c.jsx(t.code,{children:`child_process.exec`}),` within the package directory resolved via `,c.jsx(t.code,{children:`packageFile.getDir()`}),`. If execution errors occur, the function catches the exception, logs error details, and returns `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PackageFile, run } from '@dxtmisha/scripts'

const packageFile = new PackageFile(['packages', 'core'])
const success = await run(packageFile, 'npm run build', true, true)

if (success) {
  console.log('Package built successfully')
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};