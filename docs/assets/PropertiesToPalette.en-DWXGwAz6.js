import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToPalette - Color Palette and Theme Compiler`}),`
`,c.jsx(n.h1,{id:`propertiestopalette-class`,children:`PropertiesToPalette Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesToPalette`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesToPalette`}),` class processes design tokens assigned to the `,c.jsx(n.code,{children:`palette`}),` category and compiles them into concrete color variables and classes mapped by theme. It extends `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Theme Compilation`}),` — Maps palette colors to theme variations (such as the default `,c.jsx(n.code,{children:`basic`}),` theme) and custom design layouts.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic CSS Properties`}),` — Converts raw shades into CSS variables (of type `,c.jsx(n.code,{children:`PropertyType.var`}),` and category `,c.jsx(n.code,{children:`PropertyCategory.color`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Default Theme Synthesis`}),` — Generates default theme variable mapping values (`,c.jsx(n.code,{children:`sys-palette`}),`) using fallback configurations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cache Persistence`}),` — Saves compilation reports to the `,c.jsx(n.code,{children:`002-palette`}),` cache file.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToPalette(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`lifecycle--compiling-operations`,children:`Lifecycle & Compiling Operations`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to run compilation rules for standard colors and custom themes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParent(category: PropertyCategory.colors | PropertyCategory.class, parent: PropertyList): PropertyList`}),` — Safely gets or constructs a new container under the `,c.jsx(n.code,{children:`palette`}),` key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getClass(items: PropertyList, name: string): PropertyList`}),` — Retrieves or initializes a class object within the property list for a given color.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(theme: string, name: string): string`}),` — Combines theme name and shade color name (e.g. `,c.jsx(n.code,{children:`basic-primary`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValue(link: string, name: string): string`}),` — Constructs the brace variable representation string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValueDefault(item: PropertyItem, theme: string): string`}),` — Resolves the default color shade name configured for the palette.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`read(root?: PropertyList, theme?: string, designParent?: string): void`}),` — Iterates through palette properties, adding theme shades and default indicators to classes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addItem(parent: PropertyList, link: string, theme: string, palette: PropertyList): void`}),` — Populates the property list with color tokens and links.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addDefault(parent: PropertyList, theme: string, palette: PropertyItem): void`}),` — Configures the main `,c.jsx(n.code,{children:`sys-palette`}),` fallback indicator.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};