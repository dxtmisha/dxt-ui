import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/7. Commands/dxt-flags - Flag Sprite Generator`}),`
`,c.jsx(t.h1,{id:`dxt-flags`,children:`dxt-flags`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`dxt-flags`}),` command provides an automated utility to compile a directory of SVG flag icons into a single optimized WebP sprite image and generate a corresponding CSS position mapping stylesheet. It uses the `,c.jsx(t.code,{children:`DesignFlags`}),` class to handle canvas-based rendering and grid calculations.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Note`}),`: This script is intended exclusively for internal use within the `,c.jsx(t.code,{children:`dxt-ui`}),` project repository.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Sprite Composition`}),`: Merges multiple separate SVG files into a single, high-performance WebP sprite sheet.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dynamic Position Mapping`}),`: Automatically computes precise percentage-based coordinates and writes a CSS stylesheet with utility positioning classes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`High-DPI Scaling`}),`: Renders flags using high-performance canvas libraries at a 2x scaling factor for optimal crispness.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`how-does-it-work`,children:`How does it work?`}),`
`,c.jsx(t.p,{children:`The flag generation workflow automates the assembly of the sprite and utility styles:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`The script scans the default flag icons directory for all `,c.jsx(t.code,{children:`.svg`}),` files.`]}),`
`,c.jsx(t.li,{children:`It initializes a blank canvas using high-performance rendering tools, calculating the grid columns and rows based on the flag count.`}),`
`,c.jsx(t.li,{children:`It loops through the discovered SVG files, loading each into memory and drawing them into the calculated grid positions while preserving layout spacing and proportions.`}),`
`,c.jsx(t.li,{children:`It records the coordinates and names of every flag to build the position mapping records.`}),`
`,c.jsxs(t.li,{children:[`It exports the combined canvas buffer into a `,c.jsx(t.code,{children:`.webp`}),` sprite image file and writes the utility stylesheet containing the CSS background position mappings.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`how-to-configure-and-run`,children:`How to configure and run`}),`
`,c.jsxs(t.p,{children:[`No complex setup is required to run the flag sprite generator. Simply place your SVG flag icons into the standard `,c.jsx(t.code,{children:`src/assets/flags`}),` directory.`]}),`
`,c.jsx(t.p,{children:`To trigger the sprite and stylesheet compilation, execute:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-flags
`})}),`
`,c.jsx(t.h2,{id:`generated-file-structure`,children:`Generated File Structure`}),`
`,c.jsx(t.p,{children:`Upon successful execution, the tool exports the compiled assets directly to the configured workspace paths:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`src/assets/flags.webp`}),`: The compiled, high-dpi combined sprite image containing all flag icons.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`src/styles/flags.css`}),`: The generated CSS stylesheet mapping each individual flag modifier class (e.g. `,c.jsx(t.code,{children:`.ui-sys-flags--us`}),`) to its precise background position percentage.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};