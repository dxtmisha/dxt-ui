import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/LibraryTypes - Vue Type Definitions Generator`}),`
`,c.jsx(n.h1,{id:`librarytypes-class`,children:`LibraryTypes Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`LibraryTypes`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`LibraryTypes`}),` class is responsible for generating global Type Definition files for Vue components. This enables full IDE support and type checking for the design system components used globally within a Vue application.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Global Component Support`}),` — Generates `,c.jsx(n.code,{children:`declare module`}),` blocks for `,c.jsx(n.code,{children:`@vue/runtime-core`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Type Mapping`}),` — Automatically links component code names to their respective `,c.jsx(n.code,{children:`.vue`}),` file types.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Improved DX`}),` — Enables IntelliSense and prop validation for design system components in Vue templates.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Path Resolution`}),` — Correctly resolves component source paths based on the design system configuration.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize the object, call the `,c.jsx(n.code,{children:`LibraryTypes(items)`}),` constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: LibraryItems`}),` — an object for working with the list of components and managing file writes.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// 1. Initialize LibraryItems
const items = new LibraryItems()

// 2. Initialize LibraryTypes
const typeGenerator = new LibraryTypes(items)
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — Triggers the generation of the global type definition file (`,c.jsx(n.code,{children:`types.d.ts`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`generated-file-structure`,children:`Generated File Structure`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`make`}),` method generates a `,c.jsx(n.code,{children:`types`}),` file (typically `,c.jsx(n.code,{children:`types.d.ts`}),`) that extends Vue's global component registry.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Generated Code Profile:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Module:`}),` `,c.jsx(n.code,{children:`@vue/runtime-core`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Interface:`}),` `,c.jsx(n.code,{children:`GlobalComponents`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Output:`}),` A mapping of all library components.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example Structure:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import _DxtButton from '../components/dxt/button/DxtButton.vue'
import _DxtInput from '../components/dxt/input/DxtInput.vue'

declare module '@vue/runtime-core' {
  export interface GlobalComponents {
    DxtButton: typeof _DxtButton
    DxtInput: typeof _DxtInput
  }
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};