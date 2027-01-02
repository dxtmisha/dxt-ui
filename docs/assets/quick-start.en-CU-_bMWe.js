import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/properties/1. Quick Start`}),`
`,c.jsx(t.h1,{id:`quick-start`,children:`Quick Start`}),`
`,c.jsxs(t.p,{children:[`This guide helps you quickly master working with the `,c.jsx(t.code,{children:`properties.json`}),` file using a typical UI component as an example. The file serves as the `,c.jsx(t.strong,{children:`single source of truth`}),` — both styles (SCSS) and the programmatic interface (TypeScript Props) are generated from it.`]}),`
`,c.jsx(t.h2,{id:`1-base-properties-and-tokens`,children:`1. Base Properties and Tokens`}),`
`,c.jsxs(t.p,{children:[`Instead of fixed values (HEX, px), always use the design token system `,c.jsx(t.code,{children:`{sys...}`}),`. This ensures theme support and consistency.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "padding": "{sys.spacing.md}",
  "background-color": "{sys.palette.surface}",
  "border-radius": "{sys.rounded.md}"
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Result (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.component {
  padding: var(--sys-spacing-md);
  background-color: var(--sys-palette-surface);
  border-radius: var(--sys-rounded-md);
}
`})}),`
`,c.jsx(t.h2,{id:`2-states`,children:`2. States`}),`
`,c.jsx(t.p,{children:`Use reserved keys to describe interactivity (hover, focus, active, disabled).`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "hover": {
    "background-color": "{sys.palette.surfaceVariant}"
  },
  "disabled": {
    "opacity": "{sys.opacity.disabled}",
    "cursor": "not-allowed"
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Result (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.component {
  &:hover { background-color: var(--sys-palette-surfaceVariant); }
  &:disabled { 
    opacity: var(--sys-opacity-disabled);
    cursor: not-allowed;
  }
}
`})}),`
`,c.jsxs(t.h2,{id:`3-modifiers-marker-`,children:[`3. Modifiers (Marker `,c.jsx(t.code,{children:`~`}),`)`]}),`
`,c.jsxs(t.p,{children:[`To create a variation of a component (e.g., `,c.jsx(t.code,{children:`primary`}),` or `,c.jsx(t.code,{children:`secondary`}),`), use the `,c.jsx(t.code,{children:`~`}),` prefix. These keys are automatically transformed into `,c.jsx(t.strong,{children:`Props`}),` in Vue/React and BEM modifiers in CSS.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "~primary": {
    "color": "{sys.palette.onPrimary}",
    "background-color": "{sys.palette.primary}",
    "_default": true
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Result (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.component {
  &--primary {
    color: var(--sys-palette-onPrimary);
    background-color: var(--sys-palette-primary);
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Result (TypeScript Props):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`type PropsToken = {
  primary?: boolean // Generated automatically
}
`})}),`
`,c.jsxs(t.h2,{id:`4-custom-variables-_var`,children:[`4. Custom Variables (`,c.jsx(t.code,{children:`_var`}),`)`]}),`
`,c.jsxs(t.p,{children:[`If you need a property to be available as a CSS variable for external control or use in scripts, add the `,c.jsx(t.code,{children:`_var: true`}),` flag.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "height": {
    "value": "48px",
    "_var": true
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Result (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.component {
  --component-height: 48px;
  height: var(--component-height);
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};