import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/properties/types/Responsiveness (media, container)`}),`
`,c.jsx(t.h1,{id:`responsiveness-media-container`,children:`Responsiveness (media, container)`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`media`}),` and `,c.jsx(t.code,{children:`container`}),` structural types manage the generation of adaptive rules (`,c.jsx(t.code,{children:`@media`}),` and `,c.jsx(t.code,{children:`@container`}),`). They enable precise scaling of the interface based on viewport dimensions or parent block constraints.`]}),`
`,c.jsx(t.p,{children:`The system distinguishes four primary responsiveness types, deeply integrated with the design system's breakpoints:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`media`}),`: Generates a `,c.jsx(t.code,{children:`min-width`}),` condition (from the specified point and above). If two values are passed (e.g., `,c.jsx(t.code,{children:`sm,md`}),`), it generates a range: `,c.jsx(t.code,{children:`(min-width: ...) and (max-width: ...)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`media-max`}),`: Generates a `,c.jsx(t.code,{children:`max-width`}),` condition. The system automatically subtracts `,c.jsx(t.code,{children:`1px`}),` from the breakpoint value to prevent style overlap at the exact boundary.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`container`}),` / `,c.jsx(t.strong,{children:`container-max`}),`: Operate identically to media queries but generate `,c.jsx(t.code,{children:`@container`}),` rules, allowing elements to adapt to their parent container's dimensions. Requires `,c.jsx(t.code,{children:`container-type`}),` to be defined on the parent element.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Adaptive queries can be initialized using the `,c.jsx(t.code,{children:`|`}),` separator shortcut (e.g., `,c.jsx(t.code,{children:`media-max|md`}),`) or explicitly via the `,c.jsx(t.code,{children:`_type`}),` property. The `,c.jsx(t.code,{children:`value`}),` field accepts both design tokens (sm, md, lg) and raw CSS units (768px).`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Input Configuration (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "card": {
    "padding": "24px",
    
    "media-max|md": {            // Viewport-based query (media-max)
      "padding": "16px"
    },
    
    "mobile": {                  // Explicit type declaration (explicit)
      "_type": "container-max",  // Parent-based query (container-max)
      "value": "400px",
      "padding": "8px"
    },
    
    "container-max|lg": {        // Container-max shortcut
       "padding": "20px"
    }
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Conceptual Compiled Output (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.card {
  padding: 24px;

  @media (max-width: 960px) {    // media-max|md
    padding: 16px;
  }

  @container (max-width: 400px) { // _type: container-max
    padding: 8px;
  }
  
  @container (max-width: 1200px) { // container-max|lg
    padding: 20px;
  }
}
`})}),`
`,c.jsx(t.h3,{id:`group-formation-media-group`,children:`Group Formation (Media Group)`}),`
`,c.jsxs(t.p,{children:[`The specialized types `,c.jsx(t.code,{children:`media-group`}),`, `,c.jsx(t.code,{children:`media-max-group`}),`, `,c.jsx(t.code,{children:`container-group`}),`, and `,c.jsx(t.code,{children:`container-max-group`}),` allow for the automatic generation of a set of adaptive rules for all available breakpoints defined in the system.`]}),`
`,c.jsx(t.p,{children:`This eliminates the need to manually write each media query when the adaptation logic is the same for different sizes but must be encapsulated into separate selectors.`}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Example Configuration (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "group|icon": {
      "_type": "media-group",
      "padding": "8px"
    }
  }
}
`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Compiled Output (SCSS):`}),`
When using `,c.jsx(t.code,{children:`media-group`}),`, the system creates nested classes for each breakpoint by adding a suffix (e.g., `,c.jsx(t.code,{children:`iconSm`}),`, `,c.jsx(t.code,{children:`iconMd`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.button {
  &--iconSm { @media (min-width: 640px) { padding: 8px; } }
  &--iconMd { @media (min-width: 768px) { padding: 8px; } }
  &--iconLg { @media (min-width: 1024px) { padding: 8px; } }
  // and so on for all breakpoints...
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};