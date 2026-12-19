import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/1. Project Setup`}),`
`,c.jsx(n.h1,{id:`project-setup`,children:`Project Setup`}),`
`,c.jsx(n.p,{children:`Before you start designing components, you need to prepare the work environment and configure the project files. The system requires key ecosystem packages and specific builder settings.`}),`
`,c.jsx(n.h2,{id:`1-installing-dependencies`,children:`1. Installing Dependencies`}),`
`,c.jsxs(n.p,{children:[`Install the full set of necessary `,c.jsx(n.code,{children:`@dxtmisha`}),` packages using your package manager:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm install @dxtmisha/configuration @dxtmisha/constructor @dxtmisha/functional @dxtmisha/functional-basic @dxtmisha/media @dxtmisha/styles @dxtmisha/scripts @dxtmisha/test @dxtmisha/wiki
`})}),`
`,c.jsx(n.h2,{id:`2-project-configuration-designconfigjson`,children:`2. Project Configuration (design.config.json)`}),`
`,c.jsxs(n.p,{children:[`Create a `,c.jsx(n.code,{children:`design.config.json`}),` file in the root directory of your project. This file defines global parameters for your design system, such as project name and documentation language.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "project": "Ui",
  "name": "my-design",
  "wikiLanguage": "en"
}
`})}),`
`,c.jsx(n.p,{children:c.jsxs(n.em,{children:[`Note: You can use the `,c.jsx(n.code,{children:`"extends"`}),` property to inherit configuration from other packages.`]})}),`
`,c.jsx(n.h2,{id:`3-configuring-vite-viteconfigts`,children:`3. Configuring Vite (vite.config.ts)`}),`
`,c.jsxs(n.p,{children:[`For correct building, it is recommended to use the pre-defined `,c.jsx(n.code,{children:`viteComponents`}),` object from the `,c.jsx(n.code,{children:`@dxtmisha/configuration`}),` package. It contains all necessary plugins and settings for working with components and documentation.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { viteComponents } from '@dxtmisha/configuration/viteComponents'

// https://vite.dev/config/
export default viteComponents
`})}),`
`,c.jsx(n.h2,{id:`4-configuring-typescript-tsconfigappjson`,children:`4. Configuring TypeScript (tsconfig.app.json)`}),`
`,c.jsxs(n.p,{children:[`Add MDX file support to your TypeScript configuration. To do this, add `,c.jsx(n.code,{children:`@types/mdx`}),` to the `,c.jsx(n.code,{children:`types`}),` array in the `,c.jsx(n.code,{children:`compilerOptions`}),` section.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "compilerOptions": {
    "types": [
      "@types/mdx"
    ]
  }
}
`})}),`
`,c.jsx(n.h2,{id:`5-adding-run-commands-packagejson`,children:`5. Adding Run Commands (package.json)`}),`
`,c.jsxs(n.p,{children:[`Add the following scripts to your `,c.jsx(n.code,{children:`package.json`}),` to automate code generation, documentation, and typing processes:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "scripts": {
    "ui": "dxt-ui",
    "wiki-storm": "dxt-wiki-storm",
    "types": "npm run ui && npm run build && npm run wiki-storm && dxt-types",
    "screenshot": "dxt-screenshot",
    "prepublishOnly": "npm run ui && npm run build && npm run wiki-storm && dxt-types-save"
  }
}
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`ui`}),`: Launches the main UI component generation cycle.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`wiki-storm`}),`: Generates and updates files for Wiki/Storybook.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`types`}),`: Runs the full build cycle and updates data types.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`screenshot`}),`: Runs visual regression testing and generates screenshots.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`prepublishOnly`}),`: Performs a full build, documentation generation, and type snapshot saving before publishing the package.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};