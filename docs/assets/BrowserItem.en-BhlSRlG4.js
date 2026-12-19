import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/BrowserItem - Headless Browser Manager`}),`
`,c.jsx(n.h1,{id:`browseritem-class`,children:`BrowserItem Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`BrowserItem`}),` class is a high-level wrapper around `,c.jsx(n.strong,{children:`Puppeteer`}),`, designed to manage Chromium browser instances, configure viewports, evaluate scripts in browser contexts, and capture either full-page or sliced multi-page screenshots.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Browser Lifecycle`}),` — lazily launches and manages single or multiple headless browser instances.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Viewport Configuration`}),` — auto-configures custom viewport dimensions, scale factor, and error logging on launch.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flexible Screenshot Pipelines`}),` — supports capturing full scrollable pages or slicing pages into multiple sequentially saved files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`DOM & Style Extraction`}),` — direct methods to retrieve raw HTML source, active CSS sheets, or page metrics.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sandbox Safe Evaluation`}),` — safe evaluation of callbacks in the active browser window context.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`BrowserItem`}),` is initialized with a target URL and optional screenshot configuration parameters.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url: string`}),` — The webpage URL to load and capture.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ScreenshotOptions`}),` — (Optional) Viewport, formatting, quality, and timeout options.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { BrowserItem } from '@dxtmisha/scripts'

const browserItem = new BrowserItem('http://localhost:5173', {
  width: 1280,
  height: 800,
  format: 'png',
  fullPage: true
})
`})}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h2,{id:`getters`,children:`Getters`}),`
`,c.jsx(n.h3,{id:`configuration-getters`,children:`Configuration Getters`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`args: string[]`}),` — Puppeteer launch arguments.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`waitUntil: PuppeteerLifeCycleEvent | PuppeteerLifeCycleEvent[]`}),` — Navigating load condition.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeout: number`}),` — The maximum timeout for loading in milliseconds.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`format: 'png' | 'jpeg' | 'webp'`}),` — Target screenshot image format.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`width: number`}),` — Viewport width.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`height: number`}),` — Viewport height.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`quality: number`}),` — Capture quality (0-100) for JPEG/WebP formats.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fullPage: boolean`}),` — Whether to capture the entire page as a single image.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disableAnimations: boolean`}),` — Whether CSS animations and transitions are disabled on the page (defaults to `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extension: string`}),` — Derived file extension (e.g. `,c.jsx(n.code,{children:`".png"`}),`, `,c.jsx(n.code,{children:`".jpg"`}),`).`]}),`
`]}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`core-lifecycle`,children:`Core Lifecycle`}),`
`,c.jsx(n.h4,{id:`getbrowser`,children:c.jsx(n.code,{children:`getBrowser`})}),`
`,c.jsx(n.p,{children:`Lazily initializes and retrieves the Puppeteer browser instance.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<Browser>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const browser = await browserItem.getBrowser()
`})}),`
`,c.jsx(n.h4,{id:`getpage`,children:c.jsx(n.code,{children:`getPage`})}),`
`,c.jsx(n.p,{children:`Creates or retrieves the browser page instance, configuring viewports and standard log listeners.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<Page>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const page = await browserItem.getPage()
`})}),`
`,c.jsx(n.h4,{id:`getresponse`,children:c.jsx(n.code,{children:`getResponse`})}),`
`,c.jsxs(n.p,{children:[`Navigates the page to the target URL, applying `,c.jsx(n.code,{children:`waitUntil`}),` and `,c.jsx(n.code,{children:`timeout`}),` options.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<HTTPResponse | undefined>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const response = await browserItem.getResponse()
`})}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h3,{id:`capture--actions`,children:`Capture & Actions`}),`
`,c.jsx(n.h4,{id:`screenshot`,children:c.jsx(n.code,{children:`screenshot`})}),`
`,c.jsx(n.p,{children:`Triggers the screenshot capture process, saving the result to the output directory. Chooses between full-page capture or slicing based on options.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputPath: string`}),` — Path where the screenshot(s) will be saved.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<this>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await browserItem.screenshot('./dist/screenshots/homepage')
`})}),`
`,c.jsx(n.h4,{id:`evaluate`,children:c.jsx(n.code,{children:`evaluate`})}),`
`,c.jsx(n.p,{children:`Evaluates a custom function in the page context.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pageFunction: Func | string`}),` — Code or function to evaluate.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`...args: Params`}),` — Additional arguments passed to the function.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<Awaited<ReturnType<Func>> | undefined>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const title = await browserItem.evaluate(() => document.title)
`})}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h3,{id:`utilities`,children:`Utilities`}),`
`,c.jsx(n.h3,{id:`dom-extraction`,children:`DOM Extraction`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDom(): Promise<string>`}),` — Retrieves the entire document HTML content.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBody(): Promise<string>`}),` — Retrieves the internal HTML of `,c.jsx(n.code,{children:`document.body`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStyles(): Promise<string>`}),` — Extracts and joins all active CSS style rules.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMetrics(): Promise<ScreenshotMetrics>`}),` — Reads total scrollable width and height.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): Promise<this>`}),` — Resets page, metric, and response states.`]}),`
`]}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`screenshotoptions`,children:`ScreenshotOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`args?: string[]`}),` — Custom Chromium flags.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`waitUntil?: PuppeteerLifeCycleEvent | PuppeteerLifeCycleEvent[]`}),` — Load trigger condition.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeout?: number`}),` — Load timeout.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`format?: 'png' | 'jpeg' | 'webp'`}),` — Target image format.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`width?: number`}),` — Initial viewport width.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`height?: number`}),` — Initial viewport height.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`quality?: number`}),` — Image quality scale.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fullPage?: boolean`}),` — Enable full page screenshot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disableAnimations?: boolean`}),` — Disable CSS animations and transitions via `,c.jsx(n.code,{children:`evaluateOnNewDocument`}),` (defaults to `,c.jsx(n.code,{children:`true`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};