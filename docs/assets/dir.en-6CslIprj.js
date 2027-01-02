import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/styles/dir - Text Direction LTR and RTL`}),`
`,c.jsx(t.h1,{id:`text-direction-system`,children:`Text Direction System`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`@dxtmisha/styles`}),` library provides a sophisticated utility system to support bidirectional text and layout (LTR and RTL) using CSS Custom Properties (CSS variables). Rather than duplicating CSS rules or relying on static properties, this utility automatically manages alignment, offsets, margins, paddings, and transformations dynamically in the browser.`]}),`
`,c.jsx(t.p,{children:`Traditional layout mirroring requires writing duplicate styles or overriding values manually (e.g. margin-left and margin-right overrides). This utility solves the problem by mapping physical directions to CSS variables that are updated automatically when direction changes.`}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsx(t.p,{children:`The direction system is built on dynamic variable swapping:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Root Variable Mapping`}),`: By default (LTR mode), the library sets variables on the `,c.jsx(t.code,{children:`html`}),` root, establishing values like `,c.jsx(t.code,{children:`--d-dir: 1`}),` (a multiplier for offsets), alignment keywords (`,c.jsx(t.code,{children:`--d-dir-start: flex-start`}),`), and active flags (`,c.jsx(t.code,{children:`--d-dir-left: 1`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Auto-Swapping properties`}),`: Every element maps physical offsets and spaces to dynamic CSS properties (e.g. `,c.jsx(t.code,{children:`--d-dir-margin-left`}),` takes `,c.jsx(t.code,{children:`var(--sys-margin-left)`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`RTL Swapping`}),`: When RTL is triggered (via `,c.jsx(t.code,{children:`html[dir="rtl"]`}),` or the `,c.jsx(t.code,{children:`.dir-rtl`}),` class), the system switches flags (`,c.jsx(t.code,{children:`--d-dir`}),` becomes `,c.jsx(t.code,{children:`-1`}),`, `,c.jsx(t.code,{children:`--d-dir-start`}),` becomes `,c.jsx(t.code,{children:`flex-end`}),`), and swaps properties on all child elements (e.g. `,c.jsx(t.code,{children:`--d-dir-margin-left`}),` receives the value of `,c.jsx(t.code,{children:`var(--sys-margin-right)`}),`).`]}),`
`]}),`
`,c.jsxs(t.h2,{id:`system-initialization-initdir`,children:[`System Initialization (`,c.jsx(t.code,{children:`initDir`}),`)`]}),`
`,c.jsxs(t.p,{children:[`To boot the direction system, the `,c.jsx(t.code,{children:`initDir`}),` mixin must be called at the global level (typically within a global layout initialization file):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

@include styles.initDir;
`})}),`
`,c.jsxs(t.p,{children:[`This mixin defines LTR variables on the `,c.jsx(t.code,{children:`html`}),` element by default, establishes active direction properties on all child elements (`,c.jsx(t.code,{children:`*`}),`, `,c.jsx(t.code,{children:`*::before`}),`, `,c.jsx(t.code,{children:`*::after`}),`), and configures the listener that automatically applies the `,c.jsx(t.code,{children:`dirToRtl`}),` mixin when the `,c.jsx(t.code,{children:`[dir="rtl"]`}),` attribute or `,c.jsx(t.code,{children:`.dir-rtl`}),` class is applied to the document.`]}),`
`,c.jsx(t.h2,{id:`functions`,children:`Functions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDir(): String`}),` — Returns the direction multiplier (`,c.jsx(t.code,{children:`1`}),` in LTR, `,c.jsx(t.code,{children:`-1`}),` in RTL).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDirLeft(): String`}),` — Returns `,c.jsx(t.code,{children:`1`}),` in LTR, `,c.jsx(t.code,{children:`0`}),` in RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDirRight(): String`}),` — Returns `,c.jsx(t.code,{children:`0`}),` in LTR, `,c.jsx(t.code,{children:`1`}),` in RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirLeft(): String`}),` — Returns `,c.jsx(t.code,{children:`left`}),` in LTR, `,c.jsx(t.code,{children:`right`}),` in RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirRight(): String`}),` — Returns `,c.jsx(t.code,{children:`right`}),` in LTR, `,c.jsx(t.code,{children:`left`}),` in RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirLeftAuto(): String`}),` — Returns `,c.jsx(t.code,{children:`auto`}),` in LTR, `,c.jsx(t.code,{children:`unset`}),` in RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirRightAuto(): String`}),` — Returns `,c.jsx(t.code,{children:`unset`}),` in LTR, `,c.jsx(t.code,{children:`auto`}),` in RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirFlexLeft(): String`}),` — Returns `,c.jsx(t.code,{children:`flex-start`}),` in LTR, `,c.jsx(t.code,{children:`flex-end`}),` in RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirFlexRight(): String`}),` — Returns `,c.jsx(t.code,{children:`flex-end`}),` in LTR, `,c.jsx(t.code,{children:`flex-start`}),` in RTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirToLeft($left, $right): String`}),` — Transitions value from LTR left variable to RTL right variable.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirToRight($left, $right): String`}),` — Transitions value from LTR right variable to RTL left variable.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirOrder($value): String`}),` — Calculates dynamic flex or grid order based on direction.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`mixins`,children:`Mixins`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initDir()`}),` — Initializes direction variables and maps them for LTR and RTL modes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirToRtl()`}),` — Enforces RTL rules, overrides variables, and swaps directional values.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};