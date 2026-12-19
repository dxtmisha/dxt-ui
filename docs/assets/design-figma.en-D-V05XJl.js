import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/7. Commands/dxt-figma-layout - Figma Layout Integrator`}),`
`,c.jsx(n.h1,{id:`dxt-figma-layout`,children:`dxt-figma-layout`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`dxt-figma-layout`}),` command provides CLI access for fetching components layout and image structures directly from Figma. It utilizes the `,c.jsx(n.code,{children:`DesignFigma`}),` orchestrator and `,c.jsx(n.code,{children:`FigmaApi`}),` client internally to extract SVG image assets based on target Figma keys and node IDs.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Warning`}),`: A corporate Figma subscription (Figma Enterprise or Organization) is strictly required to execute this command and fetch target layout assets.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Image Fetching`}),`: Retrieves target vector and raster layouts from Figma files in clean SVG format.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Config-Driven Authentication`}),`: Automatically extracts the Figma API access token from the system configurations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flexible Options Support`}),`: Allows targeting specific files and specific nodes dynamically through CLI options.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`how-does-it-work`,children:`How does it work?`}),`
`,c.jsx(n.p,{children:`The layout integration workflow automates asset retrieval:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsx(n.li,{children:`The script reads the target Figma file key and optional node identifier passed via command line options.`}),`
`,c.jsxs(n.li,{children:[`It instantiates the `,c.jsx(n.code,{children:`DesignFigma`}),` controller, passing the target parameters along with the automatically resolved system Figma token.`]}),`
`,c.jsxs(n.li,{children:[`The underlying `,c.jsx(n.code,{children:`FigmaApi`}),` client issues a secure HTTP request to Figma's `,c.jsx(n.code,{children:`fileImages`}),` endpoint, requesting the nodes in SVG format with specific ID preservation parameters.`]}),`
`,c.jsx(n.li,{children:`It receives the image mapping containing URLs for the compiled assets and prints the resulting JSON map directly to the console.`}),`
`]}),`
`,c.jsx(n.h2,{id:`how-to-configure-and-run`,children:`How to configure and run`}),`
`,c.jsx(n.p,{children:`No complex setup is required to run the layout integrator. Ensure that your Figma API token is configured in the environment or properties configuration before execution.`}),`
`,c.jsx(n.p,{children:`To retrieve layout images, execute the command passing your Figma file key and specific node ID via options:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-figma-layout --file abc123xyz456 --node 1-24
`})}),`
`,c.jsx(n.h2,{id:`cli-options`,children:`CLI Options`}),`
`,c.jsx(n.p,{children:`The command accepts two named options:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--file`}),` (`,c.jsx(n.code,{children:`-f`}),`): The unique identifier of the Figma file (typically found in the Figma file URL).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--node`}),` (`,c.jsx(n.code,{children:`-n`}),`): The specific node ID inside the file (e.g. `,c.jsx(n.code,{children:`1-24`}),` or `,c.jsx(n.code,{children:`1:24`}),`) to fetch.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Run `,c.jsx(n.code,{children:`npx dxt-figma-layout --help`}),` to print the full list of available options.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};