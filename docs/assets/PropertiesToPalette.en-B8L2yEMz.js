import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToPalette - Color Palette and Theme Compiler`}),`
`,c.jsx(t.h1,{id:`propertiestopalette-class`,children:`PropertiesToPalette Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesToPalette`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesToPalette`}),` class processes design tokens assigned to the `,c.jsx(t.code,{children:`palette`}),` category and compiles them into concrete color variables and classes mapped by theme. It extends `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Theme Compilation`}),` — Maps palette colors to theme variations (such as the default `,c.jsx(t.code,{children:`basic`}),` theme) and custom design layouts.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dynamic CSS Properties`}),` — Converts raw shades into CSS variables (of type `,c.jsx(t.code,{children:`PropertyType.var`}),` and category `,c.jsx(t.code,{children:`PropertyCategory.color`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Default Theme Synthesis`}),` — Generates default theme variable mapping values (`,c.jsx(t.code,{children:`sys-palette`}),`) using fallback configurations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cache Persistence`}),` — Saves compilation reports to the `,c.jsx(t.code,{children:`002-palette`}),` cache file.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToPalette(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`lifecycle--compiling-operations`,children:`Lifecycle & Compiling Operations`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to run compilation rules for standard colors and custom themes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParent(category: PropertyCategory.colors | PropertyCategory.class, parent: PropertyList): PropertyList`}),` — Safely gets or constructs a new container under the `,c.jsx(t.code,{children:`palette`}),` key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getClass(items: PropertyList, name: string): PropertyList`}),` — Retrieves or initializes a class object within the property list for a given color.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(theme: string, name: string): string`}),` — Combines theme name and shade color name (e.g. `,c.jsx(t.code,{children:`basic-primary`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getValue(link: string, name: string): string`}),` — Constructs the brace variable representation string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getValueDefault(item: PropertyItem, theme: string): string`}),` — Resolves the default color shade name configured for the palette.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`read(root?: PropertyList, theme?: string, designParent?: string): void`}),` — Iterates through palette properties, adding theme shades and default indicators to classes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addItem(parent: PropertyList, link: string, theme: string, palette: PropertyList): void`}),` — Populates the property list with color tokens and links.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addDefault(parent: PropertyList, theme: string, palette: PropertyItem): void`}),` — Configures the main `,c.jsx(t.code,{children:`sys-palette`}),` fallback indicator.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};