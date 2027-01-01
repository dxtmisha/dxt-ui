import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesScss - SCSS Generation`}),`
`,c.jsx(n.h1,{id:`propertiesscss-class`,children:`PropertiesScss Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesScss`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesScss`}),` class is responsible for transforming design system tokens and properties into a structured SCSS format. The resulting code is used to integrate design variables into the library's stylesheets, ensuring synchronization between JSON definitions and Sass variables.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Code Generation`}),` — creates a complete SCSS structure for integration into stylesheets.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mixin Integration`}),` — generates calls to special mixins (`,c.jsx(n.code,{children:`setDesignsDesigns`}),`, `,c.jsx(n.code,{children:`setDesignsRoot`}),`, etc.) for automatic configuration.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Media Query Support`}),` — transforms device sizes into an SCSS map.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Palette Processing`}),` — generates lists of utilized colors and saturation levels.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Smart Formatting`}),` — correctly handles value types (colors, dimensions, links) to match SCSS syntax.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize the SCSS generator, pass a `,c.jsx(n.code,{children:`PropertiesItems`}),` instance to the constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: PropertiesItems`}),` — the manager object for all property elements.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const manager = new PropertiesItems(tokenData)
const generator = new PropertiesScss(manager)
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:`Returns a complete, formatted SCSS string ready to be written to a file. This string includes imports of core style variables and sequential mixin calls to register designs, root properties, media queries, classes, and the palette.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`}),` — the full text of the SCSS file.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const scssContent = generator.get();
// Result: "@use \\"@dxtmisha/styles\\" as variables; \\n @include variables.setDesignsDesigns(...)"
`})}),`
`,c.jsx(n.h3,{id:`getproperties`,children:c.jsx(n.code,{children:`getProperties`})}),`
`,c.jsx(n.p,{children:`Generates a specialized SCSS map structure for all properties defined in the system. This method focuses on common tokens (variables) that should be available in the global CSS/SCSS scope.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`}),` — an SCSS snippet with a call to the `,c.jsx(n.code,{children:`setDesignsProperties`}),` mixin.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const propertyMap = generator.getProperties();
`})}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`the-scss-generation-process`,children:`The SCSS Generation Process`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PropertiesScss`}),` performs a multi-stage data transformation:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Design Collection`}),`: Identifies all active designs and forms a list for the `,c.jsx(n.code,{children:`setDesignsDesigns`}),` mixin.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Category Analysis`}),`: Distributes properties by category (root, class, theme) to generate the corresponding blocks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Palette Resolution`}),`: Uses `,c.jsx(n.code,{children:`PropertiesPalette`}),` to obtain a list of actually used colors and saturation steps.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Value Parsing`}),`: The `,c.jsx(n.code,{children:`getValueItem`}),` method checks each value against SCSS types (strings are quoted, HEX codes and dimensions with units remain unquoted).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Structure Assembly`}),`: Forms nested SCSS maps, observing correct indentation and delimiters to ensure valid Sass code.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`full-generation-cycle`,children:`Full Generation Cycle`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const items = new PropertiesItems(data)
const scss = new PropertiesScss(items)

// Get the ready code for writing to variables.scss
const fileData = scss.get()
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};