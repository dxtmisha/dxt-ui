import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/DesignFlags - Flag Sprite Generator`}),`
`,c.jsx(n.h1,{id:`designflags-class`,children:`DesignFlags Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DesignFlags`}),` class provides an automated solution for generating optimized image sprites from a collection of SVG flag icons. It handles the canvas-based rendering, grid layout calculation, and the generation of CSS mapping files for efficient icon display using background positioning.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Note`}),`: This class is intended exclusively for internal use within the `,c.jsx(n.code,{children:`dxt-ui`}),` project repository.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Sprite Assembly`}),` — Combines multiple individual SVG files into a single optimized `,c.jsx(n.code,{children:`.webp`}),` sprite.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic CSS Generation`}),` — Automatically produces utility classes with precise `,c.jsx(n.code,{children:`background-position`}),` values for every flag.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Configurable Grid Layout`}),` — Allows customization of flag dimensions and the number of columns in the resulting image.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Canvas-Powered Rendering`}),` — Uses high-performance image processing for smooth conversion and scaling.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Aspect Ratio Maintenance`}),` — Ensures flags are centered within their grid tiles while maintaining their original design proportions.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:`To initialize the generator, specify the source directory and desired output proportions.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string`}),` — The directory path where the source `,c.jsx(n.code,{children:`.svg`}),` flag icons are located.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`width: number`}),` — The target width of a single flag in the generated sprite (default: 96).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`height: number`}),` — The target height of a single flag in the generated sprite (default: 72).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`columns: number`}),` — The number of icon columns to arrange in the sprite grid (default: 12).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignFlags } from '@dxtmisha/scripts'

const generator = new DesignFlags('assets/flags', 64, 48)
generator.make()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): Promise<void>`}),` — Orchestrates the entire process: reading files, drawing to canvas, saving the image, and writing the CSS file.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLines(): number`}),` — Calculates the total number of rows required in the sprite grid based on the file count and column limit.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`generation-workflow`,children:`Generation Workflow`}),`
`,c.jsxs(n.p,{children:[`When `,c.jsx(n.code,{children:`make()`}),` is executed, the class performs the following steps:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Discovery`}),`: Scans the source directory for `,c.jsx(n.code,{children:`.svg`}),` files and initializes the grid dimensions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Layout Calculation`}),`: Determines tiling offsets and centering margins for the specified flag sizes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Canvas Drawing`}),`: Iteratively loads each image and draws it onto the sprite canvas at the calculated grid coordinate.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Data Collection`}),`: Records the name and coordinates of each flag to build the mapping data.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Asset Export`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Saves the canvas content as a `,c.jsx(n.code,{children:`webp`}),` image in the `,c.jsx(n.code,{children:`assets`}),` directory.`]}),`
`,c.jsxs(n.li,{children:[`Generates a `,c.jsx(n.code,{children:`flags.css`}),` file with root variable definitions and individual `,c.jsx(n.code,{children:`--[name]`}),` modifier classes.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`style-implementation`,children:`Style Implementation`}),`
`,c.jsxs(n.p,{children:[`The generated CSS uses a centralized class `,c.jsx(n.code,{children:`.ui-sys-flags`}),` that stores dimension variables and the background image link. Individual modifiers (e.g., `,c.jsx(n.code,{children:`.ui-sys-flags--us`}),`) then update the `,c.jsx(n.code,{children:`background-position`}),` to isolate specific icons, minimizing browser paint calls and HTTP requests.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};