import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesPalette - Palette & Shade Manager`}),`
`,c.jsx(t.h1,{id:`propertiespalette-class`,children:`PropertiesPalette Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesPalette`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesPalette`}),` class is a specialized manager for handling color-related design tokens. It focuses on two primary areas: managing color saturation steps (shades) and tracking the actual usage of palette colors within functional variables. By analyzing how colors are referenced throughout the design system, it helps ensure that theme definitions remain consistent and that generated CSS variables correctly point to their corresponding palette entries.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Saturation Discovery`}),` — Automatically extracts available shade levels (e.g., 50, 100, 200) from the property tree.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Usage Tracking`}),` — Identifies which palette colors are actually mapped to component variables, facilitating dead-code elimination or audit reports.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Theme-Aware Mapping`}),` — Resolves complex color links, accounting for theme-specific overrides (like `,c.jsx(t.code,{children:`basic`}),` or `,c.jsx(t.code,{children:`dark`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`CSS Variable Synthesis`}),` — Transparently converts internal color references into standardized CSS variable names (e.g., `,c.jsx(t.code,{children:`--design-palette-theme-color`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To initialize the object, call the `,c.jsx(t.code,{children:`PropertiesPalette(items)`}),` constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: PropertiesItems`}),` — an instance of the coordinator class responsible for property tree traversal and searching.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Prepare the dependency coordinator
const manager = new PropertiesItems(allTokenData)

// 2. Create the palette manager
const palette = new PropertiesPalette(manager)

// 3. Extract active shades or used colors
const shades = palette.getShade()
const usedColors = palette.getUsed()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`getshade`,children:c.jsx(t.code,{children:`getShade`})}),`
`,c.jsx(t.p,{children:`Retrieves a list of available saturation levels (shades) grouped by design. This method scans the entire property tree for items categorized specifically as 'shade' and returns their resolved structures. These shades typically represent the numerical scale of color saturation (e.g., 50, 100, 200) used in the design system.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`PropertyPaletteList`}),` — a specialized object where keys are design names and values are arrays of color shade tokens.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const shades = palette.getShade();
// Result: { "basic": ["50", "100", ...], "premium": ["50", ...] }
`})}),`
`,c.jsx(t.h3,{id:`getused`,children:c.jsx(t.code,{children:`getUsed`})}),`
`,c.jsx(t.p,{children:`Generates a comprehensive report of all palette colors currently utilized in functional variables across the entire design system. It iterates through all tokens, identifying CSS variable references that point to palette entries, and maps them to their generated CSS variable names. This is essential for auditing color usage and identifying orphaned palette entries.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`PropertyPaletteUsed[]`}),` — an array of objects, each containing a functional variable name and its corresponding palette-derived CSS variable name.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const report = palette.getUsed();
/* Result: 
[
  { "name": "primaryBackground", "value": ["--basic-palette-basic-blue-50"] }
] 
*/
`})}),`
`,c.jsx(t.h3,{id:`getfocusused`,children:c.jsx(t.code,{children:`getFocusUsed`})}),`
`,c.jsx(t.p,{children:`Recursively resolves a specific property value to determine its ultimate palette source. This utility method is used to trace links through multiple layers of abstraction (such as component variables pointing to theme colors, which in turn point to palette shades).`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: PropertyItem['value'][]`}),` — a list of known palette values to check against during resolution.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`design: string`}),` — the name of the current design theme.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component: string`}),` — the name of the component context being resolved.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: string`}),` — the raw value or link (e.g., `,c.jsx(t.code,{children:`{color.primary}`}),`) to trace back to the palette.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — the ultimate resolved value string if it leads to a palette entry; otherwise, `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const source = palette.getFocusUsed(
  paletteList, 
  'basic', 
  'button', 
  '{color.primary}'
);
`})}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-color-usage-resolution-flow`,children:`The Color Usage Resolution Flow`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PropertiesPalette`}),` performs a deep analysis of how colors flow from the palette to components:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tree Traversal`}),`: Using `,c.jsx(t.code,{children:`PropertiesItems.each()`}),`, the class visits every node in the design system.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Variable Filtering`}),`: It specifically targets items of type `,c.jsx(t.code,{children:`var`}),` that are NOT themselves categorized as `,c.jsx(t.code,{children:`color`}),`, yet hold string values that look like color links.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Recursive Link Resolution`}),`: When a candidate is found, `,c.jsx(t.code,{children:`getFocusUsed()`}),` resolves any intermediate links (e.g., `,c.jsx(t.code,{children:`primary`}),` -> `,c.jsx(t.code,{children:`theme.brand.main`}),` -> `,c.jsx(t.code,{children:`palette.blue.50`}),`) until it reaches the raw palette definition or confirms the link is non-palette.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Theme Detection`}),`: It examines the hierarchy (`,c.jsx(t.code,{children:`parents`}),`) to identify if the color belongs to a specific theme block, allowing it to correctly name the resulting CSS variable (e.g., prepending the theme name).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Data Aggregation`}),`: Results are grouped by variable name, providing a clear map of which functional tokens consume which palette colors.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`extracting-shades-and-usage`,children:`Extracting Shades and Usage`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const manager = new PropertiesItems(allTokenData)
const palette = new PropertiesPalette(manager)

// 1. Get available shades
const shades = palette.getShade()

// 2. Scan for used colors in components
const report = palette.getUsed()
`})}),`
`,c.jsx(t.h3,{id:`manual-link-resolution`,children:`Manual Link Resolution`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const isPaletteValue = palette.getFocusUsed(
  paletteValueList, 
  'basic', 
  'button', 
  '{color.primary}'
)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};