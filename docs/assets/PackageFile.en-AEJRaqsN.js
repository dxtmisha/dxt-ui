import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/PackageFile - Package.json Manager`}),`
`,c.jsx(n.h1,{id:`packagefile-class`,children:`PackageFile Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PackageFile`}),` class represents a `,c.jsx(n.strong,{children:`package configuration wrapper`}),` designed for reading and analyzing `,c.jsx(n.code,{children:`package.json`}),` files within the workspace. It parses package metadata, scripts, versioning, and validation flags, enabling automatic build and publish flows across mono-repo workspaces.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Metadata Resolution`}),` — Extracts standard details like name, version, and custom flags.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Validation Checking`}),` — Validates version consistency and checks for test/no-publish package status.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Command Synthesis`}),` — Resolves build and publishing commands based on the available scripts in `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Path Integration`}),` — Interacts with `,c.jsx(n.code,{children:`PropertiesFile`}),` to load file contents synchronously.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`Initialize by passing the path of the directory containing the `,c.jsx(n.code,{children:`package.json`}),` file.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PackageFile } from '@dxtmisha/scripts'

// Instantiate for a specific package directory
const pkg = new PackageFile('packages/constructor')

if (pkg.is()) {
  console.log(pkg.getName()) // "@dxtmisha/constructor"
}
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`verification`,children:`Verification`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Checks if the directory contains a valid `,c.jsx(n.code,{children:`package.json`}),` file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isVersionConsistency(version?: string): boolean`}),` — Checks if the package version matches the specified target version.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isTest(): boolean`}),` — Checks if the package is flagged as a test package (`,c.jsx(n.code,{children:`ui-test`}),` is true).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isNoPublish(): boolean`}),` — Checks if the package should not be published (`,c.jsx(n.code,{children:`ui-no-publish`}),` or `,c.jsx(n.code,{children:`private`}),` is true).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`data--paths`,children:`Data & Paths`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): Record<string, any>`}),` — Returns the parsed package JSON contents.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(): string`}),` — Returns the package name, or defaults to the joined directory path if not defined.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getVersion(): string`}),` — Returns the package version (defaults to `,c.jsx(n.code,{children:`'0.0.0'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getScripts(): Record<string, string>`}),` — Returns the scripts defined in `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDir(): string[]`}),` — Returns the package directory path segments.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPath(): string[]`}),` — Returns the absolute path segments pointing to the package's `,c.jsx(n.code,{children:`package.json`}),` file.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`command-resolution`,children:`Command Resolution`}),`
`,c.jsx(n.h3,{id:`getcodebuildorrecovery`,children:c.jsx(n.code,{children:`getCodeBuildOrRecovery`})}),`
`,c.jsx(n.p,{children:`Resolves the script name to execute for building the package, prioritizing recovery scripts over standard build scripts.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const pkg = new PackageFile('packages/core')
const buildCmd = pkg.getCodeBuildOrRecovery()
// Returns: "build-recovery" (if exists) or "build" (if exists) or undefined
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string | undefined`})]}),`
`,c.jsx(n.h3,{id:`getcodepublish`,children:c.jsx(n.code,{children:`getCodePublish`})}),`
`,c.jsx(n.p,{children:`Synthesizes the terminal command required to publish the package to the npm registry.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const pkg = new PackageFile('packages/core')
const publishCmd = pkg.getCodePublish()
// Returns: "npm run publish-to-npm" (if script exists) or "npm publish --access public"
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`})]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};