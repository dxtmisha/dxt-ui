import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/styles/dir - Text Direction LTR and RTL`}),`
`,c.jsx(n.h1,{id:`text-direction-system`,children:`Text Direction System`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`@dxtmisha/styles`}),` library provides a sophisticated utility system to support bidirectional text and layout (LTR and RTL) using CSS Custom Properties (CSS variables). Rather than duplicating CSS rules or relying on static properties, this utility automatically manages alignment, offsets, margins, paddings, and transformations dynamically in the browser.`]}),`
`,c.jsx(n.p,{children:`Traditional layout mirroring requires writing duplicate styles or overriding values manually (e.g. margin-left and margin-right overrides). This utility solves the problem by mapping physical directions to CSS variables that are updated automatically when direction changes.`}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsx(n.p,{children:`The direction system is built on dynamic variable swapping:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Root Variable Mapping`}),`: By default (LTR mode), the library sets variables on the `,c.jsx(n.code,{children:`html`}),` root, establishing values like `,c.jsx(n.code,{children:`--d-dir: 1`}),` (a multiplier for offsets), alignment keywords (`,c.jsx(n.code,{children:`--d-dir-start: flex-start`}),`), and active flags (`,c.jsx(n.code,{children:`--d-dir-left: 1`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Auto-Swapping properties`}),`: Every element maps physical offsets and spaces to dynamic CSS properties (e.g. `,c.jsx(n.code,{children:`--d-dir-margin-left`}),` takes `,c.jsx(n.code,{children:`var(--sys-margin-left)`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`RTL Swapping`}),`: When RTL is triggered (via `,c.jsx(n.code,{children:`html[dir="rtl"]`}),` or the `,c.jsx(n.code,{children:`.dir-rtl`}),` class), the system switches flags (`,c.jsx(n.code,{children:`--d-dir`}),` becomes `,c.jsx(n.code,{children:`-1`}),`, `,c.jsx(n.code,{children:`--d-dir-start`}),` becomes `,c.jsx(n.code,{children:`flex-end`}),`), and swaps properties on all child elements (e.g. `,c.jsx(n.code,{children:`--d-dir-margin-left`}),` receives the value of `,c.jsx(n.code,{children:`var(--sys-margin-right)`}),`).`]}),`
`]}),`
`,c.jsxs(n.h2,{id:`system-initialization-initdir`,children:[`System Initialization (`,c.jsx(n.code,{children:`initDir`}),`)`]}),`
`,c.jsxs(n.p,{children:[`To boot the direction system, the `,c.jsx(n.code,{children:`initDir`}),` mixin must be called at the global level (typically within a global layout initialization file):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

@include styles.initDir;
`})}),`
`,c.jsxs(n.p,{children:[`This mixin defines LTR variables on the `,c.jsx(n.code,{children:`html`}),` element by default, establishes active direction properties on all child elements (`,c.jsx(n.code,{children:`*`}),`, `,c.jsx(n.code,{children:`*::before`}),`, `,c.jsx(n.code,{children:`*::after`}),`), and configures the listener that automatically applies the `,c.jsx(n.code,{children:`dirToRtl`}),` mixin when the `,c.jsx(n.code,{children:`[dir="rtl"]`}),` attribute or `,c.jsx(n.code,{children:`.dir-rtl`}),` class is applied to the document.`]}),`
`,c.jsx(n.h2,{id:`functions`,children:`Functions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDir(): String`}),` — Returns the direction multiplier (`,c.jsx(n.code,{children:`1`}),` in LTR, `,c.jsx(n.code,{children:`-1`}),` in RTL).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDirLeft(): String`}),` — Returns `,c.jsx(n.code,{children:`1`}),` in LTR, `,c.jsx(n.code,{children:`0`}),` in RTL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDirRight(): String`}),` — Returns `,c.jsx(n.code,{children:`0`}),` in LTR, `,c.jsx(n.code,{children:`1`}),` in RTL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirLeft(): String`}),` — Returns `,c.jsx(n.code,{children:`left`}),` in LTR, `,c.jsx(n.code,{children:`right`}),` in RTL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirRight(): String`}),` — Returns `,c.jsx(n.code,{children:`right`}),` in LTR, `,c.jsx(n.code,{children:`left`}),` in RTL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirLeftAuto(): String`}),` — Returns `,c.jsx(n.code,{children:`auto`}),` in LTR, `,c.jsx(n.code,{children:`unset`}),` in RTL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirRightAuto(): String`}),` — Returns `,c.jsx(n.code,{children:`unset`}),` in LTR, `,c.jsx(n.code,{children:`auto`}),` in RTL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirFlexLeft(): String`}),` — Returns `,c.jsx(n.code,{children:`flex-start`}),` in LTR, `,c.jsx(n.code,{children:`flex-end`}),` in RTL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirFlexRight(): String`}),` — Returns `,c.jsx(n.code,{children:`flex-end`}),` in LTR, `,c.jsx(n.code,{children:`flex-start`}),` in RTL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirToLeft($left, $right): String`}),` — Transitions value from LTR left variable to RTL right variable.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirToRight($left, $right): String`}),` — Transitions value from LTR right variable to RTL left variable.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirOrder($value): String`}),` — Calculates dynamic flex or grid order based on direction.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`mixins`,children:`Mixins`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initDir()`}),` — Initializes direction variables and maps them for LTR and RTL modes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirToRtl()`}),` — Enforces RTL rules, overrides variables, and swaps directional values.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};