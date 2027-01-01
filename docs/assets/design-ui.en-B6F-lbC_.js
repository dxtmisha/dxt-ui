import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/7. Commands/dxt-ui - UI Design System Orchestrator`}),`
`,c.jsx(t.h1,{id:`dxt-ui`,children:`dxt-ui`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`dxt-ui`}),` command is the central orchestrator for building and initializing the Design System UI component library. It coordinates style generation, documentation building, component structures, package exports, and API typings.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Component Scaffolding and Updates`}),`: Initializes new components or batch-updates existing component structures and SCSS assets.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Package Export Management`}),`: Automatically configures the library's `,c.jsx(t.code,{children:`package.json`}),` with correct export mappings for SASS styles, plugins, media assets, and TypeScript typings.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Building Pipeline`}),`: Triggers styling compilations (`,c.jsx(t.code,{children:`Styles`}),`), documentation builds (`,c.jsx(t.code,{children:`DesignWiki`}),`), web type wrappers, and media listing generators in sequence.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`how-does-it-work`,children:`How does it work?`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Clear Cache`}),`: The script resets the local property build caches.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Compile Core SASS & Wiki`}),`: Resolves global SCSS variable mappings and compiles the core Markdown component documentation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Initialize Components`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`If a component `,c.jsx(t.code,{children:`name`}),` is supplied, it scaffolds that specific component structure (HTML, script setups, SCSS stylesheets).`]}),`
`,c.jsx(t.li,{children:`If no name is provided, it batch-updates all registered components.`}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Update package.json`}),`: Sets up package exports mapping entries for CSS, SASS, Vue Plugins, and Type files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Compile Library Artifacts`}),`: Spawns tasks to output libraries for assets, plugins, web types, and component listings.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsxs(t.p,{children:[`Run the orchestrator via `,c.jsx(t.code,{children:`npx`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-ui
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--name`}),` (`,c.jsx(t.code,{children:`-n`}),`) (Optional): The name of a specific component to initialize or update. If omitted, all components are updated.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Run `,c.jsx(t.code,{children:`npx dxt-ui --help`}),` to print the full list of available options.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};