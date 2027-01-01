import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/FigmaApi - Figma REST API Client`}),`
`,c.jsx(n.h1,{id:`figmaapi-class`,children:`FigmaApi Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`FigmaApi`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`FigmaApi`}),` class is a comprehensive wrapper designed to interact directly with the `,c.jsx(n.strong,{children:`Figma REST API`}),`. It simplifies the process of making HTTP requests to fetch files, specific layer nodes, export images, styles, and individual shared team library assets.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Standardized API Request Routing`}),` — constructs secure request endpoints automatically using standard Figma patterns.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Node & Component Slicing`}),` — retrieves granular node metadata, bounding boxes, and styles for specific canvas layers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Asset Image Export`}),` — wraps the Figma image rendering engine to retrieve temporary URLs of rendered nodes in various formats (SVG, PNG, JPG, PDF).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Style Management`}),` — fetches file style catalogs or specific styles by key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fluent Setters`}),` — chainable setter methods to dynamically change the token, file, or target node context.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FigmaApi`}),` requires a personal access token and a target Figma file key for construction.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`token: string`}),` — Figma Personal Access Token.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fileKey: string`}),` — The target Figma file key (found in the file URL).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nodeId?: string`}),` — (Optional) The target canvas node layer ID.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const api = new FigmaApi(
  'figd_xxxxxxxxxxxxxxxxxxxxx',
  'abcde12345XYZ'
)
`})}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`endpoint-request-methods`,children:`Endpoint Request Methods`}),`
`,c.jsx(n.h4,{id:`files`,children:c.jsx(n.code,{children:`files`})}),`
`,c.jsx(n.p,{children:`Retrieves document metadata and the complete JSON tree of the target Figma file.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parameters: FigmaFilesParams`}),` — (Optional) Query parameters such as version, depth, or geometry selection.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<FigmaFilesResult | undefined>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const fileData = await api.files({ depth: 2 })
`})}),`
`,c.jsx(n.h4,{id:`filenodes`,children:c.jsx(n.code,{children:`fileNodes`})}),`
`,c.jsx(n.p,{children:`Retrieves full node subtrees for one or more specific canvas layers within the file.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parameters: FigmaFileNodesParams`}),` — Target node IDs and specific scale, geometry, or version modifiers.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<FigmaFileNodesResult | undefined>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const nodes = await api.fileNodes({ ids: '0:1' })
`})}),`
`,c.jsx(n.h4,{id:`fileimages`,children:c.jsx(n.code,{children:`fileImages`})}),`
`,c.jsx(n.p,{children:`Triggers the rendering of target canvas nodes and returns URLs to the generated image files.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parameters: FigmaFileImagesParams`}),` — Node IDs, scale, and format (e.g. `,c.jsx(n.code,{children:`'svg'`}),`, `,c.jsx(n.code,{children:`'png'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<FigmaFileImagesResult | undefined>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const images = await api.fileImages({
  ids: '12:34',
  format: 'svg'
})
`})}),`
`,c.jsx(n.h4,{id:`filestyles`,children:c.jsx(n.code,{children:`fileStyles`})}),`
`,c.jsx(n.p,{children:`Fetches a list of styles defined directly inside the target Figma file.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<FigmaFileStylesResult | undefined>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const stylesList = await api.fileStyles()
`})}),`
`,c.jsx(n.h4,{id:`styles`,children:c.jsx(n.code,{children:`styles`})}),`
`,c.jsx(n.p,{children:`Fetches detailed metadata of a specific style using its unique style key.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — The unique style key.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<FigmaStylesResult | undefined>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const styleMeta = await api.styles('1234abcd5678')
`})}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h3,{id:`configuration-setters`,children:`Configuration Setters`}),`
`,c.jsxs(n.p,{children:[`All setters are chainable and return `,c.jsx(n.code,{children:`this`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setToken(token: string): this`}),` — Changes the active access token.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setFileKey(fileKey: string): this`}),` — Changes the target file key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setNodeId(nodeId?: string): this`}),` — Changes the default target node ID.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUrl(method: FigmaApiEndpoint, parameters?: Record<string, any>, key?: string): string`}),` — Constructs the absolute API request URL.`]}),`
`]}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`figmaapiendpoint`,children:`FigmaApiEndpoint`}),`
`,c.jsx(n.p,{children:`Defines the targeted Figma REST endpoints:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`files`}),` — `,c.jsx(n.code,{children:`"/v1/files/:file_key"`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fileNodes`}),` — `,c.jsx(n.code,{children:`"/v1/files/:file_key/nodes"`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fileImages`}),` — `,c.jsx(n.code,{children:`"/v1/images/:file_key"`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fileStyles`}),` — `,c.jsx(n.code,{children:`"/v1/files/:file_key/styles"`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styles`}),` — `,c.jsx(n.code,{children:`"/v1/styles/:key"`})]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};