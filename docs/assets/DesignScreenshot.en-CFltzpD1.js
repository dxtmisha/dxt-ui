import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignScreenshot - Automatic Screenshot Capturer`}),`
`,c.jsx(n.h1,{id:`designscreenshot-class`,children:`DesignScreenshot Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DesignScreenshot`}),` class is a specialized developer utility designed to automatically capture component/page screenshots, HTML bodies, and style definitions by spawning a local development server in the background and scanning it using a headless browser.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Server Spawning`}),` — spawns an `,c.jsx(n.code,{children:`npm run dev`}),` child process in a background shell and reads its stream output.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Port Autodiscovery`}),` — parses the terminal output stream to extract the local server URL (`,c.jsx(n.code,{children:`http://localhost:...`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Capture Pipeline`}),` — uses `,c.jsx(n.code,{children:`BrowserItem`}),` to capture full-page screenshots, get HTML bodies, and extract active CSS stylesheets, dumping all files into the `,c.jsx(n.code,{children:`./ai-screenshot/`}),` folder.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Self-Terminating Loop`}),` — automatically kills the spawned child server process as soon as the capture succeeds to preserve system resources.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`DesignScreenshot`}),` can be initialized with an optional output filename prefix.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file: string`}),` — (Optional) The output file path prefix (default: `,c.jsx(n.code,{children:`'./ai-screenshot/screenshot'`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignScreenshot } from '@dxtmisha/scripts'

const capturer = new DesignScreenshot('./ai-screenshot/mockup-preview')
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsx(n.h4,{id:`make`,children:c.jsx(n.code,{children:`make`})}),`
`,c.jsx(n.p,{children:`Starts the screenshot generation process: creates the output directory structure, spawns the development server, and hooks up output listeners to trigger the capture.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<void>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await capturer.make()
`})}),`
`,c.jsx(n.h4,{id:`makeurl`,children:c.jsx(n.code,{children:`makeUrl`})}),`
`,c.jsx(n.p,{children:`Extracts the local server address from raw command output.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: string`}),` — The terminal stdout chunk.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`})]}),`
`,c.jsx(n.h3,{id:`protected-methods--fields`,children:`Protected Methods & Fields`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isReading: boolean`}),` — Guard flag to prevent multiple overlapping capture calls.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url?: string`}),` — The discovered local development server address.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listener(): Promise<boolean>`}),` — Headless browser trigger that captures screenshots, HTML bodies, and stylesheets.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`makeServer(): this`}),` — Spawns the `,c.jsx(n.code,{children:`npm run dev`}),` background process.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`descriptions`,children:`Descriptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDescription(): DesignScreenshotDescription`}),` — Returns a `,c.jsx(n.code,{children:`DesignScreenshotDescription`}),` instance for AI metadata analysis.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};