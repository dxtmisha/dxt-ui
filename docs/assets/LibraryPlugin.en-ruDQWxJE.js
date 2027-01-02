import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/LibraryPlugin - Vite Plugin Generator`}),`
`,c.jsx(t.h1,{id:`libraryplugin-class`,children:`LibraryPlugin Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`LibraryPlugin`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`LibraryPlugin`}),` class is responsible for generating the Vite plugin entry point for the design system library. This plugin facilitates the automatic integration of components, style variables, and design configurations into the Vite build process.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Plugin Entry Generation`}),` — Creates a standard Vite plugin initialization file.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Design System Integration`}),` — Connects the components and variables defined in the design configuration to the build tool.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Naming`}),` — Automatically generates the plugin name and identifiers based on the design system identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chaining and Flexibility`}),` — Supports method chaining for streamlined library configuration.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To initialize the object, call the `,c.jsx(t.code,{children:`LibraryPlugin(items)`}),` constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: LibraryItems`}),` — an object for working with the list of components and managing file writes.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Initialize LibraryItems
const items = new LibraryItems()

// 2. Initialize LibraryPlugin
const pluginGenerator = new LibraryPlugin(items)
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): this`}),` — Triggers the generation of the plugin file (`,c.jsx(t.code,{children:`plugin.ts`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`generated-file-structure`,children:`Generated File Structure`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`make`}),` method generates a `,c.jsx(t.code,{children:`plugin.ts`}),` file that exports a dedicated Vite plugin function. This function facilitates the connection between the compiled library and the build tool.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Generated Function Profile:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Name:`}),` `,c.jsx(t.code,{children:`ui[Design]VitePlugin`}),` (e.g., `,c.jsx(t.code,{children:`uiDxtVitePlugin`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Parameters:`}),` `,c.jsx(t.code,{children:`options: PluginOptions`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Output:`}),` Returns a `,c.jsx(t.code,{children:`VitePlugin`}),` instance.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Example Structure:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`/**
 * Initializes the Vite plugin for the design system.
 * @param options plugin options
 */
export function uiDxtVitePlugin(
  options: PluginOptions = {}
): VitePlugin {
  return new Plugin(
    designName,
    packageName,
    componentsReg,
    styleVarsReg,
    componentsList,
    'vite-plugin-dxt-ui',
    options
  ).init()
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};