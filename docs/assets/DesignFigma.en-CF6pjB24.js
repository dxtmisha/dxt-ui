import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/DesignFigma - Figma Layout Integrator Class`}),`
`,c.jsx(n.h1,{id:`designfigma-class`,children:`DesignFigma Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DesignFigma`}),` class provides the core controller behavior for connecting to Figma's REST API and extracting layout coordinates and vector image structures. It abstracts token authorization and simplifies batch node image requests into clean, async workflows.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Warning`}),`: A corporate Figma subscription (Figma Enterprise or Organization) is strictly required to utilize this class and communicate with the Figma target endpoints.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Decoupled API Authorizer`}),` — automatically falls back to system properties to retrieve active Figma tokens.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SVG Generation Options`}),` — requests nodes with preserved ID tags and outline text parameters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Network Execution`}),` — handles network errors and API limitations gracefully, returning clean, undefined fallbacks.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`Initialize a new `,c.jsx(n.code,{children:`DesignFigma`}),` instance with the required Figma file credentials.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fileKey: string`}),` — The unique ID of the target Figma file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nodeId?: string`}),` — The specific node ID inside the file to target.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`token?: string`}),` — Optional Figma API token. Defaults to `,c.jsx(n.code,{children:`PropertiesConfig.getFigmaToken()`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignFigma } from '@dxtmisha/scripts'

const integrator = new DesignFigma('abc123xyz456', '1-24')
await integrator.make()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`make`,children:c.jsx(n.code,{children:`make`})}),`
`,c.jsx(n.p,{children:`The main orchestrator method that triggers vector asset retrieval and logs the output mapping to the console.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<void>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await integrator.make()
`})}),`
`,c.jsx(n.h3,{id:`initimage`,children:c.jsx(n.code,{children:`initImage`})}),`
`,c.jsx(n.p,{children:`Requests vector layout image URLs from the Figma API for the specified node IDs in SVG format.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<Record<string, string> | undefined>`}),` — A promise that resolves to an object mapping node IDs to their respective SVG URLs, or `,c.jsx(n.code,{children:`undefined`}),` on error.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const images = await integrator.initImage()
console.log(images) // { "1-24": "https://..." }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};