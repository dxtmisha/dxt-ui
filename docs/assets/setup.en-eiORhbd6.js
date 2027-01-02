import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/styles/# Project Setup`}),`
`,c.jsx(t.h1,{id:`project-setup`,children:`Project Setup`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`@dxtmisha/styles`}),` library provides a centralized setup mixin (`,c.jsx(t.code,{children:`initGlobal`}),`) to establish the base resets, direction systems, typographic spacing, custom transforms, and color palettes.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it Works`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`initGlobal`}),` mixin acts as the single entry point to set up the entire styling ecosystem for a project. It sequentially includes and configures the following key low-level utilities:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Box Sizing & Border Reset`}),`: For all elements (`,c.jsx(t.code,{children:`*`}),`, `,c.jsx(t.code,{children:`*::after`}),`, `,c.jsx(t.code,{children:`*::before`}),`), it sets `,c.jsx(t.code,{children:`box-sizing: border-box`}),`, resets the border width to `,c.jsx(t.code,{children:`0`}),`, sets the border style to `,c.jsx(t.code,{children:`solid`}),`, and sets the default border color to `,c.jsx(t.code,{children:`transparent`}),`. This prevents layout shifts and border rendering issues.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Direction System Initialization (`,c.jsx(t.code,{children:`initDir`}),`)`]}),`: Integrates LTR and RTL support. It initializes direction-aware CSS custom properties on the `,c.jsx(t.code,{children:`html`}),` element and all descendants, enabling automatic layout mirroring and spacing adjustment based on the active language.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Paragraph Spacing (`,c.jsx(t.code,{children:`initParagraphSpacing`}),`)`]}),`: Configures margin spacing constraints for consecutive paragraphs (adjacent `,c.jsx(t.code,{children:`p`}),` elements) to maintain typographic consistency.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Color Palette (`,c.jsx(t.code,{children:`initPalette`}),`)`]}),`: Sets up the global CSS variables for colors, schemes, and states.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Transform Settings (`,c.jsx(t.code,{children:`initTransform`}),`)`]}),`: Registers custom properties and baseline values for 2D/3D CSS transforms.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Margin Reset`}),`: Resets default margins to zero for the document `,c.jsx(t.code,{children:`body`}),`, all headers (`,c.jsx(t.code,{children:`h1`}),` through `,c.jsx(t.code,{children:`h6`}),`), and paragraphs (`,c.jsx(t.code,{children:`p`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`integration-guide`,children:`Integration Guide`}),`
`,c.jsx(t.h3,{id:`1-create-main-stylesheet`,children:`1. Create Main Stylesheet`}),`
`,c.jsxs(t.p,{children:[`Create a main stylesheet file (e.g., `,c.jsx(t.code,{children:`src/styles/main.scss`}),`) that will serve as the entry point for your application's styling.`]}),`
`,c.jsx(t.h3,{id:`2-import-styles-library`,children:`2. Import Styles Library`}),`
`,c.jsxs(t.p,{children:[`Import the `,c.jsx(t.code,{children:`@dxtmisha/styles`}),` library at the top of your stylesheet:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';
`})}),`
`,c.jsx(t.h3,{id:`3-setup-global-styles`,children:`3. Setup Global Styles`}),`
`,c.jsxs(t.p,{children:[`Call the `,c.jsx(t.code,{children:`initGlobal`}),` mixin at the root level of your main stylesheet file:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@include styles.initGlobal;
`})}),`
`,c.jsx(t.h3,{id:`4-import-stylesheet-in-application-entry`,children:`4. Import Stylesheet in Application Entry`}),`
`,c.jsxs(t.p,{children:[`Import your main stylesheet in your application's JavaScript or TypeScript entry point (e.g., `,c.jsx(t.code,{children:`src/main.ts`}),` or `,c.jsx(t.code,{children:`src/entry-client.ts`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import './styles/main.scss'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};