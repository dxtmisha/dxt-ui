import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Functions/getPackageJson - Get package.json content`}),`
`,c.jsx(n.h1,{id:`getpackagejson`,children:c.jsx(n.code,{children:`getPackageJson`})}),`
`,c.jsxs(n.p,{children:[`The function returns the content of the `,c.jsx(n.code,{children:`package.json`}),` file.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: PropertiesFilePath`}),` — optional path to a directory or a `,c.jsx(n.code,{children:`package.json`}),` file.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`Record<string, any> | undefined`}),` — the content of the `,c.jsx(n.code,{children:`package.json`}),` file or `,c.jsx(n.code,{children:`undefined`}),` if the file could not be read.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.p,{children:[`The function uses the `,c.jsx(n.code,{children:`PropertiesFile.readFile`}),` method to load the content of the `,c.jsx(n.code,{children:`package.json`}),` file. If a `,c.jsx(n.code,{children:`path`}),` parameter is provided, it reads `,c.jsx(n.code,{children:`package.json`}),` from the specified location; otherwise, it reads the default `,c.jsx(n.code,{children:`package.json`}),` specified in the configuration.`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getPackageJson } from '@dxtmisha/scripts'

const packageJson = getPackageJson()
if (packageJson) {
  console.log(\`Package Name: \${packageJson.name}\`)
}

const customPackageJson = getPackageJson(['packages', 'functional'])
if (customPackageJson) {
  console.log(\`Custom Package Name: \${customPackageJson.name}\`)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};