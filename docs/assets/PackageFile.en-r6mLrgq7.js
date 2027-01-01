import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PackageFile - Package.json Manager`}),`
`,c.jsx(t.h1,{id:`packagefile-class`,children:`PackageFile Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PackageFile`}),` class represents a `,c.jsx(t.strong,{children:`package configuration wrapper`}),` designed for reading and analyzing `,c.jsx(t.code,{children:`package.json`}),` files within the workspace. It parses package metadata, scripts, versioning, and validation flags, enabling automatic build and publish flows across mono-repo workspaces.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Metadata Resolution`}),` — Extracts standard details like name, version, and custom flags.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Validation Checking`}),` — Validates version consistency and checks for test/no-publish package status.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Command Synthesis`}),` — Resolves build and publishing commands based on the available scripts in `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Path Integration`}),` — Interacts with `,c.jsx(t.code,{children:`PropertiesFile`}),` to load file contents synchronously.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`Initialize by passing the path of the directory containing the `,c.jsx(t.code,{children:`package.json`}),` file.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PackageFile } from '@dxtmisha/scripts'

// Instantiate for a specific package directory
const pkg = new PackageFile('packages/constructor')

if (pkg.is()) {
  console.log(pkg.getName()) // "@dxtmisha/constructor"
}
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`verification`,children:`Verification`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Checks if the directory contains a valid `,c.jsx(t.code,{children:`package.json`}),` file.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isVersionConsistency(version?: string): boolean`}),` — Checks if the package version matches the specified target version.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isTest(): boolean`}),` — Checks if the package is flagged as a test package (`,c.jsx(t.code,{children:`ui-test`}),` is true).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isNoPublish(): boolean`}),` — Checks if the package should not be published (`,c.jsx(t.code,{children:`ui-no-publish`}),` or `,c.jsx(t.code,{children:`private`}),` is true).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`data--paths`,children:`Data & Paths`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): Record<string, any>`}),` — Returns the parsed package JSON contents.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(): string`}),` — Returns the package name, or defaults to the joined directory path if not defined.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getVersion(): string`}),` — Returns the package version (defaults to `,c.jsx(t.code,{children:`'0.0.0'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getScripts(): Record<string, string>`}),` — Returns the scripts defined in `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDir(): string[]`}),` — Returns the package directory path segments.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPath(): string[]`}),` — Returns the absolute path segments pointing to the package's `,c.jsx(t.code,{children:`package.json`}),` file.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`command-resolution`,children:`Command Resolution`}),`
`,c.jsx(t.h3,{id:`getcodebuildorrecovery`,children:c.jsx(t.code,{children:`getCodeBuildOrRecovery`})}),`
`,c.jsx(t.p,{children:`Resolves the script name to execute for building the package, prioritizing recovery scripts over standard build scripts.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Example:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const pkg = new PackageFile('packages/core')
const buildCmd = pkg.getCodeBuildOrRecovery()
// Returns: "build-recovery" (if exists) or "build" (if exists) or undefined
`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string | undefined`})]}),`
`,c.jsx(t.h3,{id:`getcodepublish`,children:c.jsx(t.code,{children:`getCodePublish`})}),`
`,c.jsx(t.p,{children:`Synthesizes the terminal command required to publish the package to the npm registry.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Example:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const pkg = new PackageFile('packages/core')
const publishCmd = pkg.getCodePublish()
// Returns: "npm run publish-to-npm" (if script exists) or "npm publish --access public"
`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`})]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};