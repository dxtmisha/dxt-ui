import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignFlags - Flag Sprite Generator`}),`
`,c.jsx(t.h1,{id:`designflags-class`,children:`DesignFlags Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignFlags`}),` class provides an automated solution for generating optimized image sprites from a collection of SVG flag icons. It handles the canvas-based rendering, grid layout calculation, and the generation of CSS mapping files for efficient icon display using background positioning.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Note`}),`: This class is intended exclusively for internal use within the `,c.jsx(t.code,{children:`dxt-ui`}),` project repository.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Sprite Assembly`}),` — Combines multiple individual SVG files into a single optimized `,c.jsx(t.code,{children:`.webp`}),` sprite.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dynamic CSS Generation`}),` — Automatically produces utility classes with precise `,c.jsx(t.code,{children:`background-position`}),` values for every flag.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Configurable Grid Layout`}),` — Allows customization of flag dimensions and the number of columns in the resulting image.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Canvas-Powered Rendering`}),` — Uses high-performance image processing for smooth conversion and scaling.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Aspect Ratio Maintenance`}),` — Ensures flags are centered within their grid tiles while maintaining their original design proportions.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:`To initialize the generator, specify the source directory and desired output proportions.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string`}),` — The directory path where the source `,c.jsx(t.code,{children:`.svg`}),` flag icons are located.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`width: number`}),` — The target width of a single flag in the generated sprite (default: 96).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`height: number`}),` — The target height of a single flag in the generated sprite (default: 72).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`columns: number`}),` — The number of icon columns to arrange in the sprite grid (default: 12).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignFlags } from '@dxtmisha/scripts/ui'

const generator = new DesignFlags('assets/flags', 64, 48)
generator.make()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): Promise<void>`}),` — Orchestrates the entire process: reading files, drawing to canvas, saving the image, and writing the CSS file.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLines(): number`}),` — Calculates the total number of rows required in the sprite grid based on the file count and column limit.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`generation-workflow`,children:`Generation Workflow`}),`
`,c.jsxs(t.p,{children:[`When `,c.jsx(t.code,{children:`make()`}),` is executed, the class performs the following steps:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Discovery`}),`: Scans the source directory for `,c.jsx(t.code,{children:`.svg`}),` files and initializes the grid dimensions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Layout Calculation`}),`: Determines tiling offsets and centering margins for the specified flag sizes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Canvas Drawing`}),`: Iteratively loads each image and draws it onto the sprite canvas at the calculated grid coordinate.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Data Collection`}),`: Records the name and coordinates of each flag to build the mapping data.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Asset Export`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Saves the canvas content as a `,c.jsx(t.code,{children:`webp`}),` image in the `,c.jsx(t.code,{children:`assets`}),` directory.`]}),`
`,c.jsxs(t.li,{children:[`Generates a `,c.jsx(t.code,{children:`flags.css`}),` file with root variable definitions and individual `,c.jsx(t.code,{children:`--[name]`}),` modifier classes.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`style-implementation`,children:`Style Implementation`}),`
`,c.jsxs(t.p,{children:[`The generated CSS uses a centralized class `,c.jsx(t.code,{children:`.ui-sys-flags`}),` that stores dimension variables and the background image link. Individual modifiers (e.g., `,c.jsx(t.code,{children:`.ui-sys-flags--us`}),`) then update the `,c.jsx(t.code,{children:`background-position`}),` to isolate specific icons, minimizing browser paint calls and HTTP requests.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};