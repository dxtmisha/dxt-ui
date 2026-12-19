import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/7. Commands/dxt-ui - UI Design System Orchestrator`}),`
`,c.jsx(n.h1,{id:`dxt-ui`,children:`dxt-ui`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`dxt-ui`}),` command is the central orchestrator for building and initializing the Design System UI component library. It coordinates style generation, documentation building, component structures, package exports, and API typings.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Component Scaffolding and Updates`}),`: Initializes new components or batch-updates existing component structures and SCSS assets.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Package Export Management`}),`: Automatically configures the library's `,c.jsx(n.code,{children:`package.json`}),` with correct export mappings for SASS styles, plugins, media assets, and TypeScript typings.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Building Pipeline`}),`: Triggers styling compilations (`,c.jsx(n.code,{children:`Styles`}),`), documentation builds (`,c.jsx(n.code,{children:`DesignWiki`}),`), web type wrappers, and media listing generators in sequence.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`how-does-it-work`,children:`How does it work?`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Clear Cache`}),`: The script resets the local property build caches.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Compile Core SASS & Wiki`}),`: Resolves global SCSS variable mappings and compiles the core Markdown component documentation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Initialize Components`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`If a component `,c.jsx(n.code,{children:`name`}),` is supplied, it scaffolds that specific component structure (HTML, script setups, SCSS stylesheets).`]}),`
`,c.jsx(n.li,{children:`If no name is provided, it batch-updates all registered components.`}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Update package.json`}),`: Sets up package exports mapping entries for CSS, SASS, Vue Plugins, and Type files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Compile Library Artifacts`}),`: Spawns tasks to output libraries for assets, plugins, web types, and component listings.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,c.jsxs(n.p,{children:[`Run the orchestrator via `,c.jsx(n.code,{children:`npx`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-ui
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--name`}),` (`,c.jsx(n.code,{children:`-n`}),`) (Optional): The name of a specific component to initialize or update. If omitted, all components are updated.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Run `,c.jsx(n.code,{children:`npx dxt-ui --help`}),` to print the full list of available options.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};