import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToMedia - Media Query and Container Transformer`}),`
`,c.jsx(n.h1,{id:`propertiestomedia-class`,children:`PropertiesToMedia Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesToMedia`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesToMedia`}),` class processes design tokens representing media queries and container queries, translating aliases and raw groups into standard CSS `,c.jsx(n.code,{children:`@media`}),` or `,c.jsx(n.code,{children:`@container`}),` constraints. It extends `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Media Alias Expansion`}),` — Looks up custom viewport abbreviations (e.g. `,c.jsx(n.code,{children:`md`}),`, `,c.jsx(n.code,{children:`lg`}),`) using design configurations and expands them into pixel definitions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Query Type Synthesis`}),` — Determines min-width and max-width ranges based on properties named `,c.jsx(n.code,{children:`media`}),`, `,c.jsx(n.code,{children:`mediaMax`}),`, `,c.jsx(n.code,{children:`container`}),`, or `,c.jsx(n.code,{children:`containerMax`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Media Group Expansion`}),` — Generates groups of state modifiers for each active media/container breakpoint defined in the design system.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cache Persistence`}),` — Saves the media query output to the `,c.jsx(n.code,{children:`040-media`}),` cache file.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToMedia(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`transform-operations`,children:`Transform Operations`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to find and expand media query group nodes and translate individual query parameters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(design: string, name: string, item: PropertyItem): string`}),` — Converts media configuration parameters into standard CSS query criteria (e.g., `,c.jsx(n.code,{children:`(min-width: 768px)`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTypeByGroup(item: PropertyItem): PropertyType`}),` — Resolves the base property type from a container or media group item.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toValueForMedia(design: string, values: string[]): string[]`}),` — Replaces responsive aliases with their configured pixel measurements.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toValueGroup(design: string, name: string, item: PropertyItem, type: PropertyType): Record<string, PropertyItem> | undefined`}),` — Creates separate state modifiers for each breakpoint within a media group structure.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};