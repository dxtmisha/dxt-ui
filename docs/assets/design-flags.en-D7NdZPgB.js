import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/7. Commands/dxt-flags - Flag Sprite Generator`}),`
`,c.jsx(n.h1,{id:`dxt-flags`,children:`dxt-flags`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`dxt-flags`}),` command provides an automated utility to compile a directory of SVG flag icons into a single optimized WebP sprite image and generate a corresponding CSS position mapping stylesheet. It uses the `,c.jsx(n.code,{children:`DesignFlags`}),` class to handle canvas-based rendering and grid calculations.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Note`}),`: This script is intended exclusively for internal use within the `,c.jsx(n.code,{children:`dxt-ui`}),` project repository.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Sprite Composition`}),`: Merges multiple separate SVG files into a single, high-performance WebP sprite sheet.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Position Mapping`}),`: Automatically computes precise percentage-based coordinates and writes a CSS stylesheet with utility positioning classes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`High-DPI Scaling`}),`: Renders flags using high-performance canvas libraries at a 2x scaling factor for optimal crispness.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`how-does-it-work`,children:`How does it work?`}),`
`,c.jsx(n.p,{children:`The flag generation workflow automates the assembly of the sprite and utility styles:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`The script scans the default flag icons directory for all `,c.jsx(n.code,{children:`.svg`}),` files.`]}),`
`,c.jsx(n.li,{children:`It initializes a blank canvas using high-performance rendering tools, calculating the grid columns and rows based on the flag count.`}),`
`,c.jsx(n.li,{children:`It loops through the discovered SVG files, loading each into memory and drawing them into the calculated grid positions while preserving layout spacing and proportions.`}),`
`,c.jsx(n.li,{children:`It records the coordinates and names of every flag to build the position mapping records.`}),`
`,c.jsxs(n.li,{children:[`It exports the combined canvas buffer into a `,c.jsx(n.code,{children:`.webp`}),` sprite image file and writes the utility stylesheet containing the CSS background position mappings.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`how-to-configure-and-run`,children:`How to configure and run`}),`
`,c.jsxs(n.p,{children:[`No complex setup is required to run the flag sprite generator. Simply place your SVG flag icons into the standard `,c.jsx(n.code,{children:`src/assets/flags`}),` directory.`]}),`
`,c.jsx(n.p,{children:`To trigger the sprite and stylesheet compilation, execute:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-flags
`})}),`
`,c.jsx(n.h2,{id:`generated-file-structure`,children:`Generated File Structure`}),`
`,c.jsx(n.p,{children:`Upon successful execution, the tool exports the compiled assets directly to the configured workspace paths:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`src/assets/flags.webp`}),`: The compiled, high-dpi combined sprite image containing all flag icons.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`src/styles/flags.css`}),`: The generated CSS stylesheet mapping each individual flag modifier class (e.g. `,c.jsx(n.code,{children:`.ui-sys-flags--us`}),`) to its precise background position percentage.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};