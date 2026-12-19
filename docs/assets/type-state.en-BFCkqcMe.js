import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/properties/types/State (state)`}),`
`,c.jsx(n.h1,{id:`state-state`,children:`State (state)`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`state`}),` structural type is designated for conceptualizing functional variations, interactive modes, or modifier scales (such as size grids). Assigning this type explicitly forces the compiler to map a modifier CSS class natively to the parent scope adhering to BEM (e.g., `,c.jsx(n.code,{children:`&--primary`}),` or composite `,c.jsx(n.code,{children:`&--size-sm`}),`).`]}),`
`,c.jsxs(n.p,{children:[`States can be rigidly declared utilizing the `,c.jsx(n.code,{children:`~`}),` prefix or manually via the systemic `,c.jsx(n.code,{children:`_type: "state"`}),` property. Within `,c.jsx(n.code,{children:`dxt-ui`}),`, every declared state natively reflects in the component's strict typings (`,c.jsx(n.code,{children:`props.ts`}),`) and synchronizes with Vue's reactive prop bindings.`]}),`
`,c.jsx(n.p,{children:`The architectural engine relies on two foundational approaches:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Singular states:`}),` Utilized for pure boolean toggle flags (e.g., `,c.jsx(n.code,{children:`~primary`}),`). The corresponding compiled modifier is mapped explicitly (`,c.jsx(n.code,{children:`&--primary`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Grouped states:`}),` Utilized for array-like or multi-value properties (e.g., the `,c.jsx(n.code,{children:`~size`}),` grid). Nested structural keys organically emit composite modifiers (`,c.jsx(n.code,{children:`&--size-sm`}),`).`]}),`
`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`_default`}),` key defines the foundational fallback value during component initialization. Boolean flags accept a `,c.jsx(n.code,{children:`true`}),` assignment, whereas grouped parameters require the string identifier of the active node (e.g., `,c.jsx(n.code,{children:`"md"`}),`). The compiler automatically translates this structural fallback into the `,c.jsx(n.code,{children:`props.ts`}),` configuration.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Input Configuration (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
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
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Conceptual Compiled Output (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.button {
  padding: 12px;

  &--primary { background-color: blue; }
  &--disabled { opacity: 0.5; }
  &--size-sm { height: 32px; }
  &--size-md { height: 40px; }
}
`})}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Vue Integration (`,c.jsx(n.code,{children:`props.ts`}),` and `,c.jsx(n.code,{children:`Component.vue`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// --- props.ts ---
primary?: boolean
disabled?: boolean
size?: 'sm' | 'md'

// --- Component.vue (class bindings) ---
'd1-button--primary': props.primary,
'd1-button--disabled': props.disabled,
[\`d1-button--size--\${props.size}\`]: inArray(propsValues.size, props.size)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};