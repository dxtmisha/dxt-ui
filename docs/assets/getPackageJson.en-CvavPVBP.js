import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Functions/getPackageJson - Get package.json content`}),`
`,c.jsx(t.h1,{id:`getpackagejson`,children:c.jsx(t.code,{children:`getPackageJson`})}),`
`,c.jsxs(t.p,{children:[`The function returns the content of the `,c.jsx(t.code,{children:`package.json`}),` file.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path?: PropertiesFilePath`}),` — optional path to a directory or a `,c.jsx(t.code,{children:`package.json`}),` file.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`Record<string, any> | undefined`}),` — the content of the `,c.jsx(t.code,{children:`package.json`}),` file or `,c.jsx(t.code,{children:`undefined`}),` if the file could not be read.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.p,{children:[`The function uses the `,c.jsx(t.code,{children:`PropertiesFile.readFile`}),` method to load the content of the `,c.jsx(t.code,{children:`package.json`}),` file. If a `,c.jsx(t.code,{children:`path`}),` parameter is provided, it reads `,c.jsx(t.code,{children:`package.json`}),` from the specified location; otherwise, it reads the default `,c.jsx(t.code,{children:`package.json`}),` specified in the configuration.`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getPackageJson } from '@dxtmisha/scripts'

const packageJson = getPackageJson()
if (packageJson) {
  console.log(\`Package Name: \${packageJson.name}\`)
}

const customPackageJson = getPackageJson(['packages', 'functional'])
if (customPackageJson) {
  console.log(\`Custom Package Name: \${customPackageJson.name}\`)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};