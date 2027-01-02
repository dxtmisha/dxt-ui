import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/7. Commands/dxt-constructor - Component Constructor Scaffolding`}),`
`,c.jsx(t.h1,{id:`dxt-constructor`,children:`dxt-constructor`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`dxt-constructor`}),` command provides automated generation of core constructor files, types, properties configurations, and library entry points for components in the design system. It uses `,c.jsx(t.code,{children:`DesignConstructors`}),` and `,c.jsx(t.code,{children:`DesignConstructor`}),` underneath to orchestrate bulk or targeted component initialization.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Targeted or Bulk Generation`}),`: Detects empty structural folders or accepts a specific component name to scaffold constructor assets.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Style Consolidation`}),`: Automatically generates and aggregates component SCSS exports in `,c.jsx(t.code,{children:`packages/library/style.scss`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Complete Code & Types Scaffolding`}),`: Automatically creates properties configurations (`,c.jsx(t.code,{children:`properties.json`}),`), types (`,c.jsx(t.code,{children:`types.ts`}),`, `,c.jsx(t.code,{children:`basicTypes.ts`}),`), component styling files (`,c.jsx(t.code,{children:`style.scss`}),`), code files (`,c.jsx(t.code,{children:`Constructors.ts`}),`, `,c.jsx(t.code,{children:`ConstructorsDesign.tsx`}),`), and exports structure (`,c.jsx(t.code,{children:`index.ts`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`how-does-it-work`,children:`How does it work?`}),`
`,c.jsx(t.p,{children:`The constructor scaffolding workflow automates component integration:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`The script identifies the targeted component name passed via the `,c.jsx(t.code,{children:`--name`}),` option, or automatically scans the configured system directory for all component names.`]}),`
`,c.jsxs(t.li,{children:[`It clears the shared `,c.jsx(t.code,{children:`PropertiesCache`}),` to ensure the generation uses completely up-to-date configuration states.`]}),`
`,c.jsxs(t.li,{children:[`For each component, it invokes the `,c.jsx(t.code,{children:`DesignConstructor`}),` generator to construct properties JSON, properties TypeScript types, basic types, styles, code files, and entry index structures.`]}),`
`,c.jsxs(t.li,{children:[`It loops through all component directories to collect their individual styles and compiles them into a centralized `,c.jsx(t.code,{children:`@forward`}),` rule set.`]}),`
`,c.jsxs(t.li,{children:[`It updates `,c.jsx(t.code,{children:`package.json`}),` exports to expose the component's entry points and writes the library mapping files.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`how-to-configure-and-run`,children:`How to configure and run`}),`
`,c.jsx(t.p,{children:`No complex configurations are necessary to run the constructor builder. The tool is designed to scan the constructors directories and integrate them seamlessly.`}),`
`,c.jsx(t.p,{children:`To scaffold all component constructors in the workspace, run:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-constructor
`})}),`
`,c.jsxs(t.p,{children:[`To target a specific component (e.g. `,c.jsx(t.code,{children:`Button`}),`), specify its name via the `,c.jsx(t.code,{children:`--name`}),` (`,c.jsx(t.code,{children:`-n`}),`) option:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-constructor --name Button
`})}),`
`,c.jsxs(t.p,{children:[`Run `,c.jsx(t.code,{children:`npx dxt-constructor --help`}),` to print the full list of available options.`]}),`
`,c.jsx(t.h2,{id:`generated-file-structure`,children:`Generated File Structure`}),`
`,c.jsx(t.p,{children:`When a component constructor is initialized or updated, the tool scaffolds the following files inside its directory:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`properties.json`}),`: Keeps the raw component properties configuration.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props.ts`}),`: Defines React/Vue prop structures based on configurations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`types.ts`}),` & `,c.jsx(t.code,{children:`basicTypes.ts`}),`: Contains standard TypeScript types.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`style.scss`}),`: Manages component baseline SCSS styles.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Constructors.ts`}),` & `,c.jsx(t.code,{children:`ConstructorsDesign.tsx`}),`: Holds the constructor's core behavior code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index.ts`}),`: Exposes public interfaces and exports.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};