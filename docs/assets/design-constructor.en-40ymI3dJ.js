import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/7. Commands/dxt-constructor - Component Constructor Scaffolding`}),`
`,c.jsx(n.h1,{id:`dxt-constructor`,children:`dxt-constructor`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`dxt-constructor`}),` command provides automated generation of core constructor files, types, properties configurations, and library entry points for components in the design system. It uses `,c.jsx(n.code,{children:`DesignConstructors`}),` and `,c.jsx(n.code,{children:`DesignConstructor`}),` underneath to orchestrate bulk or targeted component initialization.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Targeted or Bulk Generation`}),`: Detects empty structural folders or accepts a specific component name to scaffold constructor assets.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Style Consolidation`}),`: Automatically generates and aggregates component SCSS exports in `,c.jsx(n.code,{children:`packages/library/style.scss`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Complete Code & Types Scaffolding`}),`: Automatically creates properties configurations (`,c.jsx(n.code,{children:`properties.json`}),`), types (`,c.jsx(n.code,{children:`types.ts`}),`, `,c.jsx(n.code,{children:`basicTypes.ts`}),`), component styling files (`,c.jsx(n.code,{children:`style.scss`}),`), code files (`,c.jsx(n.code,{children:`Constructors.ts`}),`, `,c.jsx(n.code,{children:`ConstructorsDesign.tsx`}),`), and exports structure (`,c.jsx(n.code,{children:`index.ts`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`how-does-it-work`,children:`How does it work?`}),`
`,c.jsx(n.p,{children:`The constructor scaffolding workflow automates component integration:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`The script identifies the targeted component name passed via the `,c.jsx(n.code,{children:`--name`}),` option, or automatically scans the configured system directory for all component names.`]}),`
`,c.jsxs(n.li,{children:[`It clears the shared `,c.jsx(n.code,{children:`PropertiesCache`}),` to ensure the generation uses completely up-to-date configuration states.`]}),`
`,c.jsxs(n.li,{children:[`For each component, it invokes the `,c.jsx(n.code,{children:`DesignConstructor`}),` generator to construct properties JSON, properties TypeScript types, basic types, styles, code files, and entry index structures.`]}),`
`,c.jsxs(n.li,{children:[`It loops through all component directories to collect their individual styles and compiles them into a centralized `,c.jsx(n.code,{children:`@forward`}),` rule set.`]}),`
`,c.jsxs(n.li,{children:[`It updates `,c.jsx(n.code,{children:`package.json`}),` exports to expose the component's entry points and writes the library mapping files.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`how-to-configure-and-run`,children:`How to configure and run`}),`
`,c.jsx(n.p,{children:`No complex configurations are necessary to run the constructor builder. The tool is designed to scan the constructors directories and integrate them seamlessly.`}),`
`,c.jsx(n.p,{children:`To scaffold all component constructors in the workspace, run:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-constructor
`})}),`
`,c.jsxs(n.p,{children:[`To target a specific component (e.g. `,c.jsx(n.code,{children:`Button`}),`), specify its name via the `,c.jsx(n.code,{children:`--name`}),` (`,c.jsx(n.code,{children:`-n`}),`) option:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-constructor --name Button
`})}),`
`,c.jsxs(n.p,{children:[`Run `,c.jsx(n.code,{children:`npx dxt-constructor --help`}),` to print the full list of available options.`]}),`
`,c.jsx(n.h2,{id:`generated-file-structure`,children:`Generated File Structure`}),`
`,c.jsx(n.p,{children:`When a component constructor is initialized or updated, the tool scaffolds the following files inside its directory:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`properties.json`}),`: Keeps the raw component properties configuration.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props.ts`}),`: Defines React/Vue prop structures based on configurations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`types.ts`}),` & `,c.jsx(n.code,{children:`basicTypes.ts`}),`: Contains standard TypeScript types.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`style.scss`}),`: Manages component baseline SCSS styles.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Constructors.ts`}),` & `,c.jsx(n.code,{children:`ConstructorsDesign.tsx`}),`: Holds the constructor's core behavior code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index.ts`}),`: Exposes public interfaces and exports.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};