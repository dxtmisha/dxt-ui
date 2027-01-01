import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/styles/color/# About the Color System`}),`
`,c.jsx(t.h1,{id:`about-the-color-system`,children:`About the Color System`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`@dxtmisha/styles`}),` library provides a powerful and flexible mechanism for managing colors in applications. Unlike the standard approach with hardcoded HEX colors, this system is entirely built on dynamic CSS variables. This ensures instant theme switching (light/dark) and smooth transitions without code duplication.`]}),`
`,c.jsxs(t.p,{children:[`It solves the primary problem of complex styling: `,c.jsx(t.strong,{children:`how to apply opacity to colors coming from variables without breaking CSS animations?`})]}),`
`,c.jsx(t.h2,{id:`core-concept-separating-rgb-and-opacity`,children:`Core Concept: Separating RGB and Opacity`}),`
`,c.jsxs(t.p,{children:[`If you store a color as a normal variable (e.g., `,c.jsx(t.code,{children:`--primary: #ff0000;`}),`), you cannot apply transparency to it "on the fly" using CSS tools (without using new functions like `,c.jsx(t.code,{children:`color-mix`}),`, which are not fully supported yet). The old attempt to do `,c.jsx(t.code,{children:`rgba(var(--primary), 0.5)`}),` simply won't work with HEX values.`]}),`
`,c.jsx(t.p,{children:`To solve this problem, our design system automatically converts all base colors into a list of RGB channels:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`// How it happens under the hood:
--sys-primary: 255, 0, 0; // Instead of #ff0000
`})}),`
`,c.jsx(t.p,{children:`This allows us to dynamically "construct" the color the moment it is applied:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-css`,children:`color: rgba(var(--sys-primary), 1);
background-color: rgba(var(--sys-primary), 0.5);
`})}),`
`,c.jsx(t.h3,{id:`independent-opacity`,children:`Independent Opacity`}),`
`,c.jsxs(t.p,{children:[`To give you even more control and provide `,c.jsx(t.strong,{children:`reactive transitions`}),` for opacity (when only the opacity level changes, not the color itself), a specific System opacity variable is generated for each property:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`--sys-color: 255, 0, 0;
--sys-color-opacity: 1;

--sys-background: 0, 255, 0;
--sys-background-opacity: 0.5;
`})}),`
`,c.jsxs(t.p,{children:[`The final output in the browser looks like this:
`,c.jsx(t.code,{children:`color: rgba(var(--sys-color), var(--sys-color-opacity));`})]}),`
`,c.jsxs(t.p,{children:[`You `,c.jsx(t.strong,{children:`do not`}),` need to write this manually — the library provides convenient mixins that generate this code for you.`]}),`
`,c.jsx(t.h2,{id:`library-structure`,children:`Library Structure`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`color.scss`}),` library is conceptually divided into three layers of abstraction:`]}),`
`,c.jsx(t.h3,{id:`1-system-generation-functions-utilities`,children:`1. System Generation Functions (Utilities)`}),`
`,c.jsxs(t.p,{children:[`Functions like `,c.jsx(t.code,{children:`getColor`}),`, `,c.jsx(t.code,{children:`toColorRbg`}),`, or `,c.jsx(t.code,{children:`toCustomVarRgb`}),`. They serve as a low-level engine that translates ordinary HEX colors into a string RGB format and vice versa. You will rarely call them directly in everyday development, but they are needed to register new colors at the design token level (`,c.jsx(t.code,{children:`@dxtmisha/theme`}),`).`]}),`
`,c.jsx(t.h3,{id:`2-base-property-mixins`,children:`2. Base Property Mixins`}),`
`,c.jsxs(t.p,{children:[`These are the main tools for applying colors to UI components: `,c.jsx(t.code,{children:`@include color(...)`}),`, `,c.jsx(t.code,{children:`@include backgroundColor(...)`}),`, `,c.jsx(t.code,{children:`@include borderColor(...)`}),`, `,c.jsx(t.code,{children:`@include stroke(...)`}),`, etc.
They accept a color, update the component's system variable, and apply the CSS property. This is your everyday component styling tool.`]}),`
`,c.jsx(t.h3,{id:`3-palette--theme-mixins`,children:`3. Palette & Theme Mixins`}),`
`,c.jsxs(t.p,{children:[`An advanced level of styling designed for components that need to instantly adapt to the local context (e.g., a button that becomes red if it is inside a "danger" block).
Mixins like `,c.jsx(t.code,{children:`@include paletteColor()`}),` and the `,c.jsx(t.code,{children:`getPaletteItem()`}),` function are used here. They build a "search chain" of variables (find `,c.jsx(t.code,{children:`--theme-primary`}),`, if not — find `,c.jsx(t.code,{children:`--sys-primary`}),`, if not — use fallback HEX).`]}),`
`,c.jsxs(t.h2,{id:`why-not-just-use-color-ff0000`,children:[`Why not just use `,c.jsx(t.code,{children:`color: #ff0000;`}),`?`]}),`
`,c.jsx(t.p,{children:`You can do this, but it will break the integrity of the design system:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hard Binding:`}),` When changing a theme (e.g., to dark mode), your hardcoded color will remain the same.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lack of Flexibility:`}),` If you want to make the text semi-transparent on hover, you will have to redefine `,c.jsx(t.code,{children:`color: rgba(...)`}),` again instead of just changing the opacity variable.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Animation Errors:`}),` The transition from full color to semi-transparent will be smoother if the browser animates the independent `,c.jsx(t.code,{children:`--sys-color-opacity`}),` variable, rather than trying to interpolate complex `,c.jsx(t.code,{children:`rgba`}),` or HEX values.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Use the mixins described in the `,c.jsx(t.strong,{children:`Base Properties Usage`}),` and `,c.jsx(t.strong,{children:`Working with Palettes`}),` sections to keep your interface scalable and easily maintainable.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};