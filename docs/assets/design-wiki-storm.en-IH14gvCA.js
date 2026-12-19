import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/7. Commands/dxt-wiki-storm - WebStorm IDE Metadata Generator`}),`
`,c.jsx(n.h1,{id:`dxt-wiki-storm`,children:`dxt-wiki-storm`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`dxt-wiki-storm`}),` command generates a `,c.jsx(n.code,{children:`web-types.json`}),` file inside the compilation folder. This file contains metadata detailing component tags, attributes, properties, and events for JetBrains IDEs (like WebStorm and IntelliJ IDEA) to enable rich autocompletion and documentation tooltips.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`JetBrains Integration`}),`: Feeds IDE Intellisense directly, allowing WebStorm to recognize custom Vue components and their configurations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Metadata Extraction`}),`: Loops through all active components in the library to inspect and parse properties, events, and slots.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Standardized Schema`}),`: Outputs data strictly adhering to the standard Web-Types schema format.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`how-does-it-work`,children:`How does it work?`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Verify Context`}),`: The script reads the workspace `,c.jsx(n.code,{children:`package.json`}),` to extract the package name and version.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Collect Components`}),`: Iterates through all registered design system components using a component helper.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Parse Component APIs`}),`: Instantiates a helper scanner for each component to read and format its props, events, and options.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Generate JSON`}),`: Combines the scanned info into a single `,c.jsx(n.code,{children:`web-types.json`}),` contribution object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Save Asset`}),`: Saves the file inside the build directory (by default, `,c.jsx(n.code,{children:`dist/web-types.json`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,c.jsxs(n.p,{children:[`Run the metadata compiler via `,c.jsx(n.code,{children:`npx`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-wiki-storm
`})}),`
`,c.jsxs(n.p,{children:[`The command takes no options; the output directory is determined by the build configuration (by default, `,c.jsx(n.code,{children:`dist`}),`).`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};