import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/LibraryPlugin - Vite Plugin Generator`}),`
`,c.jsx(n.h1,{id:`libraryplugin-class`,children:`LibraryPlugin Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`LibraryPlugin`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`LibraryPlugin`}),` class is responsible for generating the Vite plugin entry point for the design system library. This plugin facilitates the automatic integration of components, style variables, and design configurations into the Vite build process.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Plugin Entry Generation`}),` — Creates a standard Vite plugin initialization file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Design System Integration`}),` — Connects the components and variables defined in the design configuration to the build tool.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Naming`}),` — Automatically generates the plugin name and identifiers based on the design system identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chaining and Flexibility`}),` — Supports method chaining for streamlined library configuration.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize the object, call the `,c.jsx(n.code,{children:`LibraryPlugin(items)`}),` constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: LibraryItems`}),` — an object for working with the list of components and managing file writes.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// 1. Initialize LibraryItems
const items = new LibraryItems()

// 2. Initialize LibraryPlugin
const pluginGenerator = new LibraryPlugin(items)
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): this`}),` — Triggers the generation of the plugin file (`,c.jsx(n.code,{children:`plugin.ts`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`generated-file-structure`,children:`Generated File Structure`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`make`}),` method generates a `,c.jsx(n.code,{children:`plugin.ts`}),` file that exports a dedicated Vite plugin function. This function facilitates the connection between the compiled library and the build tool.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Generated Function Profile:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Name:`}),` `,c.jsx(n.code,{children:`ui[Design]VitePlugin`}),` (e.g., `,c.jsx(n.code,{children:`uiDxtVitePlugin`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Parameters:`}),` `,c.jsx(n.code,{children:`options: PluginOptions`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Output:`}),` Returns a `,c.jsx(n.code,{children:`VitePlugin`}),` instance.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example Structure:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`/**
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};