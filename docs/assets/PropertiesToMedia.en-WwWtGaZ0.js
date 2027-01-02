import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToMedia - Media Query and Container Transformer`}),`
`,c.jsx(t.h1,{id:`propertiestomedia-class`,children:`PropertiesToMedia Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesToMedia`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesToMedia`}),` class processes design tokens representing media queries and container queries, translating aliases and raw groups into standard CSS `,c.jsx(t.code,{children:`@media`}),` or `,c.jsx(t.code,{children:`@container`}),` constraints. It extends `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Media Alias Expansion`}),` — Looks up custom viewport abbreviations (e.g. `,c.jsx(t.code,{children:`md`}),`, `,c.jsx(t.code,{children:`lg`}),`) using design configurations and expands them into pixel definitions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Query Type Synthesis`}),` — Determines min-width and max-width ranges based on properties named `,c.jsx(t.code,{children:`media`}),`, `,c.jsx(t.code,{children:`mediaMax`}),`, `,c.jsx(t.code,{children:`container`}),`, or `,c.jsx(t.code,{children:`containerMax`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Media Group Expansion`}),` — Generates groups of state modifiers for each active media/container breakpoint defined in the design system.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cache Persistence`}),` — Saves the media query output to the `,c.jsx(t.code,{children:`040-media`}),` cache file.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToMedia(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`transform-operations`,children:`Transform Operations`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to find and expand media query group nodes and translate individual query parameters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(design: string, name: string, item: PropertyItem): string`}),` — Converts media configuration parameters into standard CSS query criteria (e.g., `,c.jsx(t.code,{children:`(min-width: 768px)`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTypeByGroup(item: PropertyItem): PropertyType`}),` — Resolves the base property type from a container or media group item.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toValueForMedia(design: string, values: string[]): string[]`}),` — Replaces responsive aliases with their configured pixel measurements.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toValueGroup(design: string, name: string, item: PropertyItem, type: PropertyType): Record<string, PropertyItem> | undefined`}),` — Creates separate state modifiers for each breakpoint within a media group structure.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};