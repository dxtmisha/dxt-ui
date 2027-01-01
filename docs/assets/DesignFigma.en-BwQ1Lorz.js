import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignFigma - Figma Layout Integrator Class`}),`
`,c.jsx(t.h1,{id:`designfigma-class`,children:`DesignFigma Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignFigma`}),` class provides the core controller behavior for connecting to Figma's REST API and extracting layout coordinates and vector image structures. It abstracts token authorization and simplifies batch node image requests into clean, async workflows.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Warning`}),`: A corporate Figma subscription (Figma Enterprise or Organization) is strictly required to utilize this class and communicate with the Figma target endpoints.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Decoupled API Authorizer`}),` — automatically falls back to system properties to retrieve active Figma tokens.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SVG Generation Options`}),` — requests nodes with preserved ID tags and outline text parameters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Network Execution`}),` — handles network errors and API limitations gracefully, returning clean, undefined fallbacks.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`Initialize a new `,c.jsx(t.code,{children:`DesignFigma`}),` instance with the required Figma file credentials.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fileKey: string`}),` — The unique ID of the target Figma file.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nodeId?: string`}),` — The specific node ID inside the file to target.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`token?: string`}),` — Optional Figma API token. Defaults to `,c.jsx(t.code,{children:`PropertiesConfig.getFigmaToken()`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignFigma } from '@dxtmisha/scripts/figma'

const integrator = new DesignFigma('abc123xyz456', '1-24')
await integrator.make()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`make`,children:c.jsx(t.code,{children:`make`})}),`
`,c.jsx(t.p,{children:`The main orchestrator method that triggers vector asset retrieval and logs the output mapping to the console.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<void>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await integrator.make()
`})}),`
`,c.jsx(t.h3,{id:`initimage`,children:c.jsx(t.code,{children:`initImage`})}),`
`,c.jsx(t.p,{children:`Requests vector layout image URLs from the Figma API for the specified node IDs in SVG format.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<Record<string, string> | undefined>`}),` — A promise that resolves to an object mapping node IDs to their respective SVG URLs, or `,c.jsx(t.code,{children:`undefined`}),` on error.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const images = await integrator.initImage()
console.log(images) // { "1-24": "https://..." }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};