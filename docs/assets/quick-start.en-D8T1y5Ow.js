import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/properties/1. Quick Start`}),`
`,c.jsx(n.h1,{id:`quick-start`,children:`Quick Start`}),`
`,c.jsxs(n.p,{children:[`This guide helps you quickly master working with the `,c.jsx(n.code,{children:`properties.json`}),` file using a typical UI component as an example. The file serves as the `,c.jsx(n.strong,{children:`single source of truth`}),` — both styles (SCSS) and the programmatic interface (TypeScript Props) are generated from it.`]}),`
`,c.jsx(n.h2,{id:`1-base-properties-and-tokens`,children:`1. Base Properties and Tokens`}),`
`,c.jsxs(n.p,{children:[`Instead of fixed values (HEX, px), always use the design token system `,c.jsx(n.code,{children:`{sys...}`}),`. This ensures theme support and consistency.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "padding": "{sys.spacing.md}",
  "background-color": "{sys.palette.surface}",
  "border-radius": "{sys.rounded.md}"
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Result (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.component {
  padding: var(--sys-spacing-md);
  background-color: var(--sys-palette-surface);
  border-radius: var(--sys-rounded-md);
}
`})}),`
`,c.jsx(n.h2,{id:`2-states`,children:`2. States`}),`
`,c.jsx(n.p,{children:`Use reserved keys to describe interactivity (hover, focus, active, disabled).`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "hover": {
    "background-color": "{sys.palette.surfaceVariant}"
  },
  "disabled": {
    "opacity": "{sys.opacity.disabled}",
    "cursor": "not-allowed"
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Result (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.component {
  &:hover { background-color: var(--sys-palette-surfaceVariant); }
  &:disabled { 
    opacity: var(--sys-opacity-disabled);
    cursor: not-allowed;
  }
}
`})}),`
`,c.jsxs(n.h2,{id:`3-modifiers-marker-`,children:[`3. Modifiers (Marker `,c.jsx(n.code,{children:`~`}),`)`]}),`
`,c.jsxs(n.p,{children:[`To create a variation of a component (e.g., `,c.jsx(n.code,{children:`primary`}),` or `,c.jsx(n.code,{children:`secondary`}),`), use the `,c.jsx(n.code,{children:`~`}),` prefix. These keys are automatically transformed into `,c.jsx(n.strong,{children:`Props`}),` in Vue/React and BEM modifiers in CSS.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "~primary": {
    "color": "{sys.palette.onPrimary}",
    "background-color": "{sys.palette.primary}",
    "_default": true
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Result (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.component {
  &--primary {
    color: var(--sys-palette-onPrimary);
    background-color: var(--sys-palette-primary);
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Result (TypeScript Props):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`type PropsToken = {
  primary?: boolean // Generated automatically
}
`})}),`
`,c.jsxs(n.h2,{id:`4-custom-variables-_var`,children:[`4. Custom Variables (`,c.jsx(n.code,{children:`_var`}),`)`]}),`
`,c.jsxs(n.p,{children:[`If you need a property to be available as a CSS variable for external control or use in scripts, add the `,c.jsx(n.code,{children:`_var: true`}),` flag.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "height": {
    "value": "48px",
    "_var": true
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Result (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.component {
  --component-height: 48px;
  height: var(--component-height);
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};