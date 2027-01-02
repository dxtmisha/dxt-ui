import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/7. Commands/dxt-wiki-storm - WebStorm IDE Metadata Generator`}),`
`,c.jsx(t.h1,{id:`dxt-wiki-storm`,children:`dxt-wiki-storm`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`dxt-wiki-storm`}),` command generates a `,c.jsx(t.code,{children:`web-types.json`}),` file inside the compilation folder. This file contains metadata detailing component tags, attributes, properties, and events for JetBrains IDEs (like WebStorm and IntelliJ IDEA) to enable rich autocompletion and documentation tooltips.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`JetBrains Integration`}),`: Feeds IDE Intellisense directly, allowing WebStorm to recognize custom Vue components and their configurations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Metadata Extraction`}),`: Loops through all active components in the library to inspect and parse properties, events, and slots.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Standardized Schema`}),`: Outputs data strictly adhering to the standard Web-Types schema format.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`how-does-it-work`,children:`How does it work?`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Verify Context`}),`: The script reads the workspace `,c.jsx(t.code,{children:`package.json`}),` to extract the package name and version.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Collect Components`}),`: Iterates through all registered design system components using a component helper.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Parse Component APIs`}),`: Instantiates a helper scanner for each component to read and format its props, events, and options.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Generate JSON`}),`: Combines the scanned info into a single `,c.jsx(t.code,{children:`web-types.json`}),` contribution object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Save Asset`}),`: Saves the file inside the build directory (by default, `,c.jsx(t.code,{children:`dist/web-types.json`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsxs(t.p,{children:[`Run the metadata compiler via `,c.jsx(t.code,{children:`npx`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-wiki-storm
`})}),`
`,c.jsxs(t.p,{children:[`The command takes no options; the output directory is determined by the build configuration (by default, `,c.jsx(t.code,{children:`dist`}),`).`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};