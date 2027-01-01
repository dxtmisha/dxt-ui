import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/1. Project Setup`}),`
`,c.jsx(t.h1,{id:`project-setup`,children:`Project Setup`}),`
`,c.jsx(t.p,{children:`Before you start designing components, you need to prepare the work environment and configure the project files. The system requires key ecosystem packages and specific builder settings.`}),`
`,c.jsx(t.h2,{id:`1-installing-dependencies`,children:`1. Installing Dependencies`}),`
`,c.jsxs(t.p,{children:[`Install the full set of necessary `,c.jsx(t.code,{children:`@dxtmisha`}),` packages using your package manager:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm install @dxtmisha/configuration @dxtmisha/constructor @dxtmisha/functional @dxtmisha/functional-basic @dxtmisha/media @dxtmisha/styles @dxtmisha/scripts @dxtmisha/test @dxtmisha/wiki
`})}),`
`,c.jsx(t.h2,{id:`2-project-configuration-designconfigjson`,children:`2. Project Configuration (design.config.json)`}),`
`,c.jsxs(t.p,{children:[`Create a `,c.jsx(t.code,{children:`design.config.json`}),` file in the root directory of your project. This file defines global parameters for your design system, such as project name and documentation language.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "project": "Ui",
  "name": "my-design",
  "wikiLanguage": "en"
}
`})}),`
`,c.jsx(t.p,{children:c.jsxs(t.em,{children:[`Note: You can use the `,c.jsx(t.code,{children:`"extends"`}),` property to inherit configuration from other packages.`]})}),`
`,c.jsx(t.h2,{id:`3-configuring-vite-viteconfigts`,children:`3. Configuring Vite (vite.config.ts)`}),`
`,c.jsxs(t.p,{children:[`For correct building, it is recommended to use the pre-defined `,c.jsx(t.code,{children:`viteComponents`}),` object from the `,c.jsx(t.code,{children:`@dxtmisha/configuration`}),` package. It contains all necessary plugins and settings for working with components and documentation.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { viteComponents } from '@dxtmisha/configuration/viteComponents'

// https://vite.dev/config/
export default viteComponents
`})}),`
`,c.jsx(t.h2,{id:`4-configuring-typescript-tsconfigappjson`,children:`4. Configuring TypeScript (tsconfig.app.json)`}),`
`,c.jsxs(t.p,{children:[`Add MDX file support to your TypeScript configuration. To do this, add `,c.jsx(t.code,{children:`@types/mdx`}),` to the `,c.jsx(t.code,{children:`types`}),` array in the `,c.jsx(t.code,{children:`compilerOptions`}),` section.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "compilerOptions": {
    "types": [
      "@types/mdx"
    ]
  }
}
`})}),`
`,c.jsx(t.h2,{id:`5-adding-run-commands-packagejson`,children:`5. Adding Run Commands (package.json)`}),`
`,c.jsxs(t.p,{children:[`Add the following scripts to your `,c.jsx(t.code,{children:`package.json`}),` to automate code generation, documentation, and typing processes:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "scripts": {
    "ui": "dxt-ui",
    "wiki-storm": "dxt-wiki-storm",
    "types": "npm run ui && npm run build && npm run wiki-storm && dxt-types",
    "screenshot": "dxt-screenshot",
    "prepublishOnly": "npm run ui && npm run build && npm run wiki-storm && dxt-types-save"
  }
}
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`ui`}),`: Launches the main UI component generation cycle.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`wiki-storm`}),`: Generates and updates files for Wiki/Storybook.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`types`}),`: Runs the full build cycle and updates data types.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`screenshot`}),`: Runs visual regression testing and generates screenshots.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`prepublishOnly`}),`: Performs a full build, documentation generation, and type snapshot saving before publishing the package.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};