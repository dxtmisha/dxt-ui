import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesScss - SCSS Generation`}),`
`,c.jsx(t.h1,{id:`propertiesscss-class`,children:`PropertiesScss Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesScss`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesScss`}),` class is responsible for transforming design system tokens and properties into a structured SCSS format. The resulting code is used to integrate design variables into the library's stylesheets, ensuring synchronization between JSON definitions and Sass variables.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Code Generation`}),` — creates a complete SCSS structure for integration into stylesheets.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mixin Integration`}),` — generates calls to special mixins (`,c.jsx(t.code,{children:`setDesignsDesigns`}),`, `,c.jsx(t.code,{children:`setDesignsRoot`}),`, etc.) for automatic configuration.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Media Query Support`}),` — transforms device sizes into an SCSS map.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Palette Processing`}),` — generates lists of utilized colors and saturation levels.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Smart Formatting`}),` — correctly handles value types (colors, dimensions, links) to match SCSS syntax.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To initialize the SCSS generator, pass a `,c.jsx(t.code,{children:`PropertiesItems`}),` instance to the constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: PropertiesItems`}),` — the manager object for all property elements.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const manager = new PropertiesItems(tokenData)
const generator = new PropertiesScss(manager)
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:`Returns a complete, formatted SCSS string ready to be written to a file. This string includes imports of core style variables and sequential mixin calls to register designs, root properties, media queries, classes, and the palette.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`}),` — the full text of the SCSS file.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const scssContent = generator.get();
// Result: "@use \\"@dxtmisha/styles\\" as variables; \\n @include variables.setDesignsDesigns(...)"
`})}),`
`,c.jsx(t.h3,{id:`getproperties`,children:c.jsx(t.code,{children:`getProperties`})}),`
`,c.jsx(t.p,{children:`Generates a specialized SCSS map structure for all properties defined in the system. This method focuses on common tokens (variables) that should be available in the global CSS/SCSS scope.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`}),` — an SCSS snippet with a call to the `,c.jsx(t.code,{children:`setDesignsProperties`}),` mixin.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const propertyMap = generator.getProperties();
`})}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-scss-generation-process`,children:`The SCSS Generation Process`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PropertiesScss`}),` performs a multi-stage data transformation:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Design Collection`}),`: Identifies all active designs and forms a list for the `,c.jsx(t.code,{children:`setDesignsDesigns`}),` mixin.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Category Analysis`}),`: Distributes properties by category (root, class, theme) to generate the corresponding blocks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Palette Resolution`}),`: Uses `,c.jsx(t.code,{children:`PropertiesPalette`}),` to obtain a list of actually used colors and saturation steps.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Value Parsing`}),`: The `,c.jsx(t.code,{children:`getValueItem`}),` method checks each value against SCSS types (strings are quoted, HEX codes and dimensions with units remain unquoted).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Structure Assembly`}),`: Forms nested SCSS maps, observing correct indentation and delimiters to ensure valid Sass code.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`full-generation-cycle`,children:`Full Generation Cycle`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const items = new PropertiesItems(data)
const scss = new PropertiesScss(items)

// Get the ready code for writing to variables.scss
const fileData = scss.get()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};