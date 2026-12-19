import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/2. Global Tokens and Media`}),`
`,c.jsx(n.h1,{id:`global-tokens-and-media-srcmedia`,children:`Global Tokens and Media (src/media)`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`src/media`}),` directory is intended for storing global design tokens and media assets (such as icons) for your design system. The directory structure and set of tokens are flexible and customized for each project based on design requirements.`]}),`
`,c.jsx(n.h2,{id:`1-directory-structure`,children:`1. Directory Structure`}),`
`,c.jsx(n.p,{children:`Example of a basic layout:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{children:`src/media/
├── icons/                   # Project SVG icons
│   └── *.svg
├── tokens/                  # JSON token files (colors, grids, spacing, etc.)
│   └── *.json
└── properties.json          # Main global token configuration manifest
`})}),`
`,c.jsx(n.h2,{id:`2-token-configuration-propertiesjson`,children:`2. Token Configuration (properties.json)`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`src/media/properties.json`}),` file links your project tokens together, organizes them by category, and controls how they are compiled:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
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
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"file|<name>": "path.json"`}),` — imports an external JSON token file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"_type": "var"`}),` — exports tokens as CSS variables.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"_category": "root"`}),` — root system variables.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"_category": "class"`}),` — reusable style presets for components.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"_category": "theme"`}),` — theme override tokens (e.g., dark mode).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`3-adding-icons-icons`,children:`3. Adding Icons (icons)`}),`
`,c.jsx(n.p,{children:`To add new icons:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Place `,c.jsx(n.code,{children:`.svg`}),` files into the `,c.jsx(n.code,{children:`src/media/icons/`}),` folder.`]}),`
`,c.jsxs(n.li,{children:[`Run code generation:`,`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run ui
`})}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The script will automatically discover all icons, generate asynchronous imports, and register them via `,c.jsx(n.code,{children:`Icons`}),`. The icon will then be available by file name in all components:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<d1-button icon="my-icon">Button</d1-button>
`})}),`
`,c.jsx(n.h2,{id:`4-synchronization`,children:`4. Synchronization`}),`
`,c.jsx(n.p,{children:`After modifying tokens or adding new icons, run:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run ui
`})}),`
`,c.jsxs(n.p,{children:[`This command recompiles SCSS mixins, updates `,c.jsx(n.code,{children:`ui-properties.scss`}),`, registers icons, and synchronizes TypeScript types.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};