import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignScreenshot - Automatic Screenshot Capturer`}),`
`,c.jsx(t.h1,{id:`designscreenshot-class`,children:`DesignScreenshot Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignScreenshot`}),` class is a specialized developer utility designed to automatically capture component/page screenshots, HTML bodies, and style definitions by spawning a local development server in the background and scanning it using a headless browser.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Server Spawning`}),` — spawns an `,c.jsx(t.code,{children:`npm run dev`}),` child process in a background shell and reads its stream output.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Port Autodiscovery`}),` — parses the terminal output stream to extract the local server URL (`,c.jsx(t.code,{children:`http://localhost:...`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Capture Pipeline`}),` — uses `,c.jsx(t.code,{children:`BrowserItem`}),` to capture full-page screenshots, get HTML bodies, and extract active CSS stylesheets, dumping all files into the `,c.jsx(t.code,{children:`./ai-screenshot/`}),` folder.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Self-Terminating Loop`}),` — automatically kills the spawned child server process as soon as the capture succeeds to preserve system resources.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`DesignScreenshot`}),` can be initialized with an optional output filename prefix.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file: string`}),` — (Optional) The output file path prefix (default: `,c.jsx(t.code,{children:`'./ai-screenshot/screenshot'`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignScreenshot } from '@dxtmisha/scripts'

const capturer = new DesignScreenshot('./ai-screenshot/mockup-preview')
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsx(t.h4,{id:`make`,children:c.jsx(t.code,{children:`make`})}),`
`,c.jsx(t.p,{children:`Starts the screenshot generation process: creates the output directory structure, spawns the development server, and hooks up output listeners to trigger the capture.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<void>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await capturer.make()
`})}),`
`,c.jsx(t.h4,{id:`makeurl`,children:c.jsx(t.code,{children:`makeUrl`})}),`
`,c.jsx(t.p,{children:`Extracts the local server address from raw command output.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: string`}),` — The terminal stdout chunk.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`})]}),`
`,c.jsx(t.h3,{id:`protected-methods--fields`,children:`Protected Methods & Fields`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isReading: boolean`}),` — Guard flag to prevent multiple overlapping capture calls.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url?: string`}),` — The discovered local development server address.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listener(): Promise<boolean>`}),` — Headless browser trigger that captures screenshots, HTML bodies, and stylesheets.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`makeServer(): this`}),` — Spawns the `,c.jsx(t.code,{children:`npm run dev`}),` background process.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`descriptions`,children:`Descriptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDescription(): DesignScreenshotDescription`}),` — Returns a `,c.jsx(t.code,{children:`DesignScreenshotDescription`}),` instance for AI metadata analysis.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};