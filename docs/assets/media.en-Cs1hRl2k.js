import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/2. Global Tokens and Media`}),`
`,c.jsx(t.h1,{id:`global-tokens-and-media-srcmedia`,children:`Global Tokens and Media (src/media)`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`src/media`}),` directory is intended for storing global design tokens and media assets (such as icons) for your design system. The directory structure and set of tokens are flexible and customized for each project based on design requirements.`]}),`
`,c.jsx(t.h2,{id:`1-directory-structure`,children:`1. Directory Structure`}),`
`,c.jsx(t.p,{children:`Example of a basic layout:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{children:`src/media/
├── icons/                   # Project SVG icons
│   └── *.svg
├── tokens/                  # JSON token files (colors, grids, spacing, etc.)
│   └── *.json
└── properties.json          # Main global token configuration manifest
`})}),`
`,c.jsx(t.h2,{id:`2-token-configuration-propertiesjson`,children:`2. Token Configuration (properties.json)`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`src/media/properties.json`}),` file links your project tokens together, organizes them by category, and controls how they are compiled:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "ref": {
    "value": {
      "file|ref": "tokens/ref.json"
    },
    "_type": "var",
    "_category": "root"
  },
  "sys": {
    "value": {
      "file|sys": "tokens/sys.json"
    },
    "_type": "var",
    "_category": "root"
  },
  "color": {
    "value": {
      "file|color": "tokens/color.json"
    },
    "_category": "class"
  },
  "dark": {
    "value": {
      "file|dark": "tokens/dark.json"
    },
    "_category": "theme"
  }
}
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`"file|<name>": "path.json"`}),` — imports an external JSON token file.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`"_type": "var"`}),` — exports tokens as CSS variables.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`"_category": "root"`}),` — root system variables.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`"_category": "class"`}),` — reusable style presets for components.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`"_category": "theme"`}),` — theme override tokens (e.g., dark mode).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`3-adding-icons-icons`,children:`3. Adding Icons (icons)`}),`
`,c.jsx(t.p,{children:`To add new icons:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Place `,c.jsx(t.code,{children:`.svg`}),` files into the `,c.jsx(t.code,{children:`src/media/icons/`}),` folder.`]}),`
`,c.jsxs(t.li,{children:[`Run code generation:`,`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm run ui
`})}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The script will automatically discover all icons, generate asynchronous imports, and register them via `,c.jsx(t.code,{children:`Icons`}),`. The icon will then be available by file name in all components:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<d1-button icon="my-icon">Button</d1-button>
`})}),`
`,c.jsx(t.h2,{id:`4-synchronization`,children:`4. Synchronization`}),`
`,c.jsx(t.p,{children:`After modifying tokens or adding new icons, run:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm run ui
`})}),`
`,c.jsxs(t.p,{children:[`This command recompiles SCSS mixins, updates `,c.jsx(t.code,{children:`ui-properties.scss`}),`, registers icons, and synchronizes TypeScript types.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};