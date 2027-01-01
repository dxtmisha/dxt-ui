import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/properties/types/State (state)`}),`
`,c.jsx(t.h1,{id:`state-state`,children:`State (state)`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`state`}),` structural type is designated for conceptualizing functional variations, interactive modes, or modifier scales (such as size grids). Assigning this type explicitly forces the compiler to map a modifier CSS class natively to the parent scope adhering to BEM (e.g., `,c.jsx(t.code,{children:`&--primary`}),` or composite `,c.jsx(t.code,{children:`&--size-sm`}),`).`]}),`
`,c.jsxs(t.p,{children:[`States can be rigidly declared utilizing the `,c.jsx(t.code,{children:`~`}),` prefix or manually via the systemic `,c.jsx(t.code,{children:`_type: "state"`}),` property. Within `,c.jsx(t.code,{children:`dxt-ui`}),`, every declared state natively reflects in the component's strict typings (`,c.jsx(t.code,{children:`props.ts`}),`) and synchronizes with Vue's reactive prop bindings.`]}),`
`,c.jsx(t.p,{children:`The architectural engine relies on two foundational approaches:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Singular states:`}),` Utilized for pure boolean toggle flags (e.g., `,c.jsx(t.code,{children:`~primary`}),`). The corresponding compiled modifier is mapped explicitly (`,c.jsx(t.code,{children:`&--primary`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Grouped states:`}),` Utilized for array-like or multi-value properties (e.g., the `,c.jsx(t.code,{children:`~size`}),` grid). Nested structural keys organically emit composite modifiers (`,c.jsx(t.code,{children:`&--size-sm`}),`).`]}),`
`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`_default`}),` key defines the foundational fallback value during component initialization. Boolean flags accept a `,c.jsx(t.code,{children:`true`}),` assignment, whereas grouped parameters require the string identifier of the active node (e.g., `,c.jsx(t.code,{children:`"md"`}),`). The compiler automatically translates this structural fallback into the `,c.jsx(t.code,{children:`props.ts`}),` configuration.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Input Configuration (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "padding": "12px",
    
    "~primary": {                // Singular state (utilizing ~ alias)
      "background-color": "blue",
      "_default": true           // Boolean default fallback
    },
    
    "disabled": {                // Explicit state type assignment
      "_type": "state",
      "opacity": "0.5"
    },
    
    "~size": {                   // Grouped multi-value states
      "sm": { "height": "32px" },
      "md": { "height": "40px" },
      "_default": "md"           // String default fallback
    }
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Conceptual Compiled Output (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.button {
  padding: 12px;

  &--primary { background-color: blue; }
  &--disabled { opacity: 0.5; }
  &--size-sm { height: 32px; }
  &--size-md { height: 40px; }
}
`})}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Vue Integration (`,c.jsx(t.code,{children:`props.ts`}),` and `,c.jsx(t.code,{children:`Component.vue`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// --- props.ts ---
primary?: boolean
disabled?: boolean
size?: 'sm' | 'md'

// --- Component.vue (class bindings) ---
'd1-button--primary': props.primary,
'd1-button--disabled': props.disabled,
[\`d1-button--size--\${props.size}\`]: inArray(propsValues.size, props.size)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};