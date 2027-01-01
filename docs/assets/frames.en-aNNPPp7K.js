import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/3. Figma/2. Working with Frames`}),`
`,c.jsx(r.h1,{id:`working-with-frames`,children:`Working with Frames`}),`
`,c.jsx(r.p,{children:`The library provides tools for managing the list of frames on the current Figma page and tracking selected elements. This allows you to build complex navigation interfaces and bulk selection systems within your plugin.`}),`
`,c.jsx(r.h2,{id:`backend-backend--plugincodets`,children:`Backend (Backend / plugin/code.ts)`}),`
`,c.jsx(r.p,{children:`For automatic frame data synchronization, the corresponding handlers must be initialized on the plugin side.`}),`
`,c.jsx(r.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { FigmaTopLevelFrames, FigmaFramesSelected } from '@dxtmisha/figma-code'

// Activate listeners for frame list and selection management
FigmaTopLevelFrames.send()
FigmaFramesSelected.send()
`})}),`
`,c.jsx(r.h2,{id:`interface-ui--iframe`,children:`Interface (UI / Iframe)`}),`
`,c.jsx(r.p,{children:`Data about all frames on the page and tools for managing the plugin's internal selection list are available in the interface.`}),`
`,c.jsx(r.h3,{id:`page-frame-list-vue`,children:`Page Frame List (Vue)`}),`
`,c.jsx(r.p,{children:`Allows you to retrieve a list of all frames and sections at the root of the current page with screenshots.`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { useFigmaUiFrames } from '@dxtmisha/figma-ref'

const { frames, loading } = useFigmaUiFrames()

/* frames.value contains a list of objects:
  {
    id: string,
    name: string,
    image: Uint8Array | string // JPG screenshot
  }
*/
`})}),`
`,c.jsx(r.h3,{id:`plugin-selected-elements-vue`,children:`Plugin Selected Elements (Vue)`}),`
`,c.jsx(r.p,{children:`A mechanism for tracking and modifying the list of "selected" elements within the plugin's interface. This state is preserved globally at the plugin session level.`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { useFigmaUiSelected } from '@dxtmisha/figma-ref'

const { 
  selected,       // List of selected frame IDs
  isSelected,     // Check function: isSelected(id)
  toggleSelected, // Toggle function: toggleSelected(id, boolean)
} = useFigmaUiSelected()

// Example usage:
const active = isSelected('1:123')
const toggle = () => toggleSelected('1:123', !active.value)
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};