import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/FigmaApi - Figma REST API Client`}),`
`,c.jsx(t.h1,{id:`figmaapi-class`,children:`FigmaApi Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`FigmaApi`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`FigmaApi`}),` class is a comprehensive wrapper designed to interact directly with the `,c.jsx(t.strong,{children:`Figma REST API`}),`. It simplifies the process of making HTTP requests to fetch files, specific layer nodes, export images, styles, and individual shared team library assets.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Standardized API Request Routing`}),` — constructs secure request endpoints automatically using standard Figma patterns.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Node & Component Slicing`}),` — retrieves granular node metadata, bounding boxes, and styles for specific canvas layers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Asset Image Export`}),` — wraps the Figma image rendering engine to retrieve temporary URLs of rendered nodes in various formats (SVG, PNG, JPG, PDF).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Style Management`}),` — fetches file style catalogs or specific styles by key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Fluent Setters`}),` — chainable setter methods to dynamically change the token, file, or target node context.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FigmaApi`}),` requires a personal access token and a target Figma file key for construction.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`token: string`}),` — Figma Personal Access Token.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fileKey: string`}),` — The target Figma file key (found in the file URL).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nodeId?: string`}),` — (Optional) The target canvas node layer ID.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const api = new FigmaApi(
  'figd_xxxxxxxxxxxxxxxxxxxxx',
  'abcde12345XYZ'
)
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`endpoint-request-methods`,children:`Endpoint Request Methods`}),`
`,c.jsx(t.h4,{id:`files`,children:c.jsx(t.code,{children:`files`})}),`
`,c.jsx(t.p,{children:`Retrieves document metadata and the complete JSON tree of the target Figma file.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parameters: FigmaFilesParams`}),` — (Optional) Query parameters such as version, depth, or geometry selection.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<FigmaFilesResult | undefined>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const fileData = await api.files({ depth: 2 })
`})}),`
`,c.jsx(t.h4,{id:`filenodes`,children:c.jsx(t.code,{children:`fileNodes`})}),`
`,c.jsx(t.p,{children:`Retrieves full node subtrees for one or more specific canvas layers within the file.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parameters: FigmaFileNodesParams`}),` — Target node IDs and specific scale, geometry, or version modifiers.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<FigmaFileNodesResult | undefined>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const nodes = await api.fileNodes({ ids: '0:1' })
`})}),`
`,c.jsx(t.h4,{id:`fileimages`,children:c.jsx(t.code,{children:`fileImages`})}),`
`,c.jsx(t.p,{children:`Triggers the rendering of target canvas nodes and returns URLs to the generated image files.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parameters: FigmaFileImagesParams`}),` — Node IDs, scale, and format (e.g. `,c.jsx(t.code,{children:`'svg'`}),`, `,c.jsx(t.code,{children:`'png'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<FigmaFileImagesResult | undefined>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const images = await api.fileImages({
  ids: '12:34',
  format: 'svg'
})
`})}),`
`,c.jsx(t.h4,{id:`filestyles`,children:c.jsx(t.code,{children:`fileStyles`})}),`
`,c.jsx(t.p,{children:`Fetches a list of styles defined directly inside the target Figma file.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<FigmaFileStylesResult | undefined>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const stylesList = await api.fileStyles()
`})}),`
`,c.jsx(t.h4,{id:`styles`,children:c.jsx(t.code,{children:`styles`})}),`
`,c.jsx(t.p,{children:`Fetches detailed metadata of a specific style using its unique style key.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — The unique style key.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<FigmaStylesResult | undefined>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const styleMeta = await api.styles('1234abcd5678')
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h3,{id:`configuration-setters`,children:`Configuration Setters`}),`
`,c.jsxs(t.p,{children:[`All setters are chainable and return `,c.jsx(t.code,{children:`this`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setToken(token: string): this`}),` — Changes the active access token.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setFileKey(fileKey: string): this`}),` — Changes the target file key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setNodeId(nodeId?: string): this`}),` — Changes the default target node ID.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUrl(method: FigmaApiEndpoint, parameters?: Record<string, any>, key?: string): string`}),` — Constructs the absolute API request URL.`]}),`
`]}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`figmaapiendpoint`,children:`FigmaApiEndpoint`}),`
`,c.jsx(t.p,{children:`Defines the targeted Figma REST endpoints:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`files`}),` — `,c.jsx(t.code,{children:`"/v1/files/:file_key"`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fileNodes`}),` — `,c.jsx(t.code,{children:`"/v1/files/:file_key/nodes"`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fileImages`}),` — `,c.jsx(t.code,{children:`"/v1/images/:file_key"`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fileStyles`}),` — `,c.jsx(t.code,{children:`"/v1/files/:file_key/styles"`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styles`}),` — `,c.jsx(t.code,{children:`"/v1/styles/:key"`})]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};