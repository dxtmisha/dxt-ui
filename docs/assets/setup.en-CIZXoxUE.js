import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/styles/# Project Setup`}),`
`,c.jsx(n.h1,{id:`project-setup`,children:`Project Setup`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`@dxtmisha/styles`}),` library provides a centralized setup mixin (`,c.jsx(n.code,{children:`initGlobal`}),`) to establish the base resets, direction systems, typographic spacing, custom transforms, and color palettes.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it Works`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`initGlobal`}),` mixin acts as the single entry point to set up the entire styling ecosystem for a project. It sequentially includes and configures the following key low-level utilities:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Box Sizing & Border Reset`}),`: For all elements (`,c.jsx(n.code,{children:`*`}),`, `,c.jsx(n.code,{children:`*::after`}),`, `,c.jsx(n.code,{children:`*::before`}),`), it sets `,c.jsx(n.code,{children:`box-sizing: border-box`}),`, resets the border width to `,c.jsx(n.code,{children:`0`}),`, sets the border style to `,c.jsx(n.code,{children:`solid`}),`, and sets the default border color to `,c.jsx(n.code,{children:`transparent`}),`. This prevents layout shifts and border rendering issues.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Direction System Initialization (`,c.jsx(n.code,{children:`initDir`}),`)`]}),`: Integrates LTR and RTL support. It initializes direction-aware CSS custom properties on the `,c.jsx(n.code,{children:`html`}),` element and all descendants, enabling automatic layout mirroring and spacing adjustment based on the active language.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Paragraph Spacing (`,c.jsx(n.code,{children:`initParagraphSpacing`}),`)`]}),`: Configures margin spacing constraints for consecutive paragraphs (adjacent `,c.jsx(n.code,{children:`p`}),` elements) to maintain typographic consistency.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Color Palette (`,c.jsx(n.code,{children:`initPalette`}),`)`]}),`: Sets up the global CSS variables for colors, schemes, and states.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Transform Settings (`,c.jsx(n.code,{children:`initTransform`}),`)`]}),`: Registers custom properties and baseline values for 2D/3D CSS transforms.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Margin Reset`}),`: Resets default margins to zero for the document `,c.jsx(n.code,{children:`body`}),`, all headers (`,c.jsx(n.code,{children:`h1`}),` through `,c.jsx(n.code,{children:`h6`}),`), and paragraphs (`,c.jsx(n.code,{children:`p`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`integration-guide`,children:`Integration Guide`}),`
`,c.jsx(n.h3,{id:`1-create-main-stylesheet`,children:`1. Create Main Stylesheet`}),`
`,c.jsxs(n.p,{children:[`Create a main stylesheet file (e.g., `,c.jsx(n.code,{children:`src/styles/main.scss`}),`) that will serve as the entry point for your application's styling.`]}),`
`,c.jsx(n.h3,{id:`2-import-styles-library`,children:`2. Import Styles Library`}),`
`,c.jsxs(n.p,{children:[`Import the `,c.jsx(n.code,{children:`@dxtmisha/styles`}),` library at the top of your stylesheet:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';
`})}),`
`,c.jsx(n.h3,{id:`3-setup-global-styles`,children:`3. Setup Global Styles`}),`
`,c.jsxs(n.p,{children:[`Call the `,c.jsx(n.code,{children:`initGlobal`}),` mixin at the root level of your main stylesheet file:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`@include styles.initGlobal;
`})}),`
`,c.jsx(n.h3,{id:`4-import-stylesheet-in-application-entry`,children:`4. Import Stylesheet in Application Entry`}),`
`,c.jsxs(n.p,{children:[`Import your main stylesheet in your application's JavaScript or TypeScript entry point (e.g., `,c.jsx(n.code,{children:`src/main.ts`}),` or `,c.jsx(n.code,{children:`src/entry-client.ts`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import './styles/main.scss'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};