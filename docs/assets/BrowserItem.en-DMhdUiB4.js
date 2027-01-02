import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/BrowserItem - Headless Browser Manager`}),`
`,c.jsx(t.h1,{id:`browseritem-class`,children:`BrowserItem Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`BrowserItem`}),` class is a high-level wrapper around `,c.jsx(t.strong,{children:`Puppeteer`}),`, designed to manage Chromium browser instances, configure viewports, evaluate scripts in browser contexts, and capture either full-page or sliced multi-page screenshots.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Browser Lifecycle`}),` — lazily launches and manages single or multiple headless browser instances.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dynamic Viewport Configuration`}),` — auto-configures custom viewport dimensions, scale factor, and error logging on launch.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flexible Screenshot Pipelines`}),` — supports capturing full scrollable pages or slicing pages into multiple sequentially saved files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`DOM & Style Extraction`}),` — direct methods to retrieve raw HTML source, active CSS sheets, or page metrics.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sandbox Safe Evaluation`}),` — safe evaluation of callbacks in the active browser window context.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`BrowserItem`}),` is initialized with a target URL and optional screenshot configuration parameters.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url: string`}),` — The webpage URL to load and capture.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ScreenshotOptions`}),` — (Optional) Viewport, formatting, quality, and timeout options.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { BrowserItem } from '@dxtmisha/scripts'

const browserItem = new BrowserItem('http://localhost:5173', {
  width: 1280,
  height: 800,
  format: 'png',
  fullPage: true
})
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`getters`,children:`Getters`}),`
`,c.jsx(t.h3,{id:`configuration-getters`,children:`Configuration Getters`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`args: string[]`}),` — Puppeteer launch arguments.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`waitUntil: PuppeteerLifeCycleEvent | PuppeteerLifeCycleEvent[]`}),` — Navigating load condition.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeout: number`}),` — The maximum timeout for loading in milliseconds.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`format: 'png' | 'jpeg' | 'webp'`}),` — Target screenshot image format.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`width: number`}),` — Viewport width.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`height: number`}),` — Viewport height.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`quality: number`}),` — Capture quality (0-100) for JPEG/WebP formats.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fullPage: boolean`}),` — Whether to capture the entire page as a single image.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disableAnimations: boolean`}),` — Whether CSS animations and transitions are disabled on the page (defaults to `,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extension: string`}),` — Derived file extension (e.g. `,c.jsx(t.code,{children:`".png"`}),`, `,c.jsx(t.code,{children:`".jpg"`}),`).`]}),`
`]}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`core-lifecycle`,children:`Core Lifecycle`}),`
`,c.jsx(t.h4,{id:`getbrowser`,children:c.jsx(t.code,{children:`getBrowser`})}),`
`,c.jsx(t.p,{children:`Lazily initializes and retrieves the Puppeteer browser instance.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<Browser>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const browser = await browserItem.getBrowser()
`})}),`
`,c.jsx(t.h4,{id:`getpage`,children:c.jsx(t.code,{children:`getPage`})}),`
`,c.jsx(t.p,{children:`Creates or retrieves the browser page instance, configuring viewports and standard log listeners.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<Page>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const page = await browserItem.getPage()
`})}),`
`,c.jsx(t.h4,{id:`getresponse`,children:c.jsx(t.code,{children:`getResponse`})}),`
`,c.jsxs(t.p,{children:[`Navigates the page to the target URL, applying `,c.jsx(t.code,{children:`waitUntil`}),` and `,c.jsx(t.code,{children:`timeout`}),` options.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<HTTPResponse | undefined>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const response = await browserItem.getResponse()
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h3,{id:`capture--actions`,children:`Capture & Actions`}),`
`,c.jsx(t.h4,{id:`screenshot`,children:c.jsx(t.code,{children:`screenshot`})}),`
`,c.jsx(t.p,{children:`Triggers the screenshot capture process, saving the result to the output directory. Chooses between full-page capture or slicing based on options.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputPath: string`}),` — Path where the screenshot(s) will be saved.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<this>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await browserItem.screenshot('./dist/screenshots/homepage')
`})}),`
`,c.jsx(t.h4,{id:`evaluate`,children:c.jsx(t.code,{children:`evaluate`})}),`
`,c.jsx(t.p,{children:`Evaluates a custom function in the page context.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pageFunction: Func | string`}),` — Code or function to evaluate.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`...args: Params`}),` — Additional arguments passed to the function.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<Awaited<ReturnType<Func>> | undefined>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const title = await browserItem.evaluate(() => document.title)
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h3,{id:`utilities`,children:`Utilities`}),`
`,c.jsx(t.h3,{id:`dom-extraction`,children:`DOM Extraction`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDom(): Promise<string>`}),` — Retrieves the entire document HTML content.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBody(): Promise<string>`}),` — Retrieves the internal HTML of `,c.jsx(t.code,{children:`document.body`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStyles(): Promise<string>`}),` — Extracts and joins all active CSS style rules.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMetrics(): Promise<ScreenshotMetrics>`}),` — Reads total scrollable width and height.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): Promise<this>`}),` — Resets page, metric, and response states.`]}),`
`]}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`screenshotoptions`,children:`ScreenshotOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`args?: string[]`}),` — Custom Chromium flags.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`waitUntil?: PuppeteerLifeCycleEvent | PuppeteerLifeCycleEvent[]`}),` — Load trigger condition.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeout?: number`}),` — Load timeout.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`format?: 'png' | 'jpeg' | 'webp'`}),` — Target image format.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`width?: number`}),` — Initial viewport width.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`height?: number`}),` — Initial viewport height.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`quality?: number`}),` — Image quality scale.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fullPage?: boolean`}),` — Enable full page screenshot.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disableAnimations?: boolean`}),` — Disable CSS animations and transitions via `,c.jsx(t.code,{children:`evaluateOnNewDocument`}),` (defaults to `,c.jsx(t.code,{children:`true`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};