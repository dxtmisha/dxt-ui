import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/7. Commands/dxt-figma-layout - Figma Layout Integrator`}),`
`,c.jsx(t.h1,{id:`dxt-figma-layout`,children:`dxt-figma-layout`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`dxt-figma-layout`}),` command provides CLI access for fetching components layout and image structures directly from Figma. It utilizes the `,c.jsx(t.code,{children:`DesignFigma`}),` orchestrator and `,c.jsx(t.code,{children:`FigmaApi`}),` client internally to extract SVG image assets based on target Figma keys and node IDs.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Warning`}),`: A corporate Figma subscription (Figma Enterprise or Organization) is strictly required to execute this command and fetch target layout assets.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Image Fetching`}),`: Retrieves target vector and raster layouts from Figma files in clean SVG format.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Config-Driven Authentication`}),`: Automatically extracts the Figma API access token from the system configurations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flexible Options Support`}),`: Allows targeting specific files and specific nodes dynamically through CLI options.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`how-does-it-work`,children:`How does it work?`}),`
`,c.jsx(t.p,{children:`The layout integration workflow automates asset retrieval:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsx(t.li,{children:`The script reads the target Figma file key and optional node identifier passed via command line options.`}),`
`,c.jsxs(t.li,{children:[`It instantiates the `,c.jsx(t.code,{children:`DesignFigma`}),` controller, passing the target parameters along with the automatically resolved system Figma token.`]}),`
`,c.jsxs(t.li,{children:[`The underlying `,c.jsx(t.code,{children:`FigmaApi`}),` client issues a secure HTTP request to Figma's `,c.jsx(t.code,{children:`fileImages`}),` endpoint, requesting the nodes in SVG format with specific ID preservation parameters.`]}),`
`,c.jsx(t.li,{children:`It receives the image mapping containing URLs for the compiled assets and prints the resulting JSON map directly to the console.`}),`
`]}),`
`,c.jsx(t.h2,{id:`how-to-configure-and-run`,children:`How to configure and run`}),`
`,c.jsx(t.p,{children:`No complex setup is required to run the layout integrator. Ensure that your Figma API token is configured in the environment or properties configuration before execution.`}),`
`,c.jsx(t.p,{children:`To retrieve layout images, execute the command passing your Figma file key and specific node ID via options:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-figma-layout --file abc123xyz456 --node 1-24
`})}),`
`,c.jsx(t.h2,{id:`cli-options`,children:`CLI Options`}),`
`,c.jsx(t.p,{children:`The command accepts two named options:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--file`}),` (`,c.jsx(t.code,{children:`-f`}),`): The unique identifier of the Figma file (typically found in the Figma file URL).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--node`}),` (`,c.jsx(t.code,{children:`-n`}),`): The specific node ID inside the file (e.g. `,c.jsx(t.code,{children:`1-24`}),` or `,c.jsx(t.code,{children:`1:24`}),`) to fetch.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Run `,c.jsx(t.code,{children:`npx dxt-figma-layout --help`}),` to print the full list of available options.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};